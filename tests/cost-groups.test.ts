import assert from "node:assert/strict";
import test from "node:test";
import { costsForView, filterCostGroups, getCostHistoryDates, groupCosts } from "../src/features/costs/cost-groups";
import type { Cost } from "../src/types/cost";
import type { Project } from "../src/types/project";
import type { Subsample } from "../src/types/subsample";

test("related invoices require the same batch, entity and currency, with legacy entries limited to their project", async () => {
  const { relatedInvoiceProjects } = await import("../src/features/costs/related-invoices");
  const approval = { status: "approved", decidedAt: "2026-12-09T12:00:00Z", decidedByUserId: "user", batchId: "batch-a" } as Cost["approval"];
  const projects = ["a", "b", "c", "d", "e"].map(id => ({ ...project, id, billingEntity: id === "d" ? "Other" : "Entity" } as Project));
  const data = projects.map((item, index) => cost(`related-${index}`, { scopeType: "project", projectId: item.id }, { status: "approved", currency: index === 4 ? "EUR" : "USD", approval: index === 2 ? { ...approval!, batchId: "batch-b" } : approval }));
  const groups = groupCosts(data, projects, []);
  assert.deepEqual(relatedInvoiceProjects(groups[0], groups, "USD").map(group => group.projectId), ["a", "b"]);
  const legacy = { ...groups[0], records: groups[0].records.map(cost => ({ ...cost, approval: { ...cost.approval!, batchId: undefined } })) };
  assert.deepEqual(relatedInvoiceProjects(legacy, [legacy, ...groups.slice(1)], "USD").map(group => group.projectId), ["a"]);
});

test("multiple entity preview supplies multiple currencies without changing source data", async () => {
  const { previewMultipleBillingEntities } = await import("../src/features/costs/cost-scenarios");
  const { groupCostApprovals } = await import("../src/features/costs/approval-groups");
  const costs = (await import("../src/data/costs.json")).default as Cost[];
  const projects = (await import("../src/data/projects.json")).default as Project[];
  const subsamples = (await import("../src/data/subsamples.json")).default as Subsample[];
  const original = JSON.stringify({ costs, projects, subsamples });
  const preview = previewMultipleBillingEntities(costs, projects, subsamples);
  const entities = groupCostApprovals(groupCosts(preview.costs, preview.projects, subsamples));
  assert.ok(entities.length >= 4);
  assert.ok(entities.some(entity => entity.totals.length > 1));
  assert.ok(preview.costs.every(cost => cost.status === "pending_approval" && !cost.approval && cost.id.startsWith("multi-entity-preview-")));
  assert.equal(JSON.stringify({ costs, projects, subsamples }), original);
});

test("billing entity filtering matches exactly and preserves complete groups", () => {
  const groups = groupCosts(records, [{ ...project, billingEntity: " Entity A " }], subsamples);
  assert.deepEqual(filterCostGroups(groups, { billingEntities: ["Entity A"] }), groups);
  assert.equal(filterCostGroups(groups, { billingEntities: ["Entity A"] })[0].records.length, records.length);
  assert.deepEqual(filterCostGroups(groups, { billingEntities: ["Entity"] }), []);
  assert.deepEqual(filterCostGroups(groups, { billingEntities: ["Other entity", "Entity A"] }), groups);
  assert.deepEqual(filterCostGroups(groups, { billingEntities: ["Entity A"], country: "missing" }), []);
  const unresolved = groupCosts(records, [], subsamples);
  assert.deepEqual(filterCostGroups(unresolved, { billingEntities: ["Entity A"] }), []);
  assert.deepEqual(filterCostGroups(unresolved, { billingEntities: [] }), unresolved);
});

const project = { id: "p1", supplierId: "supplier", surveyEventId: "S123", name: "Tracker", status: "live" } as Project;
const subsamples = [
  { id: "s1", supplierId: "supplier", projectId: "p1", country: "Canada", name: "Parents", jobBookNumber: "J123" },
  { id: "s2", supplierId: "supplier", projectId: "p1", country: "United States", name: "General population" },
  { id: "s3", supplierId: "supplier", projectId: "p1", country: "Canada", name: "No entries" },
] as Subsample[];
function cost(id: string, scope: Cost["scope"], overrides: Partial<Cost> = {}): Cost {
  return {
    id, supplierId: "supplier", scope, completes: 10, cpi: 3, totalCost: 30, currency: "USD",
    status: "pending_approval", country: "Canada", supplierProjectId: "SUP-42", billingMode: "survey_level", apiEnabled: true,
    ...overrides,
  } as Cost;
}
const records = [
  cost("c1", { scopeType: "subsample", subsampleId: "s1" } as Cost["scope"]),
  cost("c2", { scopeType: "subsample", subsampleId: "s1" } as Cost["scope"], { cpi: 4, totalCost: 40 }),
  cost("c3", { scopeType: "subsample", subsampleId: "s2" } as Cost["scope"], { country: "United States", totalCost: 20, currency: "EUR" }),
  cost("fees", { scopeType: "project", projectId: "p1" } as Cost["scope"], { totalCost: 5 }),
];

