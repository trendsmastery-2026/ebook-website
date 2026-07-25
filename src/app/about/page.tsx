import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Vermilion Press is a boutique e-book store built to make buying and reading digital books effortless, secure, and enjoyable — with an editorial team that reads every title first.",
  alternates: { canonical: "/about" },
};

const stats = [
  { label: "Readers served", value: "10,000+" },
  { label: "Titles in the catalog", value: "250+" },
  { label: "Average reply time", value: "< 1 hr" },
  { label: "Welcome discount", value: "15%" },
];

export default function AboutPage() {
  return (
    <>
      <section className="ink-wash border-b border-gold/15 bg-lacquer py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our story"
            title="We built the bookstore we wanted to buy from"
            description="Vermilion Press started as a frustration with clunky checkouts and disappearing purchases. Today it's a fast, secure home for the books we recommend to our own friends — bound in a little more ceremony than a download link."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-5 text-paper-dim">
            <p>
              Every title on Vermilion Press is selected by an editorial
              team that reads the full manuscript before it goes live — no
              bulk uploads, no filler. We work directly with independent
              authors and small publishers who care as much about the craft
              as we do about the experience of buying it.
            </p>
            <p>
              On the technical side, we treat commerce infrastructure as a
              first-class product: encrypted enquiries, instant delivery,
              and a support team that actually reads your message. Whether
              you&apos;re buying one book or building a personal library,
              the experience should feel effortless — and first-timers get
              15% off for taking the leap.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="p-6 text-center">
                <p className="font-display text-3xl font-semibold text-vermilion">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-ink/60">{stat.label}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-gold/15 bg-lacquer-soft py-16 sm:py-24">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-display text-2xl font-semibold text-paper sm:text-3xl">
            Have a question before you buy?
          </h2>
          <p className="max-w-md text-paper-dim">
            Send an enquiry and our team typically replies within the hour
            — with a 15% welcome code for new readers.
          </p>
          <ButtonLink href="/contact" size="lg">
            Claim 15% Off
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
