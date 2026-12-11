import type { MonthlyBillingRecord } from "./monthly-billing-scenarios";

export function recentBillingRange(currentMonth: string, months: number) {
  const [year, month] = currentMonth.split("-").map(Number);
  return { from: new Date(Date.UTC(year, month - months, 1)).toISOString().slice(0, 7), to: currentMonth };
}

export function filterMonthlyRecords(records: readonly MonthlyBillingRecord[], view: "pending" | "history", entities: string[], range: { from: string; to: string } | null) {
  if (range && (!range.from || !range.to || range.from > range.to)) return [];
  return records.filter(record => record.status === view && (!entities.length || entities.includes(record.billingEntity)) && (!range || !!record.billingPeriod && record.billingPeriod.from.slice(0, 7) >= range.from && record.billingPeriod.from.slice(0, 7) <= range.to));
}

export function monthlyRecordGroups(records: readonly MonthlyBillingRecord[]) {
  const groups = new Map<string, MonthlyBillingRecord[]>();
  for (const record of records) {
    const month = record.billingPeriod?.from.slice(0, 7) ?? "unknown";
    groups.set(month, [...(groups.get(month) ?? []), record]);
  }
  return [...groups].sort(([a], [b]) => a === "unknown" ? 1 : b === "unknown" ? -1 : b.localeCompare(a));
}
