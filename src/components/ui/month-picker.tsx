"use client";

import { FilterTrigger } from "@/components/ui/filter-trigger";
import { useId, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const months = Array.from({ length: 12 }, (_, index) => new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2026, index, 1))));

export function MonthPicker({ value, onChange, defaultMonth, label, pendingCounts = {} }: {
  value: string;
  onChange: (value: string) => void;
  defaultMonth: string;
  label: string;
  pendingCounts?: Readonly<Record<string, number>>;
}) {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(Number(defaultMonth.slice(0, 4)));
  const id = useId();
  const select = (next: string) => { onChange(next); setOpen(false); };
  const display = value === "all" ? "All periods" : new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}-01T12:00:00Z`));
  return <div>
    <label htmlFor={id} className="sr-only">{label}</label>
    <Popover open={open} onOpenChange={next => {
      if (next) setYear(Number((value === "all" ? defaultMonth : value).slice(0, 4)));
      setOpen(next);
    }}>
      <PopoverTrigger asChild><FilterTrigger id={id} type="button" variant="outline" className="min-w-48 justify-start"><CalendarDays aria-hidden="true" className="size-4" />{display}</FilterTrigger></PopoverTrigger>
      <PopoverContent aria-label="Choose billing month" className="space-y-3">
        <div className="flex items-center justify-between">
          <Button type="button" variant="ghost" size="sm" aria-label="Previous year" disabled={year <= 1900} onClick={() => setYear(year - 1)}><ChevronLeft className="size-4" /></Button>
          <span className="text-sm font-semibold" aria-live="polite">{year}</span>
          <Button type="button" variant="ghost" size="sm" aria-label="Next year" disabled={year >= 9999} onClick={() => setYear(year + 1)}><ChevronRight className="size-4" /></Button>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {months.map((name, index) => {
            const month = `${year}-${String(index + 1).padStart(2, "0")}`;
            const pending = pendingCounts[month] ?? 0;
            return <Button key={name} type="button" size="sm" variant={value === month ? "default" : "ghost"} aria-label={`${name} ${year}${pending ? `, ${pending} pending approval` : ""}`} aria-pressed={value === month} onClick={() => select(month)}><span>{name}</span>{pending > 0 && <span aria-hidden="true" className="rounded-full bg-orange-100 px-1.5 text-[10px] font-semibold text-orange-900 tabular-nums">{pending}</span>}</Button>;
          })}
        </div>
        <Button type="button" variant="outline" size="sm" className="w-full" aria-pressed={value === "all"} onClick={() => select("all")}>All periods</Button>
      </PopoverContent>
    </Popover>
  </div>;
}
