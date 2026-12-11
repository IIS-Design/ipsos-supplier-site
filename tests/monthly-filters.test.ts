import assert from "node:assert/strict";
import test from "node:test";
import { filterMonthlyRecords, monthlyRecordGroups, recentBillingRange } from "../src/features/monthly-billing/monthly-billing-filters";
import type { MonthlyBillingRecord } from "../src/features/monthly-billing/monthly-billing-scenarios";

const record = (id: string, month: string | null, status: "pending" | "history" = "history", billingEntity = "A"): MonthlyBillingRecord => ({ id, billingEntity, status, currency: "USD", total: 10, completes: 1, publishedAt: "2026-12-01T00:00:00Z", ...(month ? { billingPeriod: { from: `${month}-01`, to: `${month}-28` } } : {}) });

test("recent billing range includes current month and crosses years", () => {
  assert.deepEqual(recentBillingRange("2026-01", 3), { from: "2025-11", to: "2026-01" });
  assert.deepEqual(recentBillingRange("2026-12", 12), { from: "2026-01", to: "2026-12" });
});
test("history filters by supplied billing month and entities without inferring missing periods", () => {
  const rows = [record("old", "2026-09"), record("start", "2026-10"), record("end", "2026-12"), record("other", "2026-11", "history", "B"), record("unknown", null), record("pending", "2026-11", "pending")];
  assert.deepEqual(filterMonthlyRecords(rows, "history", ["A"], recentBillingRange("2026-12", 3)).map(row => row.id), ["start", "end"]);
  assert.equal(filterMonthlyRecords(rows, "history", [], null).length, 5);
});
test("pending retains old and unknown periods and entity filters constrain approval scope", () => {
  const rows = [record("old", "2020-01", "pending"), record("unknown", null, "pending"), record("other", "2026-12", "pending", "B"), record("history", "2026-12")];
  assert.deepEqual(filterMonthlyRecords(rows, "pending", ["A"], null).map(row => row.id), ["old", "unknown"]);
});
test("month groups are newest first with currencies together and unknown periods last", () => {
  const rows = [record("unknown", null), record("old", "2025-12"), record("usd", "2026-11"), { ...record("eur", "2026-11"), currency: "EUR" }];
  const groups = monthlyRecordGroups(rows);
  assert.deepEqual(groups.map(([month]) => month), ["2026-11", "2025-12", "unknown"]);
  assert.deepEqual(groups[0][1].map(row => row.id), ["usd", "eur"]);
});
