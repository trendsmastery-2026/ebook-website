import { Hero } from "@/components/home/hero";
import { TrustBadges } from "@/components/home/trust-badges";
import { FeaturedBooks } from "@/components/home/featured-books";
import { ValueProps } from "@/components/home/value-props";
import { HowItWorks } from "@/components/home/how-it-works";
import { TestimonialTeaser } from "@/components/home/testimonial-teaser";
import { CtaBanner } from "@/components/home/cta-banner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <FeaturedBooks />
      <ValueProps />
      <HowItWorks />
      <TestimonialTeaser />
      <CtaBanner />
    </>
  );
}
