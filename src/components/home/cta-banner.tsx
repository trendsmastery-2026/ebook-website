import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="bg-indigo-600 py-16 sm:py-20">
      <Container className="flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-xl text-3xl font-bold text-balance text-white sm:text-4xl">
          Your next favorite book is one message away.
        </h2>
        <p className="max-w-lg text-indigo-100">
          Join thousands of readers who trust Inkwell for secure, instant
          access to the titles worth reading.
        </p>
        <ButtonLink href="/contact" variant="accent" size="lg">
          Get in Touch
        </ButtonLink>
      </Container>
    </section>
  );
}
