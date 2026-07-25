"use client";

import { useTransition } from "react";
import { X } from "lucide-react";
import { removeFromCartAction } from "@/lib/cart-actions";

export function RemoveFromCartButton({ bookId }: { bookId: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      aria-label="Remove from cart"
      disabled={isPending}
      onClick={() => startTransition(() => removeFromCartAction(bookId))}
      className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-red-600 disabled:opacity-50 dark:hover:bg-slate-800"
    >
      <X className="h-4 w-4" />
    </button>
  );
}
