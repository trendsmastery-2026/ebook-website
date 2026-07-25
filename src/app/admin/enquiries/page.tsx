import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Enquiries",
  robots: { index: false, follow: false },
};

export default async function AdminEnquiriesPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  const enquiries = await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return (
    <Container className="py-12 sm:py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Enquiries
        </h1>
        <nav className="text-sm">
          <a href="/admin/orders" className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
            View Orders →
          </a>
        </nav>
      </div>

      {enquiries.length === 0 ? (
        <p className="mt-8 text-slate-600 dark:text-slate-400">
          No enquiries yet.
        </p>
      ) : (
        <div className="mt-8 space-y-4">
          {enquiries.map((enquiry) => (
            <Card key={enquiry.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-slate-900 dark:text-white">
                  {enquiry.subject}
                </p>
                <div className="flex items-center gap-2">
                  <Badge>{enquiry.status}</Badge>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {enquiry.createdAt.toLocaleString()}
                  </span>
                </div>
              </div>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {enquiry.name} &lt;{enquiry.email}&gt;
              </p>
              <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-300">
                {enquiry.message}
              </p>
            </Card>
          ))}
        </div>
      )}
    </Container>
  );
}
