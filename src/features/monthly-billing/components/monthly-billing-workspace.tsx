"use client";

import { dateRangeForPreset } from "@/lib/date-ranges";

import { CostStatusBadge } from "@/components/cost-status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { ClearFiltersButton } from "@/components/ui/clear-filters-button";
import { useListPagination } from "@/hooks/use-list-pagination";
import { ListPagination } from "@/components/ui/list-pagination";
import { filterMonthlyRecords, monthlyRecordGroups } from "../monthly-billing-filters";
import { BillingEntityFilter, SelectedBillingEntities } from "@/features/costs/components/billing-entity-filter";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { pendingBillingPeriods } from "../pending-periods";
import { ExpandCollapseControls } from "@/components/ui/expand-collapse-controls";
import { useId, useState, type ReactNode } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Download, CircleHelp } from "lucide-react";
import { ViewCountBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { CostApprovalDialog } from "@/features/costs/components/cost-approval-dialog";
import { SelectedCostTotals } from "@/components/selected-cost-totals";
import type { CostInvoice } from "@/types/cost";
import { monthlyApprovalEntities, updateMonthlyInvoices } from "../monthly-approval";
import { withBasePath } from "@/lib/app-path";
import { MonthPicker } from "@/components/ui/month-picker";
import { usePrototypeState } from "@/components/prototype-state";
import { monthlyBillingPreview, type MonthlyBillingRecord } from "../monthly-billing-scenarios";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function MonthlyBillingWorkspace({ initialPeriod }: { initialPeriod?: "all" }) {
  const { scenario, monthlyBillingRevision } = usePrototypeState();
  const [currentMonth] = useState(() => {
    const parts = new Intl.DateTimeFormat("en", { year: "numeric", month: "2-digit", timeZone: "America/Argentina/Buenos_Aires" }).formatToParts(new Date());
    return `${parts.find(part => part.type === "year")!.value}-${parts.find(part => part.type === "month")!.value}`;
  });
  const [entityExpansion, setEntityExpansion] = useState<Record<string, boolean>>({});
  const isEntityOpen = (view: string, entity: string) => entityExpansion[`${view}:${entity}`] ?? view === "pending";
  const setEntityOpen = (view: string, entity: string, open: boolean) => setEntityExpansion(previous => ({ ...previous, [`${view}:${entity}`]: open }));
  const [activeView, setActiveView] = useState<"pending" | "history">("pending");
  const [period, setPeriod] = useState(initialPeriod ?? currentMonth);
  const [defaultHistoryDates] = useState(() => dateRangeForPreset("Last 3 Months", localDateValueInArgentina()));
  const [historyDates, setHistoryDates] = useState(defaultHistoryDates);
  const [filterReset, setFilterReset] = useState(0);
  const [billingEntities, setBillingEntities] = useState<string[]>([]);
  const range = historyDates.from ? { from: historyDates.from.slice(0, 7), to: historyDates.to.slice(0, 7) } : null;
  const pendingRange = period === "all" ? null : { from: period, to: period };
  const changePeriod = (value: string) => { setPeriod(value); setSelection({ scope: "", entities: [] }); };
  const shiftMonth = (offset: number) => {
    const [year, month] = period.split("-").map(Number);
    changePeriod(new Date(Date.UTC(year, month - 1 + offset, 1)).toISOString().slice(0, 7));
  };
  const [savedRecords, setSavedRecords] = useState(monthlyBillingPreview);
  const [selection, setSelection] = useState<{ scope: string; entities: string[] }>({ scope: "", entities: [] });
  const [approving, setApproving] = useState(false);
  const records = scenario === "monthly-empty" ? [] : savedRecords;
  const matchingRecords = filterMonthlyRecords(records, activeView, billingEntities, activeView === "history" ? range : pendingRange);
  const entityPagination = useListPagination([...new Set(matchingRecords.map(record => record.billingEntity))], JSON.stringify([activeView, scenario, period, historyDates, billingEntities, monthlyBillingRevision]));
  const pageRecords = matchingRecords.filter(record => entityPagination.items.includes(record.billingEntity));
  const scope = JSON.stringify([scenario, period, billingEntities, monthlyBillingRevision, activeView, entityPagination.page, entityPagination.pageSize]);
  const selected = selection.scope === scope ? selection.entities : [];
  const pending = activeView === "pending" ? pageRecords : [];
  const allPendingCount = filterMonthlyRecords(records, "pending", billingEntities, null).length;
  const pendingPeriods = pendingBillingPeriods(filterMonthlyRecords(records, "pending", billingEntities, null), period);
  const visibleEntities = [...new Set(pending.map(record => record.billingEntity))];
  const chosen = pending.filter(record => selected.includes(record.billingEntity));
  const [editingIds, setEditingIds] = useState<string[] | null>(null);
  const [restoredRevision, setRestoredRevision] = useState(monthlyBillingRevision);
  if (restoredRevision !== monthlyBillingRevision) {
    setRestoredRevision(monthlyBillingRevision);
    setSavedRecords(monthlyBillingPreview);
    setSelection({ scope: "", entities: [] });
    setApproving(false);
    setEditingIds(null);
    setActiveView("pending");
  }
  const approvalEntities = monthlyApprovalEntities(chosen);
  const editingRecords = savedRecords.filter(record => editingIds?.includes(record.id));
  const confirmApproval = (invoices: CostInvoice[]) => {
    const ids = new Set(chosen.map(record => record.id));
    const approvedAt = new Date().toISOString();
    setSavedRecords(previous => previous.map(record => ids.has(record.id) ? { ...record, status: "history", approvedAt, invoiceNumber: invoices.find(invoice => invoice.billingEntity === record.billingEntity && invoice.currency === record.currency)?.invoiceNumber ?? "" } : record));
    setApproving(false);
    setSelection({ scope, entities: [] });
  };
  return (
    <Tabs value={activeView} className="gap-6" onValueChange={value => { setActiveView(value === "history" ? "history" : "pending"); setSelection({ scope, entities: [] }); }}>
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Monthly Billing</h1>
        <TabsList aria-label="Monthly billing views">
          <TabsTrigger value="pending">Pending Approval <ViewCountBadge active={activeView === "pending"} className="ml-2">{records.filter(record => record.status === "pending").length}</ViewCountBadge></TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
      </header>
      <div className="billing-controls">
      <div className="billing-toolbar" role="group" aria-label="Monthly billing filters">
            {activeView === "pending" && <div className="billing-selection flex flex-wrap items-center gap-3">
            <label className="flex min-h-9 items-center gap-2 text-sm"><Checkbox aria-label="Select all billing entities on this page" checked={visibleEntities.length > 0 && selected.length === visibleEntities.length ? true : selected.length ? "indeterminate" : false} disabled={!visibleEntities.length} onCheckedChange={checked => setSelection({ scope, entities: checked === true ? visibleEntities : [] })} />Select all</label>
            {selected.length > 0 && <span className="inline-flex items-center rounded-full bg-muted/60 px-2 py-0.5 text-xs font-medium text-muted-foreground" aria-live="polite">{selected.length} Selected</span>}
            </div>}
        <div className="billing-dates flex min-w-0 items-center gap-2">
        {activeView === "history" ? <div className="w-72 max-w-full">
          <DateRangePicker key={filterReset} value={historyDates} onChange={setHistoryDates} label="History billing period" initialPresetLabel="Last 3 Months" placeholder="All periods" currentDate={localDateValueInArgentina()} />
        </div> : <>
          <Button type="button" variant="outline" className="px-3" aria-label="Previous billing month" disabled={period === "all" || period === "1900-01"} onClick={() => shiftMonth(-1)}><ChevronLeft className="size-4" /></Button>
          <MonthPicker value={period} onChange={changePeriod} defaultMonth={currentMonth} label="Billing Period" pendingCounts={pendingPeriods.counts} />
          <Button type="button" variant="outline" className="px-3" aria-label="Next billing month" disabled={period === "all" || period === "9999-12"} onClick={() => shiftMonth(1)}><ChevronRight className="size-4" /></Button>
        </>}
        </div>
        <div className="billing-entity min-w-0"><BillingEntityFilter entities={[...new Set(records.map(record => record.billingEntity))].sort()} value={billingEntities} onChange={value => { setBillingEntities(value); setSelection({ scope: "", entities: [] }); }} /></div>


            <div className="billing-actions flex flex-wrap items-center gap-1">
              <ExpandCollapseControls
                canExpand={pageRecords.some(record => !isEntityOpen(activeView, record.billingEntity))}
                canCollapse={pageRecords.some(record => isEntityOpen(activeView, record.billingEntity))}
                onExpand={() => setEntityExpansion(previous => ({ ...previous, ...Object.fromEntries(pageRecords.map(record => [`${activeView}:${record.billingEntity}`, true])) }))}
                onCollapse={() => setEntityExpansion(previous => ({ ...previous, ...Object.fromEntries(pageRecords.map(record => [`${activeView}:${record.billingEntity}`, false])) }))}
              />
        {(billingEntities.length > 0 || (activeView === "pending" ? period !== currentMonth : historyDates.from !== defaultHistoryDates.from || historyDates.to !== defaultHistoryDates.to)) && <ClearFiltersButton onClick={() => {
          setBillingEntities([]);
          setPeriod(currentMonth);
          setHistoryDates(defaultHistoryDates);
          setFilterReset(value => value + 1);
          setSelection({ scope: "", entities: [] });
        }} />}
            </div>

      </div>
      </div>
      <SelectedBillingEntities value={billingEntities} onChange={value => { setBillingEntities(value); setSelection({ scope: "", entities: [] }); }} />
      {(["pending", "history"] as const).map(view => (
        <TabsContent key={view} value={view} className="space-y-4">
          {view === "pending" &&
            <SelectedCostTotals totals={[...new Set(chosen.map(record => record.currency))].map(currency => ({ currency, amount: chosen.filter(record => record.currency === currency).reduce((sum, record) => sum + record.total, 0) }))}>
              <Button variant="success" disabled={!chosen.length} onClick={() => setApproving(true)}>Approve Selected</Button>
            </SelectedCostTotals>}
          <MonthlyRecords emptyAction={view === "pending" && period !== "all" && allPendingCount > 0 ? <Button type="button" variant="outline" className="h-auto min-h-10 max-w-full flex-wrap border-orange-200 bg-orange-50 py-2 text-orange-900 hover:bg-orange-100" onClick={() => changePeriod("all")}>
            View <ViewCountBadge active={false} className="border-orange-200 bg-orange-100 text-orange-900">{allPendingCount}</ViewCountBadge> pending {allPendingCount === 1 ? "record" : "records"} in All periods
          </Button> : undefined} expansion={entityExpansion} onExpand={(entity, open) => setEntityOpen(view, entity, open)} key={JSON.stringify([activeView, period, historyDates, billingEntities, monthlyBillingRevision])} records={view === activeView ? pageRecords : []} history={view === "history"} filtered={records.length > 0 && (billingEntities.length > 0 || (view === "history" ? range !== null : pendingRange !== null))} selected={selected} onEdit={record => setEditingIds(savedRecords.filter(candidate => candidate.status === "history" && candidate.billingEntity === record.billingEntity && (record.billingPeriod ? candidate.billingPeriod?.from === record.billingPeriod.from && candidate.billingPeriod?.to === record.billingPeriod.to : candidate.id === record.id)).map(candidate => candidate.id))} onSelect={view === "pending" ? (entity, checked) => setSelection({ scope, entities: checked ? [...selected, entity] : selected.filter(value => value !== entity) }) : undefined} />
          <ListPagination {...entityPagination} noun="billing entities" onPageChange={page => { entityPagination.onPageChange(page); setSelection({ scope: "", entities: [] }); }} onPageSizeChange={size => { entityPagination.onPageSizeChange(size); setSelection({ scope: "", entities: [] }); }} />
        </TabsContent>
      ))}
      {editingIds && <CostApprovalDialog groups={[]} approvalEntities={monthlyApprovalEntities(editingRecords)} monthly mode="edit" processing={false} error={null} onCancel={() => setEditingIds(null)} onConfirm={invoices => {
        setSavedRecords(previous => updateMonthlyInvoices(previous, editingIds, invoices));
        setEditingIds(null);
      }} />}
      {approving && <CostApprovalDialog groups={[]} approvalEntities={approvalEntities} monthly processing={false} error={null} onCancel={() => setApproving(false)} onConfirm={confirmApproval} />}
    </Tabs>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(value));
}

function MonthlyRecords({ emptyAction, expansion, onExpand, records, history, filtered, selected, onSelect, onEdit }: { emptyAction?: ReactNode; expansion: Record<string, boolean>; onExpand: (entity: string, open: boolean) => void; records: MonthlyBillingRecord[]; history: boolean; filtered: boolean; selected: string[]; onEdit: (record: MonthlyBillingRecord) => void; onSelect?: (entity: string, checked: boolean) => void }) {
  if (!records.length) return (
    <EmptyState title={filtered ? "No monthly billing records match these filters" : history ? "No monthly billing history available" : "No monthly billing records are pending approval"} description={filtered ? "No records match the selected filters." : history ? "Processed monthly billing records will appear here." : "Published monthly billing records will appear here for approval."}>{emptyAction}</EmptyState>
  );
  const entities = [...new Set(records.map(record => record.billingEntity))];
  return <div className="space-y-4">
    {entities.map(entity => <MonthlyEntityGroup key={`${history}:${entity}`} open={expansion[`${history ? "history" : "pending"}:${entity}`] ?? !history} onOpenChange={open => onExpand(entity, open)} entity={entity} records={records.filter(record => record.billingEntity === entity)} history={history} selected={selected.includes(entity)} onSelect={onSelect ? checked => onSelect(entity, checked) : undefined} onEdit={onEdit} />)}
  </div>;
}


function MonthlyEntityGroup({ open, onOpenChange, entity, records, history, selected, onSelect, onEdit }: { open: boolean; onOpenChange: (open: boolean) => void; entity: string; records: MonthlyBillingRecord[]; history: boolean; selected: boolean; onSelect?: (checked: boolean) => void; onEdit: (record: MonthlyBillingRecord) => void }) {
  const contentId = useId();
  const groups = monthlyRecordGroups(records);
  return <section className="overflow-hidden rounded-md border bg-card" aria-label={entity}>
    <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-muted/30 px-3 py-2">
      <div className="flex min-w-0 basis-full items-center gap-1 sm:flex-1 sm:basis-64">
        {onSelect && <label className="flex size-9 shrink-0 items-center justify-center"><Checkbox aria-label={`Select ${entity}`} checked={selected} onCheckedChange={checked => onSelect(checked === true)} /></label>}
        <Button type="button" variant="ghost" size="sm" className="size-7 shrink-0 px-0" aria-label={`${open ? "Collapse" : "Expand"} billing records for ${entity}`} aria-expanded={open} aria-controls={contentId} onClick={() => onOpenChange(!open)}>
          {open ? <ChevronDown aria-hidden="true" className="size-4" /> : <ChevronRight aria-hidden="true" className="size-4" />}
        </Button>
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
          <CostStatusBadge status={history ? "approved" : "pending_approval"} />
          <h2 className="break-words text-base font-semibold leading-6 text-primary"><button type="button" className="rounded-sm text-left underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-expanded={open} aria-controls={contentId} onClick={() => onOpenChange(!open)}>{entity}</button></h2>
        </div>
      </div>
      <MonthlyReportDownloads entity={entity} records={records} />
    </header>
    <div id={contentId} hidden={!open} role="region" aria-label={`Billing records for ${entity}`} tabIndex={open ? 0 : undefined} className="max-h-[min(65dvh,40rem)] overflow-y-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
      {open && groups.map(([month, monthRecords]) => <section key={month} className="border-t" aria-label={month === "unknown" ? "Billing period not provided" : month}>
        <h3 className="sticky top-0 z-10 border-b bg-muted px-4 py-2 text-sm font-medium">{month === "unknown" ? "Billing period not provided" : new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${month}-01T00:00:00Z`))}</h3>
        <ul className="divide-y">
        {monthRecords.map(record => <li key={record.id} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-4">
          <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <div><dt className="text-muted-foreground">Published Date</dt><dd>{formatDate(record.publishedAt)}<span className="ml-1 text-muted-foreground">{record.publishedAt.slice(11, 16)} UTC</span></dd></div>
            {history && <div><dt className="text-muted-foreground">Invoice Number</dt><dd><button type="button" className="text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={`Edit invoice number for ${record.billingEntity}, ${record.currency}`} onClick={() => onEdit(record)}>{record.invoiceNumber || "Not provided"} ({record.currency})</button></dd></div>}
            <div><dt className="text-muted-foreground">Completes</dt><dd className="tabular-nums">{record.completes.toLocaleString("en")}</dd></div>
          </dl>
          <div className="ml-auto text-right"><p className="text-sm text-muted-foreground">Total</p><p className="text-lg font-semibold tabular-nums">{new Intl.NumberFormat("en", { style: "currency", currency: record.currency }).format(record.total)} <span className="text-sm">{record.currency}</span></p></div>
        </li>)}
        </ul>
      </section>)}
    </div>
  </section>;
}


function MonthlyReportDownloads({ entity, records }: { entity: string; records: MonthlyBillingRecord[] }) {
  const reports = [...new Map(records.filter(record => record.reportUrl && record.billingPeriod).map(record => [record.reportUrl, record])).values()];
  if (!reports.length) return null;
  if (reports.length === 1) {
    const report = reports[0];
    return <Button asChild variant="outline" size="sm" className="max-w-full">
      <a href={withBasePath(report.reportUrl!)} download aria-label={`Download Report for ${entity}, ${report.billingPeriod!.from.slice(0, 7)}`}><Download aria-hidden="true" className="size-4 shrink-0" />Download Report</a>
    </Button>;
  }
  return <div className="ml-auto flex shrink-0 items-center gap-1">
    <Button type="button" variant="outline" size="sm" aria-label={`Download ${reports.length} Reports for ${entity}`} onClick={() => {
      for (const report of reports) {
        const link = document.createElement("a");
        link.href = withBasePath(report.reportUrl!);
        link.download = "";
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
    }}><Download aria-hidden="true" className="size-4 shrink-0" />Download {reports.length} Reports</Button>
    <Popover>
      <PopoverTrigger asChild>
        <Button type="button" variant="ghost" size="sm" className="size-9 shrink-0 px-0 text-muted-foreground" aria-label={`Download individual reports for ${entity}`} title="Download Individual Reports"><CircleHelp aria-hidden="true" className="size-4" /></Button>
      </PopoverTrigger>
      <PopoverContent align="end" aria-label={`Individual reports for ${entity}`}>
      <h3 className="text-sm font-semibold">Download Individual Reports</h3>
      <p className="my-2 text-xs text-muted-foreground">If your browser blocks multiple downloads, download each report below.</p>
      <ul className="space-y-1">
        {reports.map(report => <li key={report.reportUrl}><a className="inline-flex min-h-9 items-center gap-2 text-primary underline-offset-4 hover:underline" href={withBasePath(report.reportUrl!)} download aria-label={`Download Report for ${entity}, ${report.billingPeriod!.from.slice(0, 7)}`}><Download aria-hidden="true" className="size-4 shrink-0" />{formatDate(report.billingPeriod!.from)} – {formatDate(report.billingPeriod!.to)}</a></li>)}
      </ul>
      </PopoverContent>
    </Popover>
  </div>;
}

function localDateValueInArgentina() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
