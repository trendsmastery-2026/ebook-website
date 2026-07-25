import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "See what readers are saying about their Inkwell purchases.",
};

export default async function TestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({
    where: { isPublished: true },
    orderBy: { displayOrder: "asc" },
  });

  return (
    <Container className="py-12 sm:py-16">
      <SectionHeading
        eyebrow="Reader stories"
        title="What our readers are saying"
        description="Real feedback from people who bought and read their books through Inkwell."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <TestimonialCard
            key={t.id}
            name={t.authorName}
            title={t.authorTitle}
            quote={t.quote}
            rating={t.rating}
          />
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-slate-600 dark:text-slate-400">
          Ready to find your next book?
        </p>
        <ButtonLink href="/shop" className="mt-4">
          Browse the Collection
        </ButtonLink>
      </div>
    </Container>
  );
}
