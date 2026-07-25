import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { Clock, Mail, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Have a question before you buy? Get in touch and we'll reply within the hour.",
};

const CONTACT_EMAIL = "trends.mastery@gmail.com";

const points = [
  { icon: Clock, text: "Replies within 1 business hour" },
  { icon: Mail, text: "Order and download support" },
  { icon: MessageCircle, text: "Pre-purchase questions welcome" },
];

export default function ContactPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Get in touch
          </h1>
          <p className="mt-2 max-w-lg text-slate-600 dark:text-slate-400">
            Questions about a title, a purchase, or a download link? Email us
            and a real person will get back to you.
          </p>

          <Card className="mt-8 flex flex-col items-start gap-4 p-6 sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950">
              <Mail className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                {CONTACT_EMAIL}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                The fastest way to reach us — include your order number if
                your enquiry is about a purchase.
              </p>
            </div>
            <ButtonLink href={`mailto:${CONTACT_EMAIL}`}>
              Email Us
            </ButtonLink>
          </Card>
        </div>

        <div className="space-y-4">
          {points.map(({ icon: Icon, text }) => (
            <Card key={text} className="flex items-center gap-3 p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950">
                <Icon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {text}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
}