test("groups all CPI entries and project charges once, with separate currency totals", () => {
  const snapshot = JSON.stringify({ records, subsamples });
  const groups = groupCosts(records, [project], subsamples);
  assert.equal(groups.length, 1);
  const [group] = groups;
  assert.deepEqual(group.records.map((record) => record.id), ["c1", "c2", "c3", "fees"]);
  assert.deepEqual(group.subsamples.map((child) => child.records.length), [2, 1]);
  assert.deepEqual(group.projectCosts.map((record) => record.id), ["fees"]);
  assert.deepEqual(group.totals, [{ currency: "USD", amount: 75 }, { currency: "EUR", amount: 20 }]);
  assert.equal(JSON.stringify({ records, subsamples }), snapshot);
});

test("country, subsample and job book filters retain the whole event and every charge", () => {
  const groups = groupCosts(records, [project], subsamples);
  for (const filter of [{ country: "United States" }, { search: "Parents" }, { search: "J123" }, { search: "S123" }]) {
    const [match] = filterCostGroups(groups, filter);
    assert.strictEqual(match, groups[0]);
    assert.equal(match.records.length, 4);
    assert.equal(match.subsamples.length, 2);
  }
  assert.deepEqual(filterCostGroups(groups, { search: "missing" }), []);
});

test("unresolved subsamples and projects keep all costs without merging unrelated orphans", () => {
  const orphanRecords = [
    cost("unknown1", { scopeType: "subsample", subsampleId: "missing1" } as Cost["scope"]),
    cost("unknown2", { scopeType: "subsample", subsampleId: "missing2" } as Cost["scope"]),
    cost("unknown-project", { scopeType: "project", projectId: "missing-project" } as Cost["scope"]),
  ];
  const groups = groupCosts(orphanRecords, [], []);
  assert.equal(groups.length, 3);
  assert.equal(groups[0].subsamples[0].id, "missing1");
  assert.deepEqual(groups.flatMap((group) => group.records), orphanRecords);
});

test("history includes only approved records and date filters retain siblings", () => {
  const approved = cost("approved", records[0].scope, { status: "approved", approval: { status: "approved", decidedAt: "2026-11-10T10:00:00Z", decidedByUserId: "user" } as Cost["approval"] });
  const rejected = cost("rejected", records[1].scope, { status: "rejected", publishedAt: "2026-10-05T10:00:00Z" });
  assert.equal(costsForView([...records, approved, rejected], "pending").length, 4);
  assert.deepEqual(costsForView([...records, approved, rejected], "history").map((record) => record.status), ["approved"]);
  const groups = groupCosts([approved, rejected], [project], subsamples);
  assert.equal(filterCostGroups(groups, { status: "approved", dateFrom: "2026-11-01", dateTo: "2026-11-30" })[0].records.length, 2);
  assert.deepEqual(filterCostGroups(groups, { dateFrom: "2026-12-01", dateTo: "2026-11-01" }), []);
});

test("same internal project ID across suppliers does not combine payable amounts", () => {
  const other = cost("other", records[0].scope, { supplierId: "other-supplier" } as Partial<Cost>);
  const groups = groupCosts([records[0], other], [project], subsamples);
  assert.equal(groups.length, 2);
  assert.notEqual(groups[0].id, groups[1].id);
  assert.equal(groups[1].project, undefined);
});

test("fixture refresh replaces stale currency without resetting saved approval decisions", async () => {
  const { refreshCostFixtures } = await import("../src/lib/repositories/mock/refresh-cost-fixtures");
  const fixture = cost("refresh", records[0].scope, { currency: "USD", totalCost: 297.6 });
  const approval = { status: "approved", decidedAt: "2026-11-19T10:00:00Z", decidedByUserId: "user" } as Cost["approval"];
  const current = [{ ...fixture, currency: "EUR", status: "approved", approval } as Cost];
  refreshCostFixtures(current, [fixture]);
  assert.equal(current[0].currency, "USD");
  assert.equal(current[0].totalCost, 297.6);
  assert.equal(current[0].status, "approved");
  assert.deepEqual(current[0].approval, approval);
  assert.equal(fixture.status, "pending_approval");
});

