import assert from "node:assert/strict";
import test from "node:test";
import { monthlyApprovalEntities, updateMonthlyInvoices } from "../src/features/monthly-billing/monthly-approval";
import { monthlyBillingBaseRecords as monthlyBillingPreview } from "../src/features/monthly-billing/monthly-billing-scenarios";

test("monthly invoice edits preserve other currencies, periods, entities and publication/approval dates", () => {
  const records = monthlyBillingPreview.map(record => ({ ...record, status: "history" as const, invoiceNumber: "Original", approvedAt: "2026-12-05T10:00:00Z" }));
  const result = updateMonthlyInvoices(records, ["monthly-1", "monthly-2"], [{ billingEntity: records[0].billingEntity, currency: "USD", invoiceNumber: " Updated " }]);
  assert.deepEqual(result[0], { ...records[0], invoiceNumber: "Updated" });
  for (let index = 1; index < records.length; index++) assert.equal(result[index], records[index]);
  const cleared = updateMonthlyInvoices(result, ["monthly-1"], [{ billingEntity: records[0].billingEntity, currency: "USD", invoiceNumber: "" }]);
  assert.equal(cleared[0].invoiceNumber, "");
  assert.equal(records[0].invoiceNumber, "Original");
});

test("monthly edit model prefills invoices per currency and retains negative totals", () => {
  const rows = monthlyBillingPreview.slice(0, 2).map(record => ({ ...record, invoiceNumber: `INV-${record.currency}` }));
  const [entity] = monthlyApprovalEntities(rows);
  assert.deepEqual(entity.totals, [{ currency: "USD", amount: 5800.98 }, { currency: "EUR", amount: 11 }]);
  assert.deepEqual(entity.projects[0].records.map(record => record.approval?.invoiceNumber), ["INV-USD", "INV-EUR"]);
  assert.equal(monthlyApprovalEntities([monthlyBillingPreview[3]])[0].totals[0].amount, -125.5);
});

test("invoice editing never changes pending records or unsubmitted currencies", () => {
  assert.equal(updateMonthlyInvoices(monthlyBillingPreview, ["monthly-1"], [{ billingEntity: monthlyBillingPreview[0].billingEntity, currency: "USD", invoiceNumber: "No" }])[0], monthlyBillingPreview[0]);
  assert.deepEqual(updateMonthlyInvoices(monthlyBillingPreview, ["monthly-6"], []), monthlyBillingPreview);
});
