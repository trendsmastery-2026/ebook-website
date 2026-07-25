import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Orders",
  robots: { index: false, follow: false },
};

export default async function AdminOrdersPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { items: { include: { book: true } } },
  });

  return (
    <Container className="py-12 sm:py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Orders
        </h1>
        <nav className="text-sm">
          <a href="/admin/enquiries" className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
            View Enquiries →
          </a>
        </nav>
      </div>

      {orders.length === 0 ? (
        <p className="mt-8 text-slate-600 dark:text-slate-400">
          No orders yet.
        </p>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-2 pr-4 font-medium">Order</th>
                <th className="py-2 pr-4 font-medium">Customer</th>
                <th className="py-2 pr-4 font-medium">Items</th>
                <th className="py-2 pr-4 font-medium">Total</th>
                <th className="py-2 pr-4 font-medium">Status</th>
                <th className="py-2 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-900">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="py-3 pr-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {order.id.slice(-8).toUpperCase()}
                  </td>
                  <td className="py-3 pr-4 text-slate-700 dark:text-slate-300">
                    {order.email}
                  </td>
                  <td className="py-3 pr-4 text-slate-700 dark:text-slate-300">
                    {order.items.map((i) => i.book.title).join(", ")}
                  </td>
                  <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">
                    {formatPrice(order.amountTotal, order.currency)}
                  </td>
                  <td className="py-3 pr-4">
                    <Badge>{order.status}</Badge>
                  </td>
                  <td className="py-3 text-slate-500 dark:text-slate-400">
                    {order.createdAt.toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Container>
  );
}
