import { MonthlyBillingWorkspace } from "@/features/monthly-billing/components/monthly-billing-workspace";

export default async function MonthlyBillingRoute({ searchParams }: { searchParams: Promise<{ period?: string | string[] }> }) {
  const { period } = await searchParams;
  const allPeriods = period === "all";
  return <MonthlyBillingWorkspace key={allPeriods ? "all" : "current"} initialPeriod={allPeriods ? "all" : undefined} />;
}
