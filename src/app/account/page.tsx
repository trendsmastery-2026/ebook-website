import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { auth, signOut } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "My Library",
};

export default async function AccountPage() {
  const session = await auth();
  if (!session?.user?.email) redirect("/account/login");

  const orders = await prisma.order.findMany({
    where: {
      status: "PAID",
      OR: [
        { userId: session.user.id },
        { email: session.user.email },
      ],
    },
    include: { items: { include: { book: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <Container className="py-12 sm:py-16">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            My Library
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Signed in as {session.user.email}
          </p>
        </div>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <button
            type="submit"
            className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
          >
            Sign out
          </button>
        </form>
      </div>

      {orders.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 py-20 text-center dark:border-slate-700">
          <BookOpen className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-700" />
          <p className="mt-3 font-medium text-slate-900 dark:text-white">
            No purchases yet
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Books you buy will show up here with permanent download access.
          </p>
          <ButtonLink href="/shop" className="mt-6">
            Browse Books
          </ButtonLink>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {orders.map((order) => (
            <Card key={order.id} className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Order #{order.id.slice(-8).toUpperCase()} ·{" "}
                  {order.createdAt.toLocaleDateString()}
                </p>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {formatPrice(order.amountTotal, order.currency)}
                </p>
              </div>
              <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                {order.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                  >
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
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      )}
    </Container>
  );
}
