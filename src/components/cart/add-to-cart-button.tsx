"use client";

import { useState, useTransition } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { addToCartAction } from "@/lib/cart-actions";

export function AddToCartButton({ bookId }: { bookId: string }) {
  const [isPending, startTransition] = useTransition();
  const [added, setAdded] = useState(false);

  return (
    <Button
      size="lg"
      disabled={isPending || added}
      onClick={() =>
        startTransition(async () => {
          await addToCartAction(bookId);
          setAdded(true);
        })
      }
    >
      {added ? (
        <Check className="h-4 w-4" />
      ) : (
        <ShoppingCart className="h-4 w-4" />
      )}
      {added ? "Added to Cart" : "Add to Cart"}
    </Button>
  );
}
