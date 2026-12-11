import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { costsForView, groupCosts } from "@/features/costs/cost-groups";
import { Button } from "@/components/ui/button";
import type { Cost } from "@/types/cost";
import type { Project } from "@/types/project";
import type { Subsample } from "@/types/subsample";
import type { MonthlyBillingRecord } from "@/features/monthly-billing/monthly-billing-scenarios";

export function PendingCostApprovalsWidget({ costs, projects, subsamples, monthlyRecords }: {
  costs: Cost[]; projects: Project[]; subsamples: Subsample[]; monthlyRecords: readonly MonthlyBillingRecord[];
}) {
  const costCount = groupCosts(costsForView(costs, "pending"), projects, subsamples).length;
  const monthlyCount = monthlyRecords.filter(record => record.status === "pending").length;
  const sections = [
    { title: "Costs", count: costCount, href: "/costs", action: "Review Costs" },
    { title: "Monthly Billing", count: monthlyCount, href: "/monthly-billing?period=all", action: "Review Monthly Billing" },
  ];
  return <section aria-label="Pending approvals" className="space-y-3 px-2 py-2">
    {sections.map(section => <section key={section.title} aria-label={section.title} className="space-y-3 rounded-md border bg-card p-4">
      <h2 className="text-sm font-semibold">{section.title}</h2>
      {section.count > 0 ? <>
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1"><span className="text-3xl font-semibold tabular-nums text-primary">{section.count}</span><span className="text-sm text-muted-foreground">pending {section.count === 1 ? "approval" : "approvals"}</span></p>
        <Button asChild size="sm" variant="default" className="w-full justify-between"><Link href={section.href}>{section.action}<ArrowRight aria-hidden="true" className="size-4" /></Link></Button>
      </> : <>
        <p className="text-sm text-muted-foreground">No pending approvals</p>
        <Link href={section.href} className="inline-flex min-h-9 items-center gap-2 text-sm text-primary underline-offset-4 hover:underline">View {section.title}<ArrowRight aria-hidden="true" className="size-4" /></Link>
      </>}
    </section>)}
  </section>;
}
