import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { sampleTestimonials } from "@/lib/sample-data";

export function TestimonialTeaser() {
  const featured = sampleTestimonials.slice(0, 3);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Loved by readers"
          title="Don't just take our word for it"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <ButtonLink href="/testimonials" variant="secondary">
            Read all testimonials
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
