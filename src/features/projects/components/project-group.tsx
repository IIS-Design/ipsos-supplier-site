"use client";

import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import type { Project } from "@/types/project";
import type { Subsample } from "@/types/subsample";
import { ProjectExpansion } from "./project-expansion";
import { ProjectRow } from "./project-row";
import styles from "@/components/ui/grouped-surface.module.css";

export function ProjectGroup({
  project,
  subsamples,
  open,
  onOpenChange,
}: {
  project: Project;
  subsamples: Subsample[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <li className={`${styles.card} rounded-md border border-border`}>
      <Collapsible onOpenChange={onOpenChange} open={open}>
        <div className={`${styles.header} rounded-t-md px-2 py-1 ${open ? "" : "rounded-b-md"}`}><ProjectRow expanded={open} project={project} subsamples={subsamples} /></div>
        <CollapsibleContent className={`${styles.content} rounded-b-md border-t border-border/60`}>
          <div className="py-2 pl-8 pr-2">
            <ProjectExpansion subsamples={subsamples} />
          </div>
        </CollapsibleContent>
      </Collapsible>
    </li>
  );
}
