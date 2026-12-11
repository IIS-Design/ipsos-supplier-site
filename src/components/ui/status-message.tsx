import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function StatusMessage({ children, variant = "success", className }: { children: ReactNode; variant?: "success" | "error"; className?: string }) {
  return <p role={variant === "error" ? "alert" : "status"} className={cn("rounded-md border p-3 text-sm", variant === "error" ? "border-rose-200 bg-rose-50 text-rose-800" : "border-emerald-200 bg-emerald-50 text-emerald-900", className)}>{children}</p>;
}
