import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { sampleTestimonials } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "See what readers are saying about their Vermilion Press purchases.",
  alternates: { canonical: "/testimonials" },
};

const SITE_URL = "https://trendsmastery-2026.github.io/ebook-website";

function buildReviewsJsonLd() {
  const ratingCount = sampleTestimonials.length;
  const average =
    sampleTestimonials.reduce((sum, t) => sum + t.rating, 0) / ratingCount;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Vermilion Press E-Books",
    url: `${SITE_URL}/testimonials`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: average.toFixed(1),
      reviewCount: ratingCount,
    },
    review: sampleTestimonials.map((t) => ({
      "@type": "Review",
      author: { "@type": "Person", name: t.name },
      reviewRating: {
        "@type": "Rating",
        ratingValue: t.rating,
        bestRating: 5,
      },
      reviewBody: t.quote,
    })),
  };
}

export default function TestimonialsPage() {
  return (
    <div className="bg-lacquer">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildReviewsJsonLd()) }}
      />
      <Container className="py-12 sm:py-16">
        <SectionHeading
          eyebrow="Reader stories"
          title="What our readers are saying"
          description="Real feedback from people who bought and read their books through Vermilion Press."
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
          <p className="text-paper-dim">Have a question about a title?</p>
          <ButtonLink href="/contact" className="mt-4">
            Claim 15% Off
          </ButtonLink>
        </div>
      </Container>
    </div>
  );
}
