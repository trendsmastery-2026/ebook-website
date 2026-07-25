import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SearchBar } from "@/components/shop/search-bar";
import { FilterSidebar } from "@/components/shop/filter-sidebar";
import { BookCard } from "@/components/shop/book-card";
import { ButtonLink } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { categoryLabels, type Category } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse the full Inkwell e-book catalog by category, search by title or author.",
};

const PAGE_SIZE = 12;

function isCategory(value: string | undefined): value is Category {
  return !!value && value in categoryLabels;
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim();
  const category = isCategory(params.category) ? params.category : undefined;
  const page = Math.max(1, Number(params.page) || 1);

  const where = {
    isPublished: true,
    ...(category ? { category } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" as const } },
            { author: { contains: q, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [books, total] = await Promise.all([
    prisma.book.findMany({
      where,
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.book.count({ where }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <Container className="py-12 sm:py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Shop
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {total} {total === 1 ? "book" : "books"} available
          </p>
        </div>
        <SearchBar defaultValue={q} category={category} />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr]">
        <FilterSidebar activeCategory={category} q={q} />

        <div>
          {books.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 py-20 text-center dark:border-slate-700">
              <p className="font-medium text-slate-900 dark:text-white">
                No books match your search.
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Try a different keyword or clear the category filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-4">
              {books.map((book) => (
                <BookCard key={book.id} {...book} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                const sp = new URLSearchParams();
                if (q) sp.set("q", q);
                if (category) sp.set("category", category);
                if (p > 1) sp.set("page", String(p));
                const href = sp.toString() ? `/shop?${sp}` : "/shop";
                return (
                  <ButtonLink
                    key={p}
                    href={href}
                    variant={p === page ? "primary" : "secondary"}
                    size="sm"
                  >
                    {p}
                  </ButtonLink>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
