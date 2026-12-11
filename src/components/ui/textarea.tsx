import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { formControlStyles } from "./form-control";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea {...props} className={cn(formControlStyles, "h-auto min-h-24 w-full resize-y read-only:bg-muted/40", className)} />;
}
