import assert from "node:assert/strict";
import test from "node:test";
import { dateRangeForPreset, type DateRangePreset } from "../src/lib/date-ranges";

test("relative presets count back from today and always include today", () => {
  const starts: Record<DateRangePreset, string> = {
    "Last Week": "2026-12-07", "Last 2 Weeks": "2026-11-30",
    "Last Month": "2026-11-14", "Last 3 Months": "2026-09-14",
    "Last 6 Months": "2026-06-14", "Last 12 Months": "2025-12-14", "This Year": "2026-01-01",
  };
  for (const [preset, from] of Object.entries(starts)) {
    assert.deepEqual(dateRangeForPreset(preset as DateRangePreset, "2026-12-14"), { from, to: "2026-12-14" });
  }
});

test("month subtraction handles month ends, leap years and year boundaries", () => {
  assert.deepEqual(dateRangeForPreset("Last Month", "2026-03-31"), { from: "2026-02-28", to: "2026-03-31" });
  assert.deepEqual(dateRangeForPreset("Last 12 Months", "2024-02-29"), { from: "2023-02-28", to: "2024-02-29" });
  assert.deepEqual(dateRangeForPreset("Last 3 Months", "2027-01-14"), { from: "2026-10-14", to: "2027-01-14" });
});

test("minimum date clamps the start without moving today's endpoint", () => {
  assert.deepEqual(dateRangeForPreset("Last 6 Months", "2026-12-14", "2026-09-14"), { from: "2026-09-14", to: "2026-12-14" });
});
