import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Message Sent",
  description: "Thanks for reaching out — we'll reply within the hour.",
};

export default function ContactThankYouPage() {
  return (
    <Container className="py-16 sm:py-24">
      <Card className="mx-auto flex max-w-md flex-col items-center gap-4 p-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950">
          <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Message sent
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Thanks for reaching out. A real person will reply within the hour.
        </p>
        <ButtonLink href="/">Back to Home</ButtonLink>
      </Card>
    </Container>
  );
}
