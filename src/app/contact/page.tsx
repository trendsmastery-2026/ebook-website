import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Button, ButtonLink } from "@/components/ui/button";
import { Clock, Mail, MessageCircle, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact — Claim Your 15% Welcome Code",
  description:
    "Send an enquiry about any title and get 15% off your first order. Real person replies within the hour, every enquiry sent over an encrypted form.",
  alternates: { canonical: "/contact" },
};

const CONTACT_EMAIL = "trends.mastery@gmail.com";
const SITE_URL = "https://trendsmastery-2026.github.io/ebook-website";

const points = [
  { icon: Clock, text: "Replies within 1 business hour" },
  { icon: Mail, text: "Order and download support" },
  { icon: MessageCircle, text: "Pre-purchase questions welcome" },
];

const fieldClasses =
  "w-full rounded-sm border border-ink/15 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion";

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
              <form
                action={`https://formsubmit.co/${CONTACT_EMAIL}`}
                method="POST"
                className="space-y-4"
              >
                <input type="hidden" name="_subject" value="New enquiry from Vermilion Press website" />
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
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink/80">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      maxLength={120}
                      autoComplete="name"
                      className={fieldClasses}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink/80">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      className={fieldClasses}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="order" className="mb-1.5 block text-sm font-medium text-ink/80">
                    Order number <span className="font-normal text-ink/40">(optional)</span>
                  </label>
                  <input id="order" name="order_number" type="text" maxLength={60} className={fieldClasses} />
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink/80">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    maxLength={4000}
                    className={fieldClasses}
                  />
                </div>

                <Button type="submit">Send Enquiry &amp; Claim 15%</Button>

                <p className="flex items-center gap-1.5 text-xs text-ink/45">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  Sent over an encrypted connection. We never sell or share
                  your details — see our{" "}
                  <a href="/privacy" className="underline hover:text-ink">
                    privacy policy
                  </a>
                  .
                </p>
              </form>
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
