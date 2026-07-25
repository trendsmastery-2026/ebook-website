"use server";

import { redirect } from "next/navigation";
import { setAdminSession } from "@/lib/admin-auth";

export async function adminLoginAction(formData: FormData) {
  const key = String(formData.get("key") ?? "");

  if (!process.env.ADMIN_ACCESS_KEY || key !== process.env.ADMIN_ACCESS_KEY) {
    redirect("/admin/login?error=1");
  }

  await setAdminSession();
  redirect("/admin/enquiries");
}
