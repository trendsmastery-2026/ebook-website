import { cn } from "@/lib/utils";

const palettes = [
  "from-indigo-500 to-violet-600",
  "from-amber-500 to-orange-600",
  "from-emerald-500 to-teal-600",
  "from-rose-500 to-pink-600",
  "from-sky-500 to-blue-600",
  "from-fuchsia-500 to-purple-600",
  "from-lime-500 to-emerald-600",
  "from-orange-500 to-red-600",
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
  const gradient = palettes[palette % palettes.length];

  return (
    <div
      className={cn(
        "flex aspect-[2/3] w-full flex-col justify-between rounded-lg bg-gradient-to-br p-4 shadow-inner",
        gradient,
        className
      )}
    >
      <p className="text-[10px] font-semibold uppercase tracking-widest text-white/70">
        Inkwell
      </p>
      <div>
        <p className="text-balance text-lg font-bold leading-tight text-white">
          {title}
        </p>
        <p className="mt-2 text-xs font-medium text-white/80">{author}</p>
      </div>
    </div>
  );
}
