"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/container";
import { Button, ButtonLink } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="ink-wash flex flex-col items-center bg-lacquer py-24 text-center">
      <AlertTriangle className="h-10 w-10 text-gold" />
      <h1 className="mt-4 font-display text-3xl font-semibold text-paper">
        Something went wrong
      </h1>
      <p className="mt-2 max-w-md text-paper-dim">
        An unexpected error occurred. Please try again, or head back to the
        homepage.
      </p>
      <div className="mt-6 flex gap-3">
        <ButtonLink href="/" variant="secondary">
          Go Home
        </ButtonLink>
        <Button onClick={() => reset()}>Try Again</Button>
      </div>
    </Container>
  );
}
