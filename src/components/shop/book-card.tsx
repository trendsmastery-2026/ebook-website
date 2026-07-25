import Link from "next/link";
import { BookCover } from "@/components/shop/book-cover";
import { Badge } from "@/components/ui/badge";
import { categoryLabels, type Category } from "@/lib/sample-data";
import { formatPrice } from "@/lib/utils";

export function BookCard({
  slug,
  title,
  author,
  price,
  currency,
  category,
  coverPalette,
}: {
  slug: string;
  title: string;
  author: string;
  price: number;
  currency: string;
  category: Category;
  coverPalette: number;
}) {
  return (
    <Link
      href={`/shop/${slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
    >
      <BookCover title={title} author={author} palette={coverPalette} />
      <div className="mt-4 flex flex-1 flex-col">
        <Badge className="w-fit">{categoryLabels[category]}</Badge>
        <h3 className="mt-2 line-clamp-2 font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
          {title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">{author}</p>
        <p className="mt-auto pt-3 font-bold text-slate-900 dark:text-white">
          {formatPrice(price, currency)}
        </p>
      </div>
    </Link>
  );
}
