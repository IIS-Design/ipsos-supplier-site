import { Badge } from "@/components/ui/badge";
import type { Cost } from "@/types/cost";

export const costStatusLabels = { pending_approval: "Pending Approval", approved: "Approved", rejected: "Rejected" };
const statusClasses = { pending_approval: "border-orange-200 bg-orange-50 text-orange-900", approved: "border-emerald-200 bg-emerald-50 text-emerald-800", rejected: "border-rose-200 bg-rose-50 text-rose-800" };

export function CostStatusBadge({ status }: { status: Cost["status"] }) {
  return <Badge variant="outline" className={statusClasses[status]}>{costStatusLabels[status]}</Badge>;
}
