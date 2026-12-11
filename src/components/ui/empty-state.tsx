import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function EmptyState({ title, description, children, compact = false, className }: { title: string; description?: string; children?: ReactNode; compact?: boolean; className?: string }) {
  return <div className={cn("rounded-md border bg-card px-5 text-center", compact ? "py-6" : "py-10", className)}>
    <p className="text-lg font-medium text-foreground">{title}</p>
    {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
    {children && <div className="mt-4 flex flex-wrap justify-center gap-2">{children}</div>}
  </div>;
}
