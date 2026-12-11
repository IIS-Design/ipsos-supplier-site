"use client";

import { useId, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { relatedInvoiceProjects } from "../related-invoices";
import { Input } from "@/components/ui/input";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { groupCostApprovals } from "../approval-groups";
import type { CostGroup } from "../cost-groups";
import type { Cost, CostInvoice } from "@/types/cost";
import { money } from "./cost-event-card";

export type ApprovalEntity = {
  billingEntity: string;
  totals: { currency: string; amount: number }[];
  projects: { id: string; projectId?: string; project?: { name: string }; records: (Pick<Cost, "id" | "currency" | "totalCost"> & { approval?: { invoiceNumber?: string } })[] }[];
};

export function CostApprovalDialog({ groups, processing, error, onCancel, onConfirm, mode = "approve", relatedGroups = [], approvalEntities, monthly = false }: {
  approvalEntities?: ApprovalEntity[];
  monthly?: boolean;
  relatedGroups?: CostGroup[];
  mode?: "approve" | "edit";
  groups: CostGroup[];
  processing: boolean;
  error: string | null;
  onCancel: () => void;
  onConfirm: (invoices: CostInvoice[]) => void;
}) {
  const id = useId();
  const entities = approvalEntities ?? groupCostApprovals(groups);
  const [step, setStep] = useState(0);
  const [initialInvoices] = useState<Record<string, string>>(() => Object.fromEntries(entities.flatMap((entity, index) => entity.totals.map(total => {
    const values = [...new Set(entity.projects.flatMap(project => project.records).filter(cost => cost.currency === total.currency).map(cost => cost.approval?.invoiceNumber ?? ""))];
    return [JSON.stringify([index, total.currency]), mode === "edit" && values.length === 1 ? values[0] : ""];
  }))));
  const [invoices, setInvoices] = useState(initialInvoices);
  const [applyRelated, setApplyRelated] = useState<Record<string, boolean>>({});
  const [confirmClose, setConfirmClose] = useState(false);
  const hasUnsavedInvoices = Object.values(applyRelated).some(Boolean) || Object.entries(invoices).some(([key, value]) => value.trim() !== initialInvoices[key].trim());
  const current = entities[step];
  const last = step === entities.length - 1;
  const missingEntity = entities.some(entity => !entity.billingEntity);
  if (!current) return null;

  return <><Dialog open onOpenChange={open => {
    if (open || processing || confirmClose) return;
    if (hasUnsavedInvoices) setConfirmClose(true);
    else onCancel();
  }}>
    <DialogContent aria-describedby={undefined} onEscapeKeyDown={event => { if (processing || confirmClose) event.preventDefault(); }} onPointerDownOutside={event => event.preventDefault()}>
      <form className="space-y-5" onSubmit={event => {
        event.preventDefault();
        if (processing || missingEntity) return;
        if (!last) { setStep(step + 1); return; }
        onConfirm(entities.flatMap((entity, index) => entity.totals.filter(total => mode !== "edit" || applyRelated[JSON.stringify([index, total.currency])] || invoices[JSON.stringify([index, total.currency])].trim() !== initialInvoices[JSON.stringify([index, total.currency])].trim()).map(total => ({
          billingEntity: entity.billingEntity,
          currency: total.currency,
          ...(mode === "edit" ? { applyToRelated: Boolean(applyRelated[JSON.stringify([index, total.currency])]) } : {}),
          invoiceNumber: (invoices[JSON.stringify([index, total.currency])] ?? "").trim(),
        }))));
      }}>
        <header className="space-y-2">
          <div className="-mt-3 flex min-h-9 flex-wrap items-center gap-x-4 gap-y-1 pr-8">
            <DialogTitle className="text-lg font-semibold">{mode === "edit" ? "Edit invoice numbers" : "Approve costs"}</DialogTitle>
        {entities.length > 1 && <nav aria-label="Billing entity navigation" className="flex h-9 items-center gap-2">
          <Button type="button" variant="ghost" className="size-8 shrink-0 p-0" aria-label="Previous billing entity" disabled={processing || step === 0} onClick={() => setStep(step - 1)}><ArrowLeft aria-hidden="true" className="size-4" /></Button>
          <p aria-live="polite" aria-atomic="true" className="whitespace-nowrap text-xs text-muted-foreground">Billing Entity {step + 1} of {entities.length}</p>
          <Button type="button" variant="ghost" className="size-8 shrink-0 p-0" aria-label="Next billing entity" disabled={processing || last} onClick={() => setStep(step + 1)}><ArrowRight aria-hidden="true" className="size-4" /></Button>
        </nav>}
          </div>
        </header>
        <section aria-label="Current billing entity" className="space-y-3">
          <div aria-live="polite" aria-atomic="true">
            <h2 className="mt-1 wrap-break-word text-lg font-semibold text-primary">{current.billingEntity || "Missing billing entity"}</h2>
          </div>
          <div className="space-y-3">{current.totals.map(total => {
            const key = JSON.stringify([step, total.currency]);
            const ownProjects = current.projects.map(project => ({ ...project, records: project.records.filter(cost => cost.currency === total.currency) })).filter(project => project.records.length > 0);
            const related = mode === "edit" && groups[0] ? relatedInvoiceProjects(groups[0], relatedGroups, total.currency) : [];
            const hasRelated = related.some(project => project.id !== groups[0].id);
            const currencyProjects = applyRelated[key] ? related : ownProjects;
            const amount = currencyProjects.flatMap(project => project.records).reduce((sum, cost) => sum + cost.totalCost, 0);
            return <div key={`${step}-${total.currency}`} className="space-y-2 rounded-md border p-3">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm">
              <label htmlFor={`${id}-${step}-${total.currency}`}>Invoice Number <span className="text-muted-foreground">(Optional)</span><span className="sr-only"> for {total.currency}</span></label>
              <strong className="shrink-0 tabular-nums">Total: {money(amount, total.currency)}</strong>
            </div>
            <Input id={`${id}-${step}-${total.currency}`} maxLength={100} disabled={processing} autoComplete="off" placeholder={mode === "edit" && new Set(currencyProjects.flatMap(project => project.records).map(cost => cost.approval?.invoiceNumber ?? "")).size > 1 ? "Multiple invoice numbers" : undefined} value={invoices[JSON.stringify([step, total.currency])] ?? ""} onChange={event => setInvoices(previous => ({ ...previous, [JSON.stringify([step, total.currency])]: event.target.value }))} />
            {mode === "edit" && hasRelated && <label className="flex items-center gap-2 py-1 text-sm">
              <Checkbox className="shrink-0" disabled={processing} checked={Boolean(applyRelated[key])} onCheckedChange={checked => setApplyRelated(previous => ({ ...previous, [key]: checked === true }))} />
              <span>Apply to all {related.length} related survey events <span className="text-muted-foreground">({total.currency})</span></span>
            </label>}
            <details key={`${key}-${Boolean(applyRelated[key])}`} open={applyRelated[key] || undefined} className="pt-1 text-sm">
              <summary>{currencyProjects.length} selected {monthly ? `billing ${currencyProjects.length === 1 ? "period" : "periods"}` : "survey event(s)"}{!monthly && <> · {currencyProjects.reduce((sum, project) => sum + project.records.length, 0)} cost entries</>}<span className="sr-only"> for {total.currency}</span></summary>
              <ul className="mt-2 max-h-48 space-y-3 overflow-y-auto">{currencyProjects.map(project => <li className="wrap-break-word" key={project.id}>
                {monthly ? <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium">{project.project?.name}</span>
                  <span className="shrink-0 tabular-nums">{money(project.records.reduce((sum, cost) => sum + cost.totalCost, 0), total.currency)}</span>
                </div> : <><p className="font-medium">{project.project?.name || project.projectId || "Unavailable survey event"}</p>
                <ul className="mt-1 space-y-1 text-xs text-muted-foreground">{project.records.map((cost, index) => <li key={cost.id} className="flex flex-wrap justify-between gap-2"><span>Cost entry {index + 1}</span><span className="tabular-nums">{money(cost.totalCost, cost.currency)}</span></li>)}</ul></>}
              </li>)}</ul>
            </details>
          </div>;
          })}</div>
        </section>
        {missingEntity && <p role="alert" className="text-sm text-destructive">Some selected costs have no billing entity. Close this dialog and update their billing details before approving.</p>}
        {error && <p role="alert" className="rounded-md border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">{error}</p>}
        <footer className="flex flex-wrap justify-end gap-2">
          <Button type="submit" variant={last ? "success" : "default"} disabled={processing || missingEntity || (mode === "edit" && !hasUnsavedInvoices)}>{processing ? mode === "edit" ? "Saving…" : "Approving…" : last ? mode === "edit" ? "Save Changes" : "Confirm All Costs" : "Next"}</Button>
        </footer>
      </form>
    </DialogContent>
  </Dialog>
    <AlertDialog open={confirmClose} onOpenChange={setConfirmClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Discard invoice numbers?</AlertDialogTitle>
          <AlertDialogDescription>{mode === "edit" ? "Your changes to invoice numbers will be lost. The saved invoice numbers will remain unchanged." : "The invoice numbers entered for this approval will be lost. No costs have been approved yet."}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep Editing</AlertDialogCancel>
          <AlertDialogAction onClick={onCancel}>Discard and Close</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </>;
}
