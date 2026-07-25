import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { BookX } from "lucide-react";

export default function NotFound() {
  return (
    <Container className="ink-wash flex flex-col items-center bg-lacquer py-24 text-center">
      <BookX className="h-10 w-10 text-gold/50" />
      <h1 className="mt-4 font-display text-3xl font-semibold text-paper">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-paper-dim">
        The page you&apos;re looking for doesn&apos;t exist, or may have
        moved.
      </p>
      <div className="mt-6 flex gap-3">
        <ButtonLink href="/" variant="secondary">
          Go Home
        </ButtonLink>
        <ButtonLink href="/contact">Claim 15% Off</ButtonLink>
      </div>
    </Container>
  );
}
