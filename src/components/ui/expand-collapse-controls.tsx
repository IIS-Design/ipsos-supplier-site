import { ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "./button";

export function ExpandCollapseControls({ canExpand, canCollapse, onExpand, onCollapse }: { canExpand: boolean; canCollapse: boolean; onExpand: () => void; onCollapse: () => void }) {
  return <>
    <Button size="sm" variant="ghost" disabled={!canExpand} onClick={onExpand}><ChevronRight className="size-4" aria-hidden="true" />Expand All</Button>
    <Button size="sm" variant="ghost" disabled={!canCollapse} onClick={onCollapse}><ChevronDown className="size-4" aria-hidden="true" />Collapse All</Button>
  </>;
}
