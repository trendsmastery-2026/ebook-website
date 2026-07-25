import Link from "next/link";
import { cn } from "@/lib/utils";
import { categoryLabels, type Category } from "@/lib/sample-data";

function buildHref(q: string | undefined, category?: Category) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category) params.set("category", category);
  const qs = params.toString();
  return qs ? `/shop?${qs}` : "/shop";
}

export function FilterSidebar({
  activeCategory,
  q,
}: {
  activeCategory?: Category;
  q?: string;
}) {
  const categories = Object.keys(categoryLabels) as Category[];

  return (
    <nav className="space-y-1" aria-label="Filter by category">
      <Link
        href={buildHref(q)}
        className={cn(
          "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
          !activeCategory
            ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
            : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        )}
      >
        All Categories
      </Link>
      {categories.map((category) => (
        <Link
          key={category}
          href={buildHref(q, category)}
          className={cn(
            "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
            activeCategory === category
              ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
              : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          )}
        >
          {categoryLabels[category]}
        </Link>
      ))}
    </nav>
  );
}
