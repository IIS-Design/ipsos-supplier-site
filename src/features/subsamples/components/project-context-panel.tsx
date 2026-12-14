"use client";

import { statusBadgeStyles, statusLabels } from "@/types/status";

import { Check, X, Minus, ChevronRight, ChevronDown, Search, CheckIcon } from "lucide-react";
import { Fragment, useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { confirmContactNavigation } from "@/features/contacts/use-unsaved-changes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { formatSubsampleId } from "@/lib/subsample-id";
import type { Project } from "@/types/project";
import type { Subsample } from "@/types/subsample";
import { CountryFlag } from "@/components/ui/country-flag";

const projectStatusStyle = statusBadgeStyles;
const projectStatusLabel = statusLabels;

export function ProjectContextPanel({
  project,
  subsample,
  subsamples,
}: {
  project: Project;
  subsample?: Subsample;
  subsamples: Subsample[];
}) {
  const router = useRouter();
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [query, setQuery] = useState("");
  const matches = subsamples.filter(item => [item.name, item.country, formatSubsampleId(item)].some(value => value.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())));
  function navigate(id: string) {
    if (!confirmContactNavigation()) return;
    setSelectorOpen(false);
    router.push(id === "all" ? `/projects/${project.id}/subsamples` : `/projects/${project.id}/subsamples/${id}/details`);
  }

  return (
    <aside
      aria-labelledby="project-context-heading"
      className="space-y-5 lg:pr-6"
    >
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Project
        </p>
        <h2 className="mt-1 text-xl font-semibold" id="project-context-heading">
          {project.name}
        </h2>
      </div>

      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium">
          <Badge className="rounded-full px-2" variant="secondary">
            {subsamples.length}
          </Badge>
          <span>Subsample(s)</span>
        </div>
        <label className="sr-only" htmlFor="subsample-selector">
          Select a subsample in {project.name}
        </label>
        <Popover open={selectorOpen} onOpenChange={open => { setSelectorOpen(open); if (!open) setQuery(""); }}>
          <PopoverTrigger asChild>
            <Button variant="outline" id="subsample-selector" aria-label="Select subsample" className="w-full justify-between gap-2 font-normal">
              <span className="truncate">{subsample?.name ?? "View All Subsamples"}</span><ChevronDown aria-hidden="true" className="size-4 shrink-0" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="flex w-(--radix-popover-trigger-width) min-w-64 max-w-[calc(100vw-2rem)] flex-col overflow-hidden p-2">
            <div className="relative mb-2 shrink-0"><Search aria-hidden="true" className="absolute left-3 top-3 size-4 text-muted-foreground" /><Input type="search" aria-label="Search subsample navigation" placeholder="Search name, ID or country..." className="pl-9" value={query} onChange={event => setQuery(event.target.value)} /></div>
            <div className="min-h-0 max-h-64 overflow-y-auto overscroll-contain" aria-label="Subsample destinations">
              {matches.map(item => <Button key={item.id} variant="ghost" onClick={() => navigate(item.id)} aria-current={subsample?.id === item.id ? "page" : undefined} className="h-auto min-h-10 w-full justify-start gap-2 whitespace-normal px-2 py-2 text-left font-normal">
                <CountryFlag country={item.country} /><span className="min-w-0 flex-1 wrap-break-word">{item.name}<span className="block text-xs text-muted-foreground">{formatSubsampleId(item)} · {item.country}</span></span>{subsample?.id === item.id && <CheckIcon aria-hidden="true" className="size-4 shrink-0" />}
              </Button>)}
              {!matches.length && <p role="status" className="px-2 py-4 text-sm text-muted-foreground">No subsamples found.</p>}
            </div>
            <div className="mt-2 shrink-0 border-t pt-2"><Button variant="ghost" className="w-full justify-start px-2 font-normal" onClick={() => navigate("all")}>View All Subsamples</Button></div>
          </PopoverContent>
        </Popover>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-4 border-t pt-4 text-sm">
        <div className="col-span-2 flex items-center justify-between gap-2">
          <dt className="font-medium text-muted-foreground">Project Status</dt>
          <dd>
            <Badge
              className={projectStatusStyle[project.status]}
              variant="outline"
            >
              {projectStatusLabel[project.status]}
            </Badge>
          </dd>
        </div>
        <div>
          <dt className="font-medium text-muted-foreground">SID</dt>
          <dd className="mt-1 text-foreground">
            {project.surveyEventId}
          </dd>
        </div>
        <div className="col-span-2"><dt className="font-medium text-muted-foreground">Billing Entity</dt><dd className="mt-1 text-foreground">{project.billingEntity || <span className="text-muted-foreground">Not provided</span>}</dd></div>
        <div className="col-span-2">
          <dt className="font-medium text-muted-foreground">Device Compatibility</dt>
          <dd className="mt-2 flex flex-wrap gap-1.5">
            {([ ["mobile", "Mobile"], ["tablet", "Tablet"], ["desktop", "Desktop"] ] as const).map(([key, label]) => {
              const supported = project.deviceCompatibility?.[key];
              const Icon = supported === undefined ? Minus : supported ? Check : X;
              return <Badge key={key} variant={supported ? "outline" : "secondary"} aria-label={`${label}: ${supported === undefined ? "Not defined" : supported ? "Supported" : "Not supported"}`} className="gap-1"><Icon aria-hidden="true" className="size-3" />{label}<span className="sr-only">{supported === undefined ? " - Not defined" : supported ? " - Supported" : " - Not supported"}</span></Badge>;
            })}
          </dd>
        </div>
        <div className="col-span-2 min-w-0">
          <dt className="font-medium text-muted-foreground">Categories</dt>
          <dd className="mt-2 space-y-3">
            {project.categoryPaths?.length ? project.categoryPaths.map((path, pathIndex) => <ol key={pathIndex} aria-label={`Category path ${pathIndex + 1}`} className="flex flex-wrap items-center gap-x-1 gap-y-1">{path.map((level, index) => <Fragment key={index}><li className={`min-w-0 max-w-full wrap-break-word ${index === path.length - 1 ? "text-foreground" : "text-muted-foreground"}`}>{level}</li>{index < path.length - 1 && <li aria-hidden="true"><ChevronRight className="size-3.5 text-muted-foreground" /></li>}</Fragment>)}</ol>) : <p className="text-muted-foreground">Not Defined</p>}
          </dd>
        </div>
      </dl>
    </aside>
  );
}