test("restoring available demo costs resets decisions only for the supplier's original pending entries", async () => {
  const { restorePendingCostFixtures } = await import("../src/lib/repositories/mock/refresh-cost-fixtures");
  const fixture = cost("restore", records[0].scope);
  const history = cost("history", records[0].scope, { status: "approved" });
  const other = cost("other", records[0].scope, { supplierId: "another" } as Partial<Cost>);
  const current = [{ ...fixture, status: "approved", approval: { note: "demo approval" } } as Cost, history, other];
  assert.equal(restorePendingCostFixtures(current, [fixture, history, other], "supplier"), 1);
  assert.equal(current[0].status, "pending_approval");
  assert.equal(current[0].approval, undefined);
  assert.strictEqual(current[1], history);
  assert.strictEqual(current[2], other);
  restorePendingCostFixtures(current, [fixture, history, other], "supplier");
  assert.equal(current.length, 3);
});

test("all cost fixtures supply valid incidence and LOI and include optional-fee examples", async () => {
  const { default: fixtures } = await import("../src/data/costs.json");
  assert.ok(fixtures.length > 0);
  for (const cost of fixtures) {
    assert.equal(typeof cost.incidence, "number");
    assert.ok(cost.incidence >= 3 && cost.incidence <= 90);
    assert.equal(typeof cost.loi, "number");
    assert.ok(cost.loi >= 3 && cost.loi <= 45);
  }
  assert.ok(fixtures.some(cost => "minimumFee" in cost));
  assert.ok(fixtures.some(cost => "otherFees" in cost));
  assert.ok(fixtures.some(cost => !("minimumFee" in cost) && !("otherFees" in cost)));
});

test("adjustment scenarios recompute preview totals without changing metrics, decisions or source records", async () => {
  const { previewCostAdjustments } = await import("../src/features/costs/cost-scenarios");
  const source = [cost("project-preview", { scopeType: "project", projectId: "p1" } as Cost["scope"], { incidence: 45, loi: 10 })];
  const original = structuredClone(source);
  const withFees = previewCostAdjustments(source, "costs-with-adjustments");
  const withoutFees = previewCostAdjustments(withFees, "costs-without-adjustments");
  assert.ok(withFees[0].minimumFee);
  assert.ok(withFees[0].otherFees);
  assert.ok(withFees[0].discountAmount);
  assert.equal(withoutFees[0].minimumFee, undefined);
  assert.equal(withoutFees[0].otherFees, undefined);
  assert.equal(withoutFees[0].discountAmount, undefined);
  for (const preview of [withFees, withoutFees]) {
    assert.equal(preview[0].totalCost, 30 + (preview[0].minimumFee ?? 0) + (preview[0].otherFees ?? 0) - (preview[0].discountAmount ?? 0));
    assert.equal(preview[0].status, source[0].status);
    assert.equal(preview[0].incidence, 45);
    assert.equal(preview[0].loi, 10);
  }
  assert.deepEqual(source, original);
});

test("only subsamples with cost entries in the current view are included", () => {
  const pending = records[0];
  const approved = cost("history-only", records[2].scope, { status: "approved" });
  const [pendingGroup] = groupCosts(costsForView([pending, approved], "pending"), [project], subsamples);
  assert.deepEqual(pendingGroup.subsamples.map(item => item.id), ["s1"]);
  assert.ok(pendingGroup.subsamples.every(item => item.records.length > 0));
  const [projectOnly] = groupCosts([records[3]], [project], subsamples);
  assert.deepEqual(projectOnly.subsamples, []);
  assert.deepEqual(projectOnly.jobBookNumbers, ["J123"]);
});

test("every published cost example has a publication date and every project has a billing entity", async () => {
  const { default: costs } = await import("../src/data/costs.json");
  const { default: projects } = await import("../src/data/projects.json");
  assert.ok(costs.every(cost => cost.publishedAt && Number.isFinite(Date.parse(cost.publishedAt))));
  assert.ok(projects.every(project => project.billingEntity?.trim()));
  assert.ok(projects.every(project =>
    project.deviceCompatibility &&
    typeof project.deviceCompatibility.mobile === "boolean" &&
    typeof project.deviceCompatibility.tablet === "boolean" &&
    typeof project.deviceCompatibility.desktop === "boolean"
  ));
});

