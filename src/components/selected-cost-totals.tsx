import type { ReactNode } from "react";

type SelectedTotal = { currency: string; amount: number };

export function SelectedCostTotals({ totals, children }: { totals: SelectedTotal[]; children: ReactNode }) {
  if (!totals.length) return null;
  return (
    <section aria-label="Selected totals" className="flex flex-wrap items-center gap-x-6 gap-y-4 rounded-md bg-muted/50 px-4 py-3">
      <dl aria-live="polite" className="flex min-w-0 basis-full flex-wrap gap-x-6 gap-y-3 sm:flex-1 sm:basis-auto">
        {totals.map(total => <div key={total.currency} className="min-w-24">
          <dt className="text-xs text-muted-foreground">{total.currency}</dt>
          <dd className="mt-0.5 text-lg font-semibold tabular-nums">{new Intl.NumberFormat("en", { style: "currency", currency: total.currency, currencyDisplay: "narrowSymbol" }).format(total.amount)}</dd>
        </div>)}
      </dl>
      <div className="ml-auto w-full shrink-0 [&>button]:w-full sm:w-auto">{children}</div>
    </section>
  );
}
