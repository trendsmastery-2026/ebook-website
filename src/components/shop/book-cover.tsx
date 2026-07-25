import { cn } from "@/lib/utils";

// Spine-stripe colors — lacquer-bound volumes on a scholar's shelf.
const spines = [
  "#a82f1c", // deep vermilion
  "#c9a227", // seal gold
  "#3f6259", // jade cloth
  "#6b3f3f", // oxblood
  "#8a6a2f", // bronze
  "#2f4a47", // deep teal
  "#b5542e", // burnt orange
  "#5c4a2f", // umber
];

export function BookCover({
  title,
  author,
  palette = 0,
  className,
}: {
  title: string;
  author: string;
  palette?: number;
  className?: string;
}) {
  const spine = spines[palette % spines.length];

  return (
    <div
      className={cn(
        "relative flex aspect-[2/3] w-full flex-col justify-between overflow-hidden rounded-sm bg-paper pl-5 pr-4 py-4 shadow-[inset_0_0_0_1px_rgba(23,19,15,0.08)]",
        className
      )}
    >
      <span
        className="absolute inset-y-0 left-0 w-2.5"
        style={{ backgroundColor: spine }}
        aria-hidden="true"
      />
      <p className="text-[10px] font-semibold uppercase tracking-widest text-ink/50">
        Vermilion Press
      </p>
      <div>
        <p className="text-balance font-display text-lg leading-tight font-semibold text-ink">
          {title}
        </p>
        <p
          className="mt-2 text-[11px] font-medium tracking-wide uppercase"
          style={{ color: spine }}
        >
          {author}
        </p>
      </div>
    </div>
  );
}
