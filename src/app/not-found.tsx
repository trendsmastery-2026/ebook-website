import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { BookX } from "lucide-react";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <BookX className="h-10 w-10 text-slate-300 dark:text-slate-700" />
      <h1 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-slate-600 dark:text-slate-400">
        The page you&apos;re looking for doesn&apos;t exist, or may have
        moved.
      </p>
      <div className="mt-6 flex gap-3">
        <ButtonLink href="/" variant="secondary">
          Go Home
        </ButtonLink>
        <ButtonLink href="/contact">Get in Touch</ButtonLink>
      </div>
    </Container>
  );
}
