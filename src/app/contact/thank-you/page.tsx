import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { ThankYouVoice } from "@/components/contact/thank-you-voice";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Message Sent — Here's Your Code",
  description: "Thanks for reaching out — here's your 15% welcome code, and we'll reply within the hour.",
  alternates: { canonical: "/contact/thank-you" },
  robots: { index: false, follow: true },
};

export default function ContactThankYouPage() {
  return (
    <div className="ink-wash flex min-h-[70vh] items-center bg-lacquer py-16 sm:py-24">
      <Container>
        <ThankYouVoice />
        <Card className="mx-auto flex max-w-md flex-col items-center gap-4 p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-vermilion/10">
            <CheckCircle2 className="h-6 w-6 text-vermilion" />
          </div>
          <h1 className="font-display text-2xl font-semibold text-ink">
            Message sent
          </h1>
          <p className="text-ink/60">
            Thanks for reaching out. A real person will reply within the
            hour — keep an eye on your inbox.
          </p>

          <div className="seal-tag w-full border border-gold/40 bg-gold/10 px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink/50">
              Your welcome code
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-ink">
              JIANGHU15
            </p>
            <p className="mt-1 text-xs text-ink/50">15% off your first order</p>
          </div>

          <ButtonLink href="/" className="mt-2">
            Back to Home
          </ButtonLink>
        </Card>
      </Container>
    </div>
  );
}
