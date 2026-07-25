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
              i < rating ? "fill-gold text-gold" : "text-ink/15"
            )}
          />
        ))}
      </div>
      <p className="mt-4 flex-1 text-ink/80">&ldquo;{quote}&rdquo;</p>
      <div className="mt-6 flex items-center gap-3">
        <div
          aria-hidden
          className="flex h-10 w-10 items-center justify-center rounded-full bg-vermilion/10 font-display font-semibold text-vermilion"
        >
          {name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">{name}</p>
          <p className="text-xs text-ink/50">{title}</p>
        </div>
      </div>
    </Card>
  );
}
