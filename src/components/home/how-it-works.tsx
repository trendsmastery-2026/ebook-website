import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    step: "01",
    title: "Browse & choose",
    description:
      "Search or filter by category and price to find the book that fits what you're working on.",
  },
  {
    step: "02",
    title: "Send your enquiry",
    description:
      "Tell us what you're after — first-timers get a 15% welcome code back by return message.",
  },
  {
    step: "03",
    title: "Download instantly",
    description:
      "Get your file immediately by email, and revisit it anytime from your Vermilion Press library.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="From browsing to reading in under a minute"
        />

        <div className="relative mt-16 grid gap-10 sm:grid-cols-3">
          {steps.map(({ step, title, description }) => (
            <div key={step} className="relative">
              <span className="font-display text-5xl font-semibold text-gold/25">
                {step}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-paper">
                {title}
              </h3>
              <p className="mt-2 text-sm text-paper-dim">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
