"use client";

import { FilterTrigger } from "@/components/ui/filter-trigger";
import { useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function BillingEntityFilter({ entities, value, onChange }: {
  entities: string[];
  value: string[];
  onChange: (value: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const options = ["", ...entities].filter(entity => !entity || entity.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));

  return <Popover open={open} onOpenChange={next => { setOpen(next); setQuery(""); }}>
    <PopoverTrigger asChild>
      <FilterTrigger variant="outline" aria-label={`Filter by billing entity: ${value.length ? value.length + " selected" : "All"}`} className="w-full min-w-0 justify-between font-normal">
        <span className="truncate">Billing Entity: {value.length ? `${value.length} selected` : "All"}</span>
        <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
      </FilterTrigger>
    </PopoverTrigger>
    <PopoverContent className="w-(--radix-popover-trigger-width) p-2">
      <Input aria-label="Search billing entities" placeholder="Search billing entities..." value={query} onChange={event => setQuery(event.target.value)} />
      <ul aria-label="Billing entities" className="mt-2 max-h-64 overflow-y-auto">
        {options.map(entity => <li key={entity}>
          <button type="button" aria-pressed={entity ? value.includes(entity) : value.length === 0} className="flex w-full items-center gap-2 rounded-sm px-2 py-2 text-left text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => { onChange(!entity ? [] : value.includes(entity) ? value.filter(item => item !== entity) : [...value, entity]); }}>
            <span className="size-4 shrink-0">{(entity ? value.includes(entity) : value.length === 0) && <Check aria-hidden="true" className="size-4" />}</span>
            <span className="min-w-0 wrap-break-word">{entity || "All billing entities"}</span>
          </button>
        </li>)}
      </ul>
      {query.trim() && options.length === 1 && <p role="status" className="px-2 py-3 text-sm text-muted-foreground">No billing entities match your search.</p>}
    </PopoverContent>
  </Popover>;
}


/** Selected entity chips shared by Costs and Monthly Billing. */
export function SelectedBillingEntities({ value, onChange }: { value: string[]; onChange: (value: string[]) => void }) {
  if (!value.length) return null;
  return <div aria-label="Selected billing entities" className="flex flex-wrap gap-2">
    {value.map(entity => <button key={entity} type="button" title={entity} aria-label={`Remove Billing Entity: ${entity} filter`} className="inline-flex max-w-64 min-w-0 items-center gap-2 rounded-full border bg-muted px-3 py-1 text-xs hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => onChange(value.filter(item => item !== entity))}>
      <span className="truncate">{entity}</span><X aria-hidden="true" className="size-3 shrink-0" />
    </button>)}
  </div>;
}
