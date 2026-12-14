"use client";

import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Toaster } from "@/components/ui/sonner";
import { Suspense, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Wrench, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectGroup, SelectLabel, SelectItem, SelectTrigger, SelectValue, SelectSeparator } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

import { PrototypeStateProvider, usePrototypeState } from "@/components/prototype-state";
import { confirmContactNavigation } from "@/features/contacts/use-unsaved-changes";
import { scenarioTab, subsampleScenarios, reportScenarios } from "@/features/subsamples/scenarios";
import { monthlyBillingScenarios } from "@/features/monthly-billing/monthly-billing-scenarios";
import { costScenarios } from "@/features/costs/cost-scenarios";
import { withBasePath } from "@/lib/app-path";

export function PrototypeEnvironment({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const scopeKey = pathname.match(/^(\/projects\/[^/]+\/subsamples\/[^/]+)/)?.[1] ?? pathname;
  return <PrototypeStateProvider key={scopeKey}>{children}<Suspense fallback={null}><PrototypeTools /></Suspense><Toaster /></PrototypeStateProvider>;
}

export function FloatingPrototypeTools({
  title,
  children,
  defaultOpen = false,
  badgeCount,
  availabilityKey,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  badgeCount?: number;
  availabilityKey?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const initialAutoOpen = useRef(defaultOpen);
  const titleId = useId();
  const countId = useId();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          aria-label="Prototype Tools"
          aria-describedby={badgeCount ? countId : undefined}
          className="fixed bottom-3 right-3 z-40 inline-flex min-h-9 items-center gap-1.5 rounded-md bg-background/90 px-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          type="button"
        >
          <span
            aria-hidden="true"
            className={badgeCount ? "inline-flex size-7 items-center justify-center rounded-full bg-sky-200 text-sky-800" : "inline-flex size-7 items-center justify-center"}
            key={availabilityKey}
          >
            <Wrench className="size-4" />
          </span>
          <span>Prototype Tools</span>
          <span className="sr-only" id={countId} role="status" aria-live="polite" aria-atomic="true">
            {badgeCount ? "Prototype actions available" : ""}
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        aria-labelledby={titleId}
        className="max-h-[calc(100dvh-5rem)] w-80 max-w-[calc(100vw-2rem)] overflow-y-auto bg-card text-card-foreground"
        collisionPadding={16}
        onOpenAutoFocus={(event) => {
          // Automatic confirmation guidance must not steal focus from the page.
          if (initialAutoOpen.current) {
            event.preventDefault();
            initialAutoOpen.current = false;
          }
        }}
        side="top"
        sideOffset={12}
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <h2 className="text-sm font-semibold" id={titleId}>
            {title}
          </h2>
          <Button
            aria-label="Close prototype tools"
            className="-mr-2 -mt-2 size-8 shrink-0 px-0 text-muted-foreground"
            onClick={() => setOpen(false)}
            size="sm"
            type="button"
            variant="ghost"
          >
            <X aria-hidden="true" className="size-4" />
          </Button>
        </div>
        <div className="space-y-3 text-sm text-muted-foreground">
          {children}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function PrototypeTools() {
  const router = useRouter();
  const [restoringCosts, setRestoringCosts] = useState(false);
  useEffect(() => () => { toast.dismiss("report-duplicate-preview"); }, []);
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const { scenario, setScenario, empty, setEmpty, activityEmpty, setActivityEmpty, restoreMonthlyBilling } = usePrototypeState();
  const confirmation = pathname === "/forgot-password/confirmation";
  const credentials = pathname === "/login";
  const resetWorkflow = confirmation || pathname === "/reset-password";
  const passwordUpdated = pathname === "/reset-password/success";
  const reports = pathname === "/reports" || pathname.startsWith("/reports/");
  const actions = resetWorkflow
    ? [{ href: withBasePath("/email-preview/reset-password/"), label: "Open Reset Password Email" }]
    : passwordUpdated
      ? [{ href: withBasePath("/email-preview/password-changed/"), label: "Open Password Changed Email" }]
      : reports
        ? [{ href: withBasePath("/mock-reports/RPT-2026-1045.csv"), label: "Open Sample Report" }]
        : [];
  const emptyModule = pathname === "/costs" ? "Costs" : null;
  const projects = pathname === "/projects";
  const tab = scenarioTab(pathname);
  const section = useSearchParams().get("section") ?? "entry-links";
  const customLabel = section === "server-to-server" ? "Show Custom S2S" : section === "security" ? "Show Custom Security" : section === "redirects" ? "Show Custom Redirects" : "Show Custom Entry Link";
  const scenarios = tab === "links" && section === "entry-links" ? subsampleScenarios.links : tab === "links" ? [
    ["defaults", "Supplier defaults", "Displays inherited read-only values without changing the current settings."],
    ["custom", customLabel, "Previews editable Subsample overrides without saving them."],
    ["link-tokens", "URL placeholders", "Shows example URL templates; no links or notifications are sent."],
    ["link-invalid", "Invalid URL", "Shows field-level URL validation feedback without changing saved data."],
  ] : tab ? subsampleScenarios[tab] : pathname === "/reports" ? reportScenarios : pathname === "/costs" ? costScenarios : pathname === "/monthly-billing" ? monthlyBillingScenarios : [];
  const selectedScenario = scenarios.find(([id]) => id === scenario);
  const scenarioGroup = (id: string) => {
    if (id === "empty" || id === "security-empty" || id === "reports-empty") return "Empty states";
    if (tab !== "field-progress") return "Scenarios";
    if (id.startsWith("metrics-")) return "Metrics";
    if (id === "no-quota" || id.startsWith("quotas-")) return "Quotas";
    return "Progress";
  };
  const scenarioGroups = [...new Set(scenarios.map(([id]) => scenarioGroup(id)))];
  const badgeCount = scenarios.length + (projects ? 2 : 0) + actions.length + (credentials ? 1 : 0) + (emptyModule ? 2 : 0);
  const availabilityKey = credentials ? "credentials" : actions.map(({ href }) => href).join(",") + (emptyModule ? `:${emptyModule}:${empty}` : "") + (projects ? `:activity:${activityEmpty.Reports}:${activityEmpty.Costs}` : "");
  if (!badgeCount) return null;

  return (
    <FloatingPrototypeTools
      availabilityKey={availabilityKey}
      badgeCount={badgeCount}
      defaultOpen={confirmation}
      key={pathname}
      title="Prototype Tools"
    >
      {scenarios.length > 0 && <section className="space-y-3"><h3 className="font-medium capitalize text-foreground">{tab === "links" && section === "security" ? "Security" : tab ? tab.replaceAll("-", " ") : pathname === "/costs" ? "Costs" : pathname === "/monthly-billing" ? "Monthly Billing" : "Reports"}</h3>
        <Select value={selectedScenario ? scenario : "current-data"} onValueChange={value => {
          if ((tab !== "contacts" && tab !== "links") || confirmContactNavigation()) {
            setScenario(value === "current-data" ? "" : value);
            toast.dismiss("report-duplicate-preview");
            if (value === "reports-duplicate") toast.info("Report already requested", { id: "report-duplicate-preview", description: "An identical report is already queued or running.", position: "top-center", duration: 12000, action: { label: "View report", onClick: () => router.push("/reports#report-RPT-PREVIEW-1") } });
          }
        }}>
          <SelectTrigger id="prototype-scenario" aria-label="Preview scenario" aria-describedby={pathname === "/monthly-billing" ? undefined : "prototype-scenario-description"}><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="current-data">Current data</SelectItem>
            <SelectSeparator />
            {scenarioGroups.map((group, index) => <SelectGroup key={group}>
              {index > 0 && <SelectSeparator />}
              <SelectLabel>{group}</SelectLabel>
              {scenarios.filter(([id]) => scenarioGroup(id) === group).map(([id, label]) => <SelectItem key={id} value={id}>{label}</SelectItem>)}
            </SelectGroup>)}
          </SelectContent>
        </Select>
        {pathname !== "/monthly-billing" && <p id="prototype-scenario-description" className="text-xs leading-5">{selectedScenario?.[2] ?? "Displays current data without a scenario preview."}</p>}
      </section>}
      {pathname === "/monthly-billing" && <Button className="w-full justify-start" onClick={() => {
        restoreMonthlyBilling();
        toast.success("Demo monthly billing records restored");
      }} size="sm" type="button" variant="outline">Restore Monthly Billing Records</Button>}
      {credentials ? (
        <section className="space-y-2">
          <h3 className="font-medium text-foreground">Valid Credentials</h3>
          <div className="space-y-3">
            <div><h4 className="mb-1 text-xs font-medium text-muted-foreground">Administrators</h4><ul className="space-y-1"><li>admin@supplier.com</li><li>admin2@supplier.com</li><li>admin3@supplier.com</li></ul></div>
            <div><h4 className="mb-1 text-xs font-medium text-muted-foreground">Users</h4><ul className="space-y-1"><li>user@supplier.com</li><li>user2@supplier.com</li><li>user3@supplier.com</li></ul></div>
          </div>
          <p className="text-xs text-muted-foreground">Any non-empty password works until a demo password reset is completed.</p>
        </section>
      ) : null}
      {actions.length ? (
        <div className="space-y-2">
          {actions.map(({ href, label }) => (
            <Button asChild className="w-full justify-start" key={href} size="sm" variant="outline">
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>
          ))}
        </div>
      ) : null}
      {projects ? (["Reports", "Costs"] as const).map(module => (
        <section className="space-y-2" key={module}>
          <h3 className="font-medium text-foreground">{module}</h3>
          <Button className="w-full justify-start" onClick={() => setActivityEmpty(module, !activityEmpty[module])} size="sm" type="button" variant="outline">
            {activityEmpty[module] ? `Restore ${module}` : `Show Empty ${module} State`}
          </Button>
        </section>
      )) : null}
      {emptyModule ? (
        <div className="space-y-2">
          <Button className="w-full justify-start" onClick={() => setEmpty(!empty)} size="sm" type="button" variant="outline">
            {empty ? `Restore ${emptyModule}` : `Show Empty ${emptyModule} State`}
          </Button>
          <Button className="w-full justify-start" disabled={restoringCosts} onClick={async () => {
            setRestoringCosts(true);
            try {
              const response = await fetch(withBasePath("/api/prototype/costs/restore/"), { method: "POST" });
              const payload = await response.json() as { count?: number; message?: string };
              if (!response.ok) throw new Error(payload.message ?? "Unable to restore demo costs.");
              setEmpty(false);
              router.refresh();
              toast.success("Available demo costs restored");
            } catch (error) {
              toast.error(error instanceof Error ? error.message : "Unable to restore demo costs.");
            } finally { setRestoringCosts(false); }
          }} size="sm" type="button" variant="outline">
            {restoringCosts ? "Restoring Costs…" : "Restore Available Costs"}
          </Button>
        </div>
      ) : null}
    </FloatingPrototypeTools>
  );
}
