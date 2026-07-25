import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { MailCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Check Your Email",
};

export default function VerifyRequestPage() {
  return (
    <Container className="flex min-h-[70vh] items-center justify-center py-16">
      <Card className="w-full max-w-sm p-8 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-950">
          <MailCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h1 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
          Check your email
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          We sent a sign-in link to your inbox. Click it to access your
          library — it expires shortly for your security.
        </p>
      </Card>
    </Container>
  );
}
