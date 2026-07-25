import { BookCover } from "@/components/shop/book-cover";
import { categoryLabels, type Category } from "@/lib/sample-data";
import { formatPrice } from "@/lib/utils";

export function BookCard({
  title,
  author,
  price,
  currency,
  category,
  coverPalette,
  isFeatured,
}: {
  title: string;
  author: string;
  price: number;
  currency: string;
  category: Category;
  coverPalette: number;
  isFeatured?: boolean;
}) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-sm border border-gold/15 bg-lacquer-soft p-4 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30">
      {isFeatured && (
        <span className="seal-tag absolute right-3 top-3 z-10 -rotate-6 border border-paper/40 bg-vermilion px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-paper">
          Bestseller
        </span>
      )}
      <BookCover title={title} author={author} palette={coverPalette} />
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-gold">
          {categoryLabels[category]}
        </p>
        <h3 className="mt-1.5 line-clamp-2 font-display text-base font-semibold text-paper">
          {title}
        </h3>
        <p className="text-sm text-paper-dim">{author}</p>
        <div className="mt-auto flex items-center justify-between border-t border-gold/10 pt-3">
          <span className="font-mono text-sm font-semibold text-paper">
            {formatPrice(price, currency)}
          </span>
        </div>
      </div>
    </div>
  );
}
