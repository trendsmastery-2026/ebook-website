"use server";

import { signIn } from "@/lib/auth";

export async function signInWithEmailAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  await signIn("resend", { email, redirectTo: "/account" });
}
