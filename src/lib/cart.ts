import { cookies } from "next/headers";

const CART_COOKIE = "inkwell_cart";
const MAX_ITEMS = 50;

export async function getCartBookIds(): Promise<string[]> {
  const store = await cookies();
  const raw = store.get(CART_COOKIE)?.value;
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string").slice(0, MAX_ITEMS);
  } catch {
    return [];
  }
}

export async function setCartBookIds(bookIds: string[]) {
  const store = await cookies();
  store.set(CART_COOKIE, JSON.stringify(bookIds.slice(0, MAX_ITEMS)), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}
