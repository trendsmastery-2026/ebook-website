import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { CheckCircle2, Clock } from "lucide-react";
import { ClearCartOnMount } from "@/components/cart/clear-cart-on-mount";

export const metadata: Metadata = {
  title: "Order Confirmed",
};

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  const order = session_id
    ? await prisma.order.findUnique({
        where: { stripeSessionId: session_id },
        include: { items: { include: { book: true } } },
      })
    : null;

  if (!order) {
    return (
      <Container className="flex flex-col items-center py-24 text-center">
        <Clock className="h-10 w-10 text-amber-500" />
        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
          Finishing up your order…
        </h1>
        <p className="mt-2 max-w-md text-slate-600 dark:text-slate-400">
          Payment was received and your order is being processed. This
          usually takes a few seconds — refresh this page, or check your
          email for the confirmation and download links.
        </p>
        <ButtonLink href="/shop" variant="secondary" className="mt-6">
          Continue Browsing
        </ButtonLink>
      </Container>
    );
  }

  return (
    <Container className="py-16 sm:py-20">
      <ClearCartOnMount />
      <div className="mx-auto max-w-lg text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <h1 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">
          Order confirmed
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          A receipt and your download links were sent to{" "}
          <strong>{order.email}</strong>.
        </p>
      </div>

      <Card className="mx-auto mt-10 max-w-lg divide-y divide-slate-200 p-6 dark:divide-slate-800">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">
                {item.book.title}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {item.book.author}
              </p>
            </div>
            <Link
              href={`/account/downloads/${item.id}?token=${item.downloadToken}`}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              Download
            </Link>
          </div>
        ))}
        <div className="flex justify-between pt-4 font-semibold text-slate-900 dark:text-white">
          <span>Total paid</span>
          <span>{formatPrice(order.amountTotal, order.currency)}</span>
        </div>
      </Card>

      <div className="mt-8 text-center">
        <ButtonLink href="/shop">Continue Browsing</ButtonLink>
      </div>
    </Container>
  );
}
