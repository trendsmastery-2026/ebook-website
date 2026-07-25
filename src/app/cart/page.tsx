import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookCover } from "@/components/shop/book-cover";
import { RemoveFromCartButton } from "@/components/cart/remove-from-cart-button";
import { CheckoutButton } from "@/components/cart/checkout-button";
import { getCartBookIds } from "@/lib/cart";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { ShoppingBag } from "lucide-react";

export const metadata: Metadata = {
  title: "Your Cart",
};

export default async function CartPage() {
  const bookIds = await getCartBookIds();
  const books = bookIds.length
    ? await prisma.book.findMany({ where: { id: { in: bookIds } } })
    : [];

  const subtotal = books.reduce((sum, b) => sum + b.price, 0);
  const currency = books[0]?.currency ?? "USD";

  if (books.length === 0) {
    return (
      <Container className="flex flex-col items-center py-24 text-center">
        <ShoppingBag className="h-10 w-10 text-slate-300 dark:text-slate-700" />
        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
          Your cart is empty
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Browse the catalog to find your next read.
        </p>
        <ButtonLink href="/shop" className="mt-6">
          Browse Books
        </ButtonLink>
      </Container>
    );
  }

  return (
    <Container className="py-12 sm:py-16">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        Your Cart
      </h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {books.map((book) => (
            <Card key={book.id} className="flex items-center gap-4 p-4">
              <div className="w-16 shrink-0">
                <BookCover
                  title={book.title}
                  author={book.author}
                  palette={book.coverPalette}
                />
              </div>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/shop/${book.slug}`}
                  className="line-clamp-1 font-semibold text-slate-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                >
                  {book.title}
                </Link>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {book.author}
                </p>
              </div>
              <p className="shrink-0 font-semibold text-slate-900 dark:text-white">
                {formatPrice(book.price, book.currency)}
              </p>
              <RemoveFromCartButton bookId={book.id} />
            </Card>
          ))}
        </div>

        <Card className="h-fit p-6">
          <h2 className="font-semibold text-slate-900 dark:text-white">
            Order Summary
          </h2>
          <div className="mt-4 flex justify-between text-sm text-slate-600 dark:text-slate-400">
            <span>
              Subtotal ({books.length} {books.length === 1 ? "item" : "items"})
            </span>
            <span>{formatPrice(subtotal, currency)}</span>
          </div>
          <div className="mt-2 flex justify-between border-t border-slate-200 pt-4 font-semibold text-slate-900 dark:border-slate-800 dark:text-white">
            <span>Total</span>
            <span>{formatPrice(subtotal, currency)}</span>
          </div>
          <div className="mt-6">
            <CheckoutButton />
          </div>
          <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
            Secure checkout powered by Stripe
          </p>
        </Card>
      </div>
    </Container>
  );
}
