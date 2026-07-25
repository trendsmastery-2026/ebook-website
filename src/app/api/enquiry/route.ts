import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { enquirySchema } from "@/lib/validation/enquiry";
import { isRateLimited } from "@/lib/rate-limit";
import { sendEnquiryNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(`enquiry:${ip}`)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = enquirySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid submission." },
      { status: 400 }
    );
  }

  // Honeypot tripped — pretend success, drop silently.
  if (parsed.data.company) {
    return NextResponse.json({ success: true });
  }

  const { name, email, subject, message } = parsed.data;

  await prisma.enquiry.create({ data: { name, email, subject, message } });
  await sendEnquiryNotificationEmail({ name, email, subject, message });

  return NextResponse.json({ success: true });
}
