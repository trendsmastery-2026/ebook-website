import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { BookCover } from "@/components/shop/book-cover";
import { BookCard } from "@/components/shop/book-card";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { prisma } from "@/lib/prisma";
import { categoryLabels } from "@/lib/sample-data";
import { formatPrice } from "@/lib/utils";
import { ShieldCheck, Download, RefreshCw } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = await prisma.book.findUnique({ where: { slug } });
  if (!book) return {};

  return {
    title: book.title,
    description: book.description,
  };
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = await prisma.book.findUnique({ where: { slug } });

  if (!book || !book.isPublished) notFound();

  const related = await prisma.book.findMany({
    where: {
      category: book.category,
      isPublished: true,
      id: { not: book.id },
    },
    take: 4,
  });

  return (
    <Container className="py-12 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
        <div className="mx-auto w-full max-w-xs lg:mx-0">
          <BookCover
            title={book.title}
            author={book.author}
            palette={book.coverPalette}
            className="shadow-xl ring-1 ring-black/5"
          />
        </div>

        <div>
          <Badge>{categoryLabels[book.category]}</Badge>
          <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            {book.title}
          </h1>
          <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
            by {book.author}
          </p>

          <p className="mt-6 max-w-2xl leading-relaxed text-slate-700 dark:text-slate-300">
            {book.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              {formatPrice(book.price, book.currency)}
            </p>
            <AddToCartButton bookId={book.id} />
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-1 gap-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-800 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <Download className="h-4 w-4 text-indigo-600" /> Instant delivery
            </div>
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 text-indigo-600" /> Secure checkout
            </div>
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <RefreshCw className="h-4 w-4 text-indigo-600" /> 14-day guarantee
            </div>
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            More in {categoryLabels[book.category]}
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((b) => (
              <BookCard key={b.id} {...b} />
            ))}
          </div>
        </div>
      )}
    </Container>
  );
}
