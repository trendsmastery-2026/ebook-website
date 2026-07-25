import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { sampleTestimonials } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "See what readers are saying about their Inkwell purchases.",
};

export default function TestimonialsPage() {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeading
        eyebrow="Reader stories"
        title="What our readers are saying"
        description="Real feedback from people who bought and read their books through Inkwell."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sampleTestimonials.map((t) => (
          <TestimonialCard
            key={t.name}
            name={t.name}
            title={t.title}
            quote={t.quote}
            rating={t.rating}
          />
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-slate-600 dark:text-slate-400">
          Have a question about a title?
        </p>
        <ButtonLink href="/contact" className="mt-4">
          Get in Touch
        </ButtonLink>
      </div>
    </Container>
  );
}
