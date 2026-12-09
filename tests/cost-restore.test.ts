import assert from "node:assert/strict";
import test from "node:test";
import { mockRepositories, restoreMockPendingCosts } from "../src/lib/repositories/mock/mock-repositories";
import type { SupplierId, UserId } from "../src/types/ids";
import { groupCosts } from "../src/features/costs/cost-groups";
import { groupCostApprovals } from "../src/features/costs/approval-groups";

test("approval invoices are validated atomically and saved by entity and currency", async () => {
  const supplierId = "supplier-northstar" as SupplierId;
  const actor = "user-admin-001" as UserId;
  restoreMockPendingCosts(supplierId);
  const pending = (await mockRepositories.costs.listForSupplier(supplierId)).filter(cost => cost.status === "pending_approval");
  const projects = await mockRepositories.projects.listForSupplier(supplierId);
  const subsamples = await mockRepositories.subsamples.listForSupplier(supplierId);
  const groups = groupCostApprovals(groupCosts(pending, projects, subsamples));
  assert.ok(groups.length > 1);
  const invoices = groups.flatMap((group, index) => group.totals.map(total => ({ billingEntity: group.billingEntity, currency: total.currency, invoiceNumber: index === 0 ? "" : ` INV-${index}-${total.currency} ` })));
  const ids = pending.map(cost => cost.id);
  await assert.rejects(mockRepositories.costs.decideMany(supplierId, ids, "approved", actor, undefined, [...invoices, invoices[0]]));
  await assert.rejects(mockRepositories.costs.decideMany(supplierId, ids, "approved", actor, undefined, invoices.slice(1)));
  await assert.rejects(mockRepositories.costs.decideMany(supplierId, ids, "approved", actor, undefined, [{ ...invoices[0], billingEntity: "Unrelated entity" }, ...invoices.slice(1)]));
  assert.equal((await mockRepositories.costs.listForSupplier(supplierId)).filter(cost => cost.status === "pending_approval").length, pending.length);
  try {
    const approved = await mockRepositories.costs.decideMany(supplierId, ids, "approved", actor, undefined, invoices);
    for (const cost of approved) {
      const entity = groups.find(group => group.projects.some(project => project.records.some(record => record.id === cost.id)))!;
      const invoice = invoices.find(item => item.billingEntity === entity.billingEntity && item.currency === cost.currency)!;
      assert.equal(cost.approval?.invoiceNumber, invoice.invoiceNumber.trim());
      assert.equal(cost.approval?.billingEntity, entity.billingEntity);
      assert.equal(cost.publishedAt, pending.find(item => item.id === cost.id)?.publishedAt);
    }
    const project = groups[0].projects[0];
    const currency = project.records[0].currency;
    const projectIds = project.records.map(cost => cost.id);
    const before = structuredClone(await mockRepositories.costs.listForSupplier(supplierId));
    const edit = [{ billingEntity: groups[0].billingEntity, currency, invoiceNumber: " NEW-INVOICE " }];
    await assert.rejects(mockRepositories.costs.updateInvoices(supplierId, projectIds, edit, "not-an-admin" as UserId));
    await assert.rejects(mockRepositories.costs.updateInvoices(supplierId, ids, edit, actor));
    await assert.rejects(mockRepositories.costs.updateInvoices(supplierId, projectIds, [{ ...edit[0], currency: "INVALID" }], actor));
    await assert.rejects(mockRepositories.costs.updateInvoices(supplierId, projectIds, [...edit, ...edit], actor));
    assert.deepEqual(await mockRepositories.costs.listForSupplier(supplierId), before);
    await mockRepositories.costs.updateInvoices(supplierId, projectIds, edit, actor);
    const after = await mockRepositories.costs.listForSupplier(supplierId);
    for (const cost of after) {
      const old = before.find(item => item.id === cost.id)!;
      if (projectIds.includes(cost.id) && cost.currency === currency) {
        assert.equal(cost.approval?.invoiceNumber, "NEW-INVOICE");
        assert.deepEqual({ ...cost.approval, invoiceNumber: old.approval?.invoiceNumber }, old.approval);
        assert.equal(cost.publishedAt, old.publishedAt);
        assert.equal(cost.status, old.status);
      } else assert.deepEqual(cost, old);
    }
    const cleared = await mockRepositories.costs.updateInvoices(supplierId, projectIds, [{ ...edit[0], invoiceNumber: "" }], actor);
    assert.ok(cleared.filter(cost => cost.currency === currency).every(cost => cost.approval?.invoiceNumber === ""));
    const shared = groups.find(group => group.projects.length > 1)!;
    assert.ok(shared, "fixtures include multiple projects for a billing entity");
    const anchor = shared.projects[0];
    const relatedCurrency = anchor.records[0].currency;
    const snapshot = structuredClone(await mockRepositories.costs.listForSupplier(supplierId));
    const batchId = snapshot.find(cost => cost.id === anchor.records[0].id)?.approval?.batchId;
    assert.ok(batchId);
    const changed = await mockRepositories.costs.updateInvoices(supplierId, anchor.records.map(cost => cost.id), [{ billingEntity: shared.billingEntity, currency: relatedCurrency, invoiceNumber: "SHARED-INVOICE", applyToRelated: true }], actor);
    const expectedIds = shared.projects.flatMap(project => project.records).filter(cost => cost.currency === relatedCurrency).map(cost => cost.id).sort();
    assert.deepEqual(changed.map(cost => cost.id).sort(), expectedIds);
    assert.ok(changed.every(cost => cost.approval?.invoiceNumber === "SHARED-INVOICE" && cost.approval.batchId === batchId));
    for (const cost of await mockRepositories.costs.listForSupplier(supplierId)) {
      if (!expectedIds.includes(cost.id)) assert.deepEqual(cost, snapshot.find(item => item.id === cost.id));
    }
  } finally {
    restoreMockPendingCosts(supplierId);
  }
});

test("approved demo costs become available again while original history is retained", async () => {
  const supplierId = "supplier-northstar" as SupplierId;
  const original = await mockRepositories.costs.listForSupplier(supplierId);
  const pending = original.filter(cost => cost.status === "pending_approval");
  const history = structuredClone(original.filter(cost => cost.status !== "pending_approval"));
  assert.ok(pending.length > 0);
  await mockRepositories.costs.decideMany(supplierId, pending.map(cost => cost.id), "approved", "user-admin-001" as UserId);
  assert.equal((await mockRepositories.costs.listForSupplier(supplierId)).filter(cost => cost.status === "pending_approval").length, 0);
  assert.equal(restoreMockPendingCosts(supplierId), pending.length);
  const restored = await mockRepositories.costs.listForSupplier(supplierId);
  assert.deepEqual(JSON.parse(JSON.stringify(restored.filter(cost => cost.status === "pending_approval"))), JSON.parse(JSON.stringify(pending)));
  assert.deepEqual(restored.filter(cost => cost.status !== "pending_approval"), history);
});
