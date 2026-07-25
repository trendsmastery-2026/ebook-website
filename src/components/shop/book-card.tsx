import { BookCover } from "@/components/shop/book-cover";
import { Badge } from "@/components/ui/badge";
import { categoryLabels, type Category } from "@/lib/sample-data";
import { formatPrice } from "@/lib/utils";

export function BookCard({
  title,
  author,
  price,
  currency,
  category,
  coverPalette,
}: {
  title: string;
  author: string;
  price: number;
  currency: string;
  category: Category;
  coverPalette: number;
}) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <BookCover title={title} author={author} palette={coverPalette} />
      <div className="mt-4 flex flex-1 flex-col">
        <Badge className="w-fit">{categoryLabels[category]}</Badge>
        <h3 className="mt-2 line-clamp-2 font-semibold text-slate-900 dark:text-white">
          {title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">{author}</p>
        <p className="mt-auto pt-3 font-bold text-slate-900 dark:text-white">
          {formatPrice(price, currency)}
        </p>
      </div>
    </div>
  );
}
