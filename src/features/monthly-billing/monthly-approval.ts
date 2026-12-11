import type { ApprovalEntity } from "@/features/costs/components/cost-approval-dialog";
import type { CostInvoice } from "@/types/cost";
import type { CostId } from "@/types/ids";
import type { MonthlyBillingRecord } from "./monthly-billing-scenarios";

export function monthlyApprovalEntities(records: MonthlyBillingRecord[]): ApprovalEntity[] {
  return [...new Set(records.map(record => record.billingEntity))].map(billingEntity => {
    const rows = records.filter(record => record.billingEntity === billingEntity);
    const currencies = [...new Set(rows.map(record => record.currency))];
    const periods = [...new Set(rows.map(record => record.billingPeriod?.from.slice(0, 7) ?? "Unspecified billing period"))];
    return {
      billingEntity,
      totals: currencies.map(currency => ({ currency, amount: Math.round(rows.filter(record => record.currency === currency).reduce((sum, record) => sum + record.total, 0) * 100) / 100 })),
      projects: periods.map(value => ({
        id: `${billingEntity}:${value}`, project: { name: /^\d{4}-\d{2}$/.test(value) ? new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}-01T12:00:00Z`)) : value },
        records: rows.filter(record => (record.billingPeriod?.from.slice(0, 7) ?? "Unspecified billing period") === value).map(record => ({ id: record.id as CostId, currency: record.currency, totalCost: record.total, approval: { invoiceNumber: record.invoiceNumber } })),
      })),
    };
  });
}

export function updateMonthlyInvoices(records: MonthlyBillingRecord[], ids: string[], invoices: CostInvoice[]): MonthlyBillingRecord[] {
  const selected = new Set(ids);
  return records.map(record => {
    if (record.status !== "history" || !selected.has(record.id)) return record;
    const invoice = invoices.find(value => value.billingEntity === record.billingEntity && value.currency === record.currency);
    return invoice ? { ...record, invoiceNumber: invoice.invoiceNumber.trim() } : record;
  });
}