test("weighted project CPI includes every subsample and fees are counted once", async () => {
  const { getCostBreakdown } = await import("../src/features/costs/cost-breakdown");
  const items = [
    cost("a", records[0].scope, { completes: 35, cpi: 5, totalCost: 175 }),
    cost("b", records[1].scope, { completes: 28, cpi: 5.25, totalCost: 147 }),
    cost("fees", records[3].scope, { completes: 0, cpi: 0, sampleCost: 0, minimumFee: 100, discountAmount: 12.4, totalCost: 87.6 }),
  ];
  const [result] = getCostBreakdown(items);
  assert.equal(result.completes, 63);
  assert.equal(result.sample, 322);
  assert.equal(result.averageCpi, 322 / 63);
  assert.equal(result.total, 409.6);
  assert.equal(getCostBreakdown([cost("zero", records[3].scope, { completes: 0, cpi: 0, sampleCost: 0, totalCost: 0 })])[0].averageCpi, null);
});

test("every demo cost breakdown reconciles to its stored event total and has complete subsample metadata", async () => {
  const { getCostBreakdown } = await import("../src/features/costs/cost-breakdown");
  const { default: costs } = await import("../src/data/costs.json");
  const { default: projects } = await import("../src/data/projects.json");
  const { default: subsamples } = await import("../src/data/subsamples.json");
  for (const group of groupCosts(costs as Cost[], projects as Project[], subsamples as Subsample[])) {
    for (const component of getCostBreakdown(group.records)) {
      const stored = group.totals.find(total => total.currency === component.currency)!;
      assert.ok(Math.abs(component.total - stored.amount) < 0.00001);
    }
  }
  assert.ok(subsamples.every(subsample => subsample.sampleType && Number.isFinite(Date.parse(subsample.lastStatusUpdatedAt))));
});

test("sample composition sums final subsample amounts rather than recalculating CPI or subtracting discounts twice", async () => {
  const { getCostBreakdown } = await import("../src/features/costs/cost-breakdown");
  const finalEntries = [
    cost("final-a", records[0].scope, { completes: 10, cpi: 5, totalCost: 45, discountAmount: 5 }),
    cost("final-b", records[1].scope, { completes: 20, cpi: 4, totalCost: 79.95 }),
    cost("project-adjustment", records[3].scope, { completes: 0, cpi: 0, sampleCost: 0, totalCost: 8, otherFees: 10, discountAmount: 2 }),
  ];
  const [breakdown] = getCostBreakdown(finalEntries);
  assert.equal(breakdown.sample, 124.95);
  assert.equal(breakdown.averageCpi, 124.95 / 30);
  assert.equal(breakdown.discount, 2);
  assert.equal(breakdown.total, 132.95);
});

test("every pending fixture event has at least one pending subsample with reconciled totals", async () => {
  const { default: costFixtures } = await import("../src/data/costs.json");
  const { default: projectFixtures } = await import("../src/data/projects.json");
  const { default: subsampleFixtures } = await import("../src/data/subsamples.json");
  const groups = groupCosts(costsForView(costFixtures as unknown as Cost[], "pending"), projectFixtures as unknown as Project[], subsampleFixtures as unknown as Subsample[]);
  assert.ok(groups.every(group => group.subsamples.length > 0));
  assert.ok(groups.every(group => group.subsamples.every(child => child.records.length > 0)));
  const totals = new Map(groups.map(group => [group.projectId, group.totals]));
  assert.deepEqual(totals.get("project-1100004"), [{ currency: "EUR", amount: 4466.6 }]);
  assert.deepEqual(totals.get("project-1100003"), [{ currency: "EUR", amount: 1859.6 }]);
});

test("default History includes approvals made this month, including across year boundaries", () => {
  for (const now of [new Date(2026, 11, 14), new Date(2027, 0, 1)]) {
    const dates = getCostHistoryDates(now);
    const decidedAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}T15:00:00Z`;
    const approved = cost("new-approval", { scopeType: "project", projectId: project.id }, {
      status: "approved", approval: { status: "approved", decidedAt, decidedByUserId: "user" } as Cost["approval"],
    });
    const groups = groupCosts(costsForView([approved], "history"), [project], []);
    assert.equal(filterCostGroups(groups, { dateFrom: dates.from, dateTo: dates.to }).length, 1);
  }
  assert.deepEqual(getCostHistoryDates(new Date(2027, 0, 1)), { from: "2026-10-01", to: "2027-01-01" });
});
