import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function TestimonialCard({
  name,
  title,
  quote,
  rating,
  className,
}: {
  name: string;
  title: string;
  quote: string;
  rating: number;
  className?: string;
}) {
  return (
    <Card className={cn("flex h-full flex-col p-6", className)}>
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-4 w-4",
              i < rating
                ? "fill-amber-400 text-amber-400"
                : "text-slate-200 dark:text-slate-700"
            )}
          />
        ))}
      </div>
      <p className="mt-4 flex-1 text-slate-700 dark:text-slate-300">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3">
        <div
          aria-hidden
          className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
        >
          {name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {name}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{title}</p>
        </div>
      </div>
    </Card>
  );
}
