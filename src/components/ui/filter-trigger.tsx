import { Button, type ButtonProps } from "./button";
import { formControlStyles } from "./form-control";
import { cn } from "@/lib/utils";

export function FilterTrigger({ className, ...props }: ButtonProps) {
  return <Button type="button" variant="outline" {...props} className={cn(formControlStyles, "w-full min-w-0 justify-between gap-2 text-left font-normal", className)} />;
}
