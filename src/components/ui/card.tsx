import { cn } from "@/lib/utils";
import { type ComponentProps } from "react";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-sm border border-gold/15 bg-paper text-ink shadow-lg shadow-black/20",
        className
      )}
      {...props}
    />
  );
}
