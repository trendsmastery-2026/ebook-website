import { cookies } from "next/headers";

const ADMIN_COOKIE = "inkwell_admin";

export async function isAdminAuthenticated() {
  if (!process.env.ADMIN_ACCESS_KEY) return false;
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === process.env.ADMIN_ACCESS_KEY;
}

export async function setAdminSession() {
  const store = await cookies();
  store.set(ADMIN_COOKIE, process.env.ADMIN_ACCESS_KEY ?? "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: 60 * 60 * 8,
  });
}
