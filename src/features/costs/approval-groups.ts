import { getCostTotals, type CostGroup } from "./cost-groups";

/** Entity names are the current source key until catalogue IDs are integrated. */
export function groupCostApprovals(groups: readonly CostGroup[]) {
  const entities = new Map<string, CostGroup[]>();
  for (const group of groups) {
    const entity = group.project?.billingEntity?.trim() ?? "";
    const current = entities.get(entity) ?? [];
    current.push(group);
    entities.set(entity, current);
  }
  return [...entities].map(([billingEntity, projects]) => ({
    billingEntity,
    projects,
    totals: getCostTotals(projects.flatMap(project => project.records)),
  }));
}
