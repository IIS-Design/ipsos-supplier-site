"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function MonthlyBillingWorkspace() {
  return (
    <Tabs defaultValue="pending" className="gap-5">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Monthly Billing</h1>
        <TabsList aria-label="Monthly billing views">
          <TabsTrigger value="pending">Pending Approval</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
      </header>
      <p className="text-sm text-muted-foreground">
        Review monthly billing totals by billing entity and currency.
      </p>
      <TabsContent value="pending">
        <div className="rounded-md border bg-card px-5 py-10 text-center">
          <p className="text-lg font-medium">No monthly billing records available</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Published monthly billing records will appear here for approval.
          </p>
        </div>
      </TabsContent>
      <TabsContent value="history">
        <div className="rounded-md border bg-card px-5 py-10 text-center">
          <p className="text-lg font-medium">No monthly billing history available</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Processed monthly billing records will appear here.
          </p>
        </div>
      </TabsContent>
    </Tabs>
  );
}
