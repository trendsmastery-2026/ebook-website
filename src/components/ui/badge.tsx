import { cn } from "@/lib/utils";
import { type ComponentProps } from "react";

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 text-xs font-medium text-gold-soft",
        className
      )}
      {...props}
    />
  );
}
