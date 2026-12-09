import type { CostGroup } from "./cost-groups";

/** Only explicit approval batches connect projects; matching invoice text is insufficient. */
export function relatedInvoiceProjects(anchor: CostGroup, groups: readonly CostGroup[], currency: string) {
  const entity = anchor.project?.billingEntity?.trim();
  const own = anchor.records.filter(cost => cost.status === "approved" && cost.currency === currency);
  const ids = new Set(own.map(cost => cost.id));
  const batches = new Set(own.flatMap(cost => cost.approval?.batchId ? [cost.approval.batchId] : []));
  return groups.filter(group => group.project?.billingEntity?.trim() === entity).map(group => ({ ...group, records: group.records.filter(cost =>
    cost.status === "approved" && cost.currency === currency && (ids.has(cost.id) || Boolean(cost.approval?.batchId && batches.has(cost.approval.batchId))),
  ) })).filter(group => group.records.length > 0);
}
