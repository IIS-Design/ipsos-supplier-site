"use client";

import { useMemo, useState } from "react";
import styles from "@/components/ui/surface-gradient.module.css";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronRight, Search, X } from "lucide-react";
import { usePrototypeState } from "@/components/prototype-state";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { ViewCountBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { Input } from "@/components/ui/input";
import { ListPagination } from "@/components/ui/list-pagination";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { withBasePath } from "@/lib/app-path";
import { costsForView, filterCostGroups, getCostTotals, groupCosts } from "@/features/costs/cost-groups";
import type { CostGroup } from "@/features/costs/cost-groups";
import { previewCostAdjustments, previewMultipleBillingEntities } from "@/features/costs/cost-scenarios";
import { BillingEntityFilter } from "./billing-entity-filter";
import { CostEventCard, money } from "./cost-event-card";
import { relatedInvoiceProjects } from "../related-invoices";
import { CostApprovalDialog } from "./cost-approval-dialog";
import type { CostApproval, CostInvoice, Cost } from "@/types/cost";
import type { Project } from "@/types/project";
import type { Subsample } from "@/types/subsample";
import { CountryFlag } from "@/components/ui/country-flag";
import type { User, UserRole } from "@/types/user";

type View = "pending" | "history";
type Decision = "approved" | "rejected";
const childIds = (group: CostGroup) => group.subsamples.map(item => `${group.id}/subsample/${item.id}`);

export function CostsWorkspace({ costs: sourceCosts, projects: sourceProjects, subsamples, supplierName, users, userRole }: {
  costs: Cost[]; projects: Project[]; subsamples: Subsample[]; supplierName: string; users: User[]; userRole: UserRole;
}) {
  const { empty, scenario, setScenario } = usePrototypeState();
  const router = useRouter();
  const multipleEntitiesPreview = scenario === "costs-multiple-entities";
  const [previewApprovals, setPreviewApprovals] = useState<Record<string, CostApproval>>({});
  const examples = useMemo(() => previewMultipleBillingEntities(sourceCosts, sourceProjects, subsamples), [sourceCosts, sourceProjects, subsamples]);
  const projects = multipleEntitiesPreview ? examples.projects : sourceProjects;
  const costs = useMemo(() => empty ? [] : multipleEntitiesPreview ? examples.costs.map(cost => previewApprovals[cost.id] ? { ...cost, status: previewApprovals[cost.id].status, approval: previewApprovals[cost.id] } : cost) : previewCostAdjustments(sourceCosts, scenario), [empty, multipleEntitiesPreview, examples, previewApprovals, sourceCosts, scenario]);
  const canDecide = userRole === "admin";
  const previewing = scenario.startsWith("costs-");
  const [view, setView] = useState<View>("pending");
  const [search, setSearch] = useState("");
  const [billingEntity, setBillingEntity] = useState<string[]>([]);
  const [country, setCountry] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [editingGroup, setEditingGroup] = useState<CostGroup | null>(null);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const pendingGroups = useMemo(() => groupCosts(costsForView(costs, "pending"), projects, subsamples), [costs, projects, subsamples]);
  const historyGroups = useMemo(() => groupCosts(costsForView(costs, "history"), projects, subsamples).sort((a, b) => {
    const latest = (group: CostGroup) => group.records.reduce((date, cost) => {
      const next = cost.approval?.decidedAt ?? cost.publishedAt ?? "";
      return next > date ? next : date;
    }, "");
    return latest(b).localeCompare(latest(a));
  }), [costs, projects, subsamples]);
  const billingEntities = [...new Set([...pendingGroups, ...historyGroups].flatMap(group => group.project?.billingEntity?.trim() ? [group.project.billingEntity.trim()] : []))].sort((a, b) => a.localeCompare(b));
  const countries = [...new Set([...costs.map(cost => cost.country), ...subsamples.map(item => item.country)])].filter(Boolean).sort();
  const invalidDates = view === "history" && Boolean(dateFrom && dateTo && dateFrom > dateTo);
  const rows = filterCostGroups(view === "pending" ? pendingGroups : historyGroups, {
    search, country, billingEntities: billingEntity, dateFrom: view === "history" ? dateFrom : undefined, dateTo: view === "history" ? dateTo : undefined,
  });
  const currentPage = Math.min(page, Math.max(1, Math.ceil(rows.length / pageSize)));
  const pageRows = view === "history" ? rows.slice((currentPage - 1) * pageSize, currentPage * pageSize) : rows;
  const selectedGroups = rows.filter(group => selectedIds.has(group.id));
  // Send all pending entries of selected events, even if only one child matched a filter.
  const selectedCostIds = selectedGroups.flatMap(group => group.records.map(cost => cost.id));
  const selectedTotals = getCostTotals(selectedGroups.flatMap(group => group.records));
  const allSelected = rows.length > 0 && selectedGroups.length === rows.length;
  const clearSelection = () => { setSelectedIds(new Set()); setPage(1); };
  function toggleExpanded(id: string) {
    setExpandedIds(current => { const next = new Set(current); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  }
  function expandMatching(open: boolean) {
    setExpandedIds(current => {
      const next = new Set(current);
      pageRows.forEach(group => [group.id, ...childIds(group)].forEach(id => { if (open) next.add(id); else next.delete(id); }));
      return next;
    });
  }
  function selectGroup(id: string, checked: boolean) {
    setSelectedIds(current => { const next = new Set(current); if (checked) next.add(id); else next.delete(id); return next; });
  }
  function changeView(next: string) {
    setView(next as View); setCountry("all"); setDateFrom(""); setDateTo(""); clearSelection();
  }
  async function saveInvoices(invoices: CostInvoice[]) {
    if (!editingGroup || !invoices.length) return;
    setProcessing(true); setError(null);
    try {
      if (multipleEntitiesPreview) {
        setPreviewApprovals(previous => {
          const next = { ...previous };
          for (const invoice of invoices) {
            const targets = invoice.applyToRelated ? relatedInvoiceProjects(editingGroup, historyGroups, invoice.currency).flatMap(group => group.records) : editingGroup.records.filter(cost => cost.currency === invoice.currency);
            for (const cost of targets) if (next[cost.id]) next[cost.id] = { ...next[cost.id], invoiceNumber: invoice.invoiceNumber };
          }
          return next;
        });
      } else {
        const response = await fetch(withBasePath("/api/costs/invoices/"), { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ costIds: editingGroup.records.map(cost => cost.id), invoices }) });
        const payload = await response.json() as { message?: string };
        if (!response.ok) { setError(payload.message ?? "Unable to save invoice numbers."); return; }
        router.refresh();
      }
      setEditingGroup(null); setSuccess("Invoice numbers updated successfully.");
    } catch { setError("Unable to connect to the service. Please try again."); }
    finally { setProcessing(false); }
  }
  async function submitDecision(invoices?: CostInvoice[]) {
    if (!decision || !selectedCostIds.length) return;
    if (multipleEntitiesPreview) {
      const decidedAt = new Date().toISOString();
      const batchId = crypto.randomUUID();
      setPreviewApprovals(previous => ({ ...previous, ...Object.fromEntries(selectedGroups.flatMap(group => group.records.map(cost => [cost.id, { status: decision, decidedAt, batchId, decidedByUserId: users.find(user => user.role === "admin")!.id, billingEntity: group.project?.billingEntity, invoiceNumber: invoices?.find(invoice => invoice.billingEntity === group.project?.billingEntity && invoice.currency === cost.currency)?.invoiceNumber } satisfies CostApproval]))) }));
      setSuccess(`${selectedGroups.length} survey event(s) ${decision} successfully.${decision === "approved" ? " You can add or edit the Invoice ID in History." : ""}`);
      setDecision(null); clearSelection(); return;
    }
    setProcessing(true); setError(null); setSuccess(null);
    try {
      const response = await fetch(withBasePath("/api/costs/decisions/"), {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ decision, costIds: selectedCostIds, ...(invoices ? { invoices } : {}) }),
      });
      const payload = await response.json() as { message?: string };
      if (!response.ok) { setError(payload.message ?? "Unable to update selected costs."); return; }
      setSuccess(`${selectedGroups.length} survey event(s) ${decision} successfully.${decision === "approved" ? " You can add or edit the Invoice ID in History." : ""}`);
      setDecision(null); clearSelection(); router.refresh();
    } catch { setError("Unable to connect to the service. Please try again."); }
    finally { setProcessing(false); }
  }
  const hasFilters = Boolean(search.trim() || billingEntity.length || country !== "all" || dateFrom || dateTo);
  return <div className="space-y-5">
    <header className="flex flex-wrap items-center gap-x-4 gap-y-2"><h1 className="text-2xl font-semibold tracking-tight">Costs</h1><Tabs value={view} onValueChange={changeView}><TabsList aria-label="Cost views"><TabsTrigger value="pending">Pending Approval <ViewCountBadge active={view === "pending"} className="ml-2">{pendingGroups.length}</ViewCountBadge></TabsTrigger><TabsTrigger value="history">History</TabsTrigger></TabsList></Tabs></header>
    {previewing && !multipleEntitiesPreview && <p className="text-sm text-muted-foreground">Previewing example costs. <button type="button" className="text-primary underline underline-offset-4" onClick={() => setScenario("")}>Return to current data to approve costs</button>.</p>}
    {success && <p className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900" role="status">{success}</p>}
    <div className={`${styles.card} grid min-w-0 grid-cols-1 gap-3 rounded-md border border-border p-3 lg:grid-cols-[minmax(220px,1fr)_minmax(200px,280px)_240px]`}>
      <div className="relative"><Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Search costs by project, SID, subsample, or job book" placeholder="Search by Project, SID, Subsample or Job Book..." className="pl-9" value={search} onChange={event => { setSearch(event.target.value); clearSelection(); }} /></div>
      <BillingEntityFilter entities={billingEntities} value={billingEntity} onChange={value => { setBillingEntity(value); clearSelection(); }} />
      {view === "pending" ? <Select value={country} onValueChange={value => { setCountry(value); clearSelection(); }}><SelectTrigger aria-label="Filter costs by country"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">Country: All</SelectItem>{countries.map(item => <SelectItem key={item} value={item}><span className="inline-flex items-center gap-1.5"><CountryFlag country={item} /><span>{item}</span></span></SelectItem>)}</SelectContent></Select> : <DateRangePicker label="Approval date range" value={{ from: dateFrom, to: dateTo }} onChange={range => { setDateFrom(range.from); setDateTo(range.to); clearSelection(); }} />}

    </div>
    {billingEntity.length > 0 && <div aria-label="Selected billing entities" className="flex flex-wrap gap-2">{billingEntity.map(entity => <button key={entity} type="button" title={entity} aria-label={`Remove Billing Entity: ${entity} filter`} className="inline-flex max-w-64 min-w-0 items-center gap-2 rounded-full border bg-muted px-3 py-1 text-xs hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => { setBillingEntity(billingEntity.filter(item => item !== entity)); clearSelection(); }}><span className="truncate">{entity}</span><X aria-hidden="true" className="size-3 shrink-0" /></button>)}</div>}
    {invalidDates && <p className="text-sm text-destructive" role="alert">Start date must be on or before end date.</p>}
    <div className="flex flex-wrap items-center justify-between gap-3">
      {canDecide && view === "pending" && <div className="flex flex-wrap items-center gap-3"><label className="flex min-h-9 items-center gap-2 text-sm"><Checkbox aria-label="Select all visible pending survey events" checked={allSelected ? true : selectedGroups.length > 0 ? "indeterminate" : false} onCheckedChange={checked => setSelectedIds(checked === true ? new Set(rows.map(group => group.id)) : new Set())} />Select all</label><span className="text-sm text-muted-foreground" aria-live="polite">{selectedGroups.length} Selected</span>{selectedTotals.length > 0 && <span className="text-sm font-medium tabular-nums" aria-live="polite">Total Cost: {selectedTotals.map(total => money(total.amount, total.currency)).join(" + ")}</span>}<Button variant="success" disabled={!selectedGroups.length || processing || (previewing && !multipleEntitiesPreview)} onClick={() => { setError(null); setDecision("approved"); }}>Approve Selected</Button></div>}
      <div className="ml-auto flex flex-wrap items-center gap-1"><Button size="sm" variant="ghost" disabled={!pageRows.length || pageRows.every(group => [group.id, ...childIds(group)].every(id => expandedIds.has(id)))} onClick={() => expandMatching(true)}><ChevronRight className="size-4" aria-hidden="true" />Expand All</Button><Button size="sm" variant="ghost" disabled={!pageRows.some(group => expandedIds.has(group.id))} onClick={() => expandMatching(false)}><ChevronDown className="size-4" aria-hidden="true" />Collapse All</Button>{hasFilters && <Button size="sm" variant="ghost" className="text-muted-foreground" onClick={() => { setSearch(""); setBillingEntity([]); setCountry("all"); setDateFrom(""); setDateTo(""); clearSelection(); }}><X className="size-3.5" aria-hidden="true" />Clear Filters</Button>}</div>
    </div>
    {hasFilters && rows.length > 0 && <p className="text-xs text-muted-foreground">Matching survey events include all their {view === "pending" ? "pending" : "processed"} cost entries.</p>}
    {rows.length ? <ul className="space-y-3" aria-label={view === "pending" ? "Survey events pending cost approval" : "Survey event cost history"}>{pageRows.map(group => <CostEventCard key={group.id} group={group} open={expandedIds.has(group.id)} onOpenChange={() => toggleExpanded(group.id)} expandedIds={expandedIds} onToggleSubsample={toggleExpanded} selected={selectedIds.has(group.id)} onSelect={checked => selectGroup(group.id, checked)} canSelect={canDecide && view === "pending"} history={view === "history"} users={users} supplierName={supplierName} onEditInvoice={canDecide && view === "history" && group.records.some(cost => cost.status === "approved") && (!previewing || multipleEntitiesPreview) ? () => { setError(null); setEditingGroup({ ...group, records: group.records.filter(cost => cost.status === "approved") }); } : undefined} />)}</ul> : <div className="rounded-md border bg-card px-5 py-10 text-center"><p className="text-lg font-medium">{!costs.length ? "No costs available" : hasFilters ? "No costs match these filters" : view === "pending" ? "No costs are pending approval" : "No cost history available"}</p><p className="mt-1 text-sm text-muted-foreground">{view === "pending" ? "New pending cost records will appear here." : "Processed cost records will appear here."}</p></div>}
    {view === "history" && <ListPagination total={rows.length} noun="survey events" page={currentPage} pageSize={pageSize} onPageChange={setPage} onPageSizeChange={size => { setPageSize(size); setPage(1); }} />}
    {editingGroup && <CostApprovalDialog mode="edit" groups={[editingGroup]} relatedGroups={historyGroups} processing={processing} error={error} onCancel={() => setEditingGroup(null)} onConfirm={invoices => { void saveInvoices(invoices); }} />}
    {decision === "approved" && <CostApprovalDialog groups={selectedGroups} processing={processing} error={error} onCancel={() => setDecision(null)} onConfirm={invoices => { void submitDecision(invoices); }} />}
    <AlertDialog open={decision === "rejected"} onOpenChange={open => { if (!open && !processing) setDecision(null); }}><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>{decision === "approved" ? "Approve selected costs?" : "Reject selected costs?"}</AlertDialogTitle><AlertDialogDescription>This will {decision === "approved" ? "approve" : "reject"} all {selectedCostIds.length} pending cost entries across {selectedGroups.length} selected survey event(s).</AlertDialogDescription></AlertDialogHeader>{error && <p role="alert" className="rounded-md border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">{error}</p>}<AlertDialogFooter><AlertDialogCancel disabled={processing}>Cancel</AlertDialogCancel><AlertDialogAction disabled={processing} variant={decision === "rejected" ? "outline" : "success"} onClick={event => { event.preventDefault(); void submitDecision(); }}>{processing ? "Processing…" : decision === "approved" ? "Approve Selected" : "Reject Selected"}</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
  </div>;
}
