export type DateRangePreset = "Last Week" | "Last 2 Weeks" | "Last Month" | "Last 3 Months" | "Last 6 Months" | "Last 12 Months" | "This Year";

export const localDateValue = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

/** Calendar ranges end today; month subtraction clamps to the target month's last day. */
export function dateRangeForPreset(preset: DateRangePreset, today = localDateValue(), minDate?: string) {
  const now = new Date(`${today}T12:00:00Z`);
  const from = new Date(now);
  if (preset === "This Year") from.setUTCMonth(0, 1);
  else if (preset === "Last Week" || preset === "Last 2 Weeks") from.setUTCDate(from.getUTCDate() - (preset === "Last Week" ? 7 : 14));
  else {
    const months = preset === "Last Month" ? 1 : preset === "Last 3 Months" ? 3 : preset === "Last 6 Months" ? 6 : 12;
    from.setUTCDate(1);
    from.setUTCMonth(from.getUTCMonth() - months);
    const lastDay = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth() + 1, 0)).getUTCDate();
    from.setUTCDate(Math.min(now.getUTCDate(), lastDay));
  }
  const start = from.toISOString().slice(0, 10);
  return { from: minDate && start < minDate ? minDate : start, to: today };
}
