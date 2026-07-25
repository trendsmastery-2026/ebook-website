"use server";

import { revalidatePath } from "next/cache";
import { getCartBookIds, setCartBookIds } from "@/lib/cart";

export async function addToCartAction(bookId: string) {
  const cart = await getCartBookIds();
  if (!cart.includes(bookId)) {
    await setCartBookIds([...cart, bookId]);
  }
  revalidatePath("/cart");
  revalidatePath("/", "layout");
}

export async function removeFromCartAction(bookId: string) {
  const cart = await getCartBookIds();
  await setCartBookIds(cart.filter((id) => id !== bookId));
  revalidatePath("/cart");
  revalidatePath("/", "layout");
}

export async function clearCartAction() {
  await setCartBookIds([]);
  revalidatePath("/cart");
  revalidatePath("/", "layout");
}
