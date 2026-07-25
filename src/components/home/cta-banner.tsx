import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="ink-wash relative overflow-hidden bg-lacquer-soft py-16 sm:py-20">
      <Container className="relative flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-xl font-display text-3xl font-semibold text-balance text-paper sm:text-4xl">
          Your next favorite book is one message away.
        </h2>
        <p className="max-w-lg text-paper-dim">
          Join thousands of readers who trust Vermilion Press for secure,
          instant access to the titles worth reading — enquire today for 15%
          off your first order.
        </p>
        <ButtonLink href="/contact" variant="accent" size="lg">
          Claim 15% Off
        </ButtonLink>
      </Container>
    </section>
  );
}
