import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Button, ButtonLink } from "@/components/ui/button";
import { Clock, Mail, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Have a question before you buy? Get in touch and we'll reply within the hour.",
};

const CONTACT_EMAIL = "trends.mastery@gmail.com";
const SITE_URL = "https://trendsmastery-2026.github.io/ebook-website";

const points = [
  { icon: Clock, text: "Replies within 1 business hour" },
  { icon: Mail, text: "Order and download support" },
  { icon: MessageCircle, text: "Pre-purchase questions welcome" },
];

const fieldClasses =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";

export default function ContactPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Get in touch
          </h1>
          <p className="mt-2 max-w-lg text-slate-600 dark:text-slate-400">
            Questions about a title, a purchase, or a download link? Send an
            enquiry below and a real person will get back to you.
          </p>

          <Card className="mt-8 p-6 sm:p-8">
            <form
              action={`https://formsubmit.co/${CONTACT_EMAIL}`}
              method="POST"
              className="space-y-4"
            >
              <input type="hidden" name="_subject" value="New enquiry from Inkwell website" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value={`${SITE_URL}/contact/thank-you/`} />
              <input
                type="text"
                name="_honey"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Name
                  </label>
                  <input id="name" name="name" type="text" required className={fieldClasses} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required className={fieldClasses} />
                </div>
              </div>

              <div>
                <label htmlFor="order" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Order number <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input id="order" name="order_number" type="text" className={fieldClasses} />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Message
                </label>
                <textarea id="message" name="message" rows={4} required className={fieldClasses} />
              </div>

              <Button type="submit">Send Enquiry</Button>
            </form>
          </Card>

          <Card className="mt-6 flex flex-col items-start gap-4 p-6 sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950">
              <Mail className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                {CONTACT_EMAIL}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Prefer your own email client? Reach us directly here.
              </p>
            </div>
            <ButtonLink href={`mailto:${CONTACT_EMAIL}`} variant="secondary">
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
