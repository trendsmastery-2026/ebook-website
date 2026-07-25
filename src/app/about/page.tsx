import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Inkwell is an independent e-book store built to make buying and reading digital books effortless, secure, and enjoyable.",
};

const stats = [
  { label: "Readers served", value: "10,000+" },
  { label: "Titles in the catalog", value: "250+" },
  { label: "Average checkout time", value: "< 45s" },
  { label: "Support response time", value: "< 1 hr" },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-24 dark:border-slate-800 dark:bg-slate-900/40">
        <Container>
          <SectionHeading
            eyebrow="Our story"
            title="We built the bookstore we wanted to buy from"
            description="Inkwell started as a frustration with clunky checkouts and disappearing purchases. Today it's a fast, secure home for the books we recommend to our own friends."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-5 text-slate-600 dark:text-slate-400">
            <p>
              Every title on Inkwell is selected by an editorial team that
              reads the full manuscript before it goes live — no bulk
              uploads, no filler. We work directly with independent authors
              and small publishers who care as much about the craft as we
              do about the experience of buying it.
            </p>
            <p>
              On the technical side, we treat commerce infrastructure as a
              first-class product: encrypted checkout, instant delivery, and
              a support team that actually reads your enquiry. Whether
              you&apos;re buying one book or building a personal library, the
              experience should feel effortless.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="p-6 text-center">
                <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {stat.label}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24 dark:bg-slate-900/40">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Have a question before you buy?
          </h2>
          <p className="max-w-md text-slate-600 dark:text-slate-400">
            Our team typically replies within the hour during business days.
          </p>
          <ButtonLink href="/contact" size="lg">
            Get in touch
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
