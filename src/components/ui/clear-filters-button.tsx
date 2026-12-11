import { X } from "lucide-react";
import { Button, type ButtonProps } from "./button";
import { cn } from "@/lib/utils";

export function ClearFiltersButton({ className, ...props }: ButtonProps) {
  return <Button type="button" variant="ghost" size="sm" {...props} className={cn("text-muted-foreground", className)}><X aria-hidden="true" className="size-3.5" />Clear Filters</Button>;
}
