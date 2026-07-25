import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { XCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Checkout Cancelled",
};

export default function CheckoutCancelPage() {
  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <XCircle className="h-10 w-10 text-slate-400" />
      <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
        Checkout cancelled
      </h1>
      <p className="mt-2 max-w-md text-slate-600 dark:text-slate-400">
        No payment was taken. Your cart is still saved if you&apos;d like to
        try again.
      </p>
      <div className="mt-6 flex gap-3">
        <ButtonLink href="/cart" variant="secondary">
          Back to Cart
        </ButtonLink>
        <ButtonLink href="/shop">Keep Browsing</ButtonLink>
      </div>
    </Container>
  );
}
