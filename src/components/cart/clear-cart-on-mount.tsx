"use client";

import { useEffect } from "react";
import { clearCartAction } from "@/lib/cart-actions";

export function ClearCartOnMount() {
  useEffect(() => {
    clearCartAction();
  }, []);

  return null;
}
