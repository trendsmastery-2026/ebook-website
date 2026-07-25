import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { Clock, Mail, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact — Claim Your 15% Welcome Code",
  description:
    "Send an enquiry about any title and get 15% off your first order. Real person replies within the hour, every enquiry sent over an encrypted form.",
  alternates: { canonical: "/contact" },
};

const CONTACT_EMAIL = "trends.mastery@gmail.com";

const points = [
  { icon: Clock, text: "Replies within 1 business hour" },
  { icon: Mail, text: "Order and download support" },
  { icon: MessageCircle, text: "Pre-purchase questions welcome" },
];

export default function ContactPage() {
  return (
    <div className="ink-wash bg-lacquer py-12 sm:py-16">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-vermilion">
              Claim your code
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-paper sm:text-4xl">
              Send an enquiry, get 15% off
            </h1>
            <p className="mt-3 max-w-lg text-paper-dim">
              Questions about a title, a purchase, or a download link? Send
              an enquiry below and a real person will reply within the hour
              — with a welcome code for 15% off your first order.
            </p>

            <Card className="mt-8 p-6 sm:p-8">
              <EnquiryForm />
            </Card>

            <Card className="mt-6 flex flex-col items-start gap-4 p-6 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-vermilion/10">
                <Mail className="h-5 w-5 text-vermilion" />
              </div>
              <div>
                <p className="font-semibold text-ink">{CONTACT_EMAIL}</p>
                <p className="mt-1 text-sm text-ink/60">
                  Prefer your own email client? Reach us directly here.
                </p>
              </div>
              <ButtonLink href={`mailto:${CONTACT_EMAIL}`} variant="accent">
                Email Us
              </ButtonLink>
            </Card>
          </div>

          <div className="space-y-4">
            {points.map(({ icon: Icon, text }) => (
              <Card key={text} className="flex items-center gap-3 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-vermilion/10">
                  <Icon className="h-4 w-4 text-vermilion" />
                </div>
                <p className="text-sm font-medium text-ink/80">{text}</p>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
