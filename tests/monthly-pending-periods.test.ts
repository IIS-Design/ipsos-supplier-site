import assert from "node:assert/strict";
import test from "node:test";
import { pendingBillingPeriods } from "../src/features/monthly-billing/pending-periods";
import { monthlyBillingBaseRecords as monthlyBillingPreview } from "../src/features/monthly-billing/monthly-billing-scenarios";

test("counts pending currency records by supplied billing month, excluding history", () => {
  assert.deepEqual(pendingBillingPeriods(monthlyBillingPreview, "2026-11"), {
    counts: { "2026-11": 4, "2026-10": 1 }, earlierCount: 1, oldestEarlierPeriod: "2026-10",
  });
});

test("finds the oldest pending period across years regardless of input order or publication date", () => {
  const records = [...monthlyBillingPreview, { ...monthlyBillingPreview[0], id: "older", billingPeriod: { from: "2025-12-01", to: "2025-12-31" }, publishedAt: "2026-12-09T12:00:00Z" }];
  const result = pendingBillingPeriods(records, "2026-11");
  assert.equal(result.earlierCount, 2);
  assert.equal(result.oldestEarlierPeriod, "2025-12");
  assert.equal(pendingBillingPeriods(records, "2025-12").earlierCount, 0);
});

test("approval removes pending counts and all-periods or empty views have no earlier-period target", () => {
  const approved = monthlyBillingPreview.map(record => record.id === "monthly-4" ? { ...record, status: "history" as const } : record);
  assert.equal(pendingBillingPeriods(approved, "2026-11").earlierCount, 0);
  assert.equal(pendingBillingPeriods(approved, "2026-11").counts["2026-10"], undefined);
  const all = pendingBillingPeriods(monthlyBillingPreview, "all");
  assert.equal(all.earlierCount, 0);
  assert.equal(all.oldestEarlierPeriod, undefined);
  assert.equal(all.counts["2026-10"], 1);
  assert.deepEqual(pendingBillingPeriods([], "2026-11"), { counts: {}, earlierCount: 0, oldestEarlierPeriod: undefined });
});
