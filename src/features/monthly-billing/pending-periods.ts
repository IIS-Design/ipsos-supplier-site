import type { MonthlyBillingRecord } from "./monthly-billing-scenarios";

/** Count published monthly records, keeping currencies separate and never inferring a period. */
export function pendingBillingPeriods(records: readonly MonthlyBillingRecord[], selectedPeriod: string) {
  const counts: Record<string, number> = {};
  for (const record of records) {
    if (record.status !== "pending" || !record.billingPeriod) continue;
    const month = record.billingPeriod.from.slice(0, 7);
    counts[month] = (counts[month] ?? 0) + 1;
  }
  const earlier = selectedPeriod === "all" ? [] : Object.keys(counts).filter(month => month < selectedPeriod).sort();
  return {
    counts,
    earlierCount: earlier.reduce((sum, month) => sum + counts[month], 0),
    oldestEarlierPeriod: earlier[0],
  };
}
