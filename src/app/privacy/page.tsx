import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What Vermilion Press collects when you send an enquiry, how it's used, and who it's shared with.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="bg-lacquer py-12 sm:py-16">
      <Container className="max-w-3xl">
        <SectionHeading
          align="left"
          eyebrow="Legal"
          title="Privacy Policy"
          description="Last updated 25 July 2026."
        />

        <Card className="mt-10 space-y-6 p-6 text-sm leading-relaxed text-ink/75 sm:p-8">
          <section>
            <h2 className="font-display text-lg font-semibold text-ink">
              What we collect
            </h2>
            <p className="mt-2">
              When you submit the enquiry form, we collect the name, email
              address, optional order number, and message you type in. We
              don&apos;t use cookies, analytics scripts, or third-party
              trackers on this site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">
              How it&apos;s used
            </h2>
            <p className="mt-2">
              Your enquiry is used only to reply to you — including sending
              your 15% welcome code — and to keep a record of past support
              conversations. We never sell your details or use them for
              marketing you haven&apos;t asked for.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">
              Who it&apos;s shared with
            </h2>
            <p className="mt-2">
              The form is processed by{" "}
              <a
                href="https://formsubmit.co/privacy-policy"
                className="underline hover:text-vermilion"
                target="_blank"
                rel="noopener noreferrer"
              >
                FormSubmit
              </a>
              , a third-party form-relay service that forwards your
              submission to our inbox by email. We don&apos;t share your
              information with anyone else.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">
              Your choices
            </h2>
            <p className="mt-2">
              To see, correct, or delete the information we hold about you,
              email{" "}
              <a
                href="mailto:trends.mastery@gmail.com"
                className="underline hover:text-vermilion"
              >
                trends.mastery@gmail.com
              </a>{" "}
              and we&apos;ll handle it within a few business days.
            </p>
          </section>
        </Card>
      </Container>
    </div>
  );
}
