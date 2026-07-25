import { NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { sendOrderConfirmationEmail } from "@/lib/email";

export async function POST(request: Request) {
  if (!stripe) {
    return NextResponse.json({ error: "Stripe is not configured" }, { status: 503 });
  }

  const body = await request.text();
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (
    event.type === "checkout.session.completed" ||
    event.type === "checkout.session.async_payment_succeeded"
  ) {
    await fulfillOrder(event.data.object as Stripe.Checkout.Session, request.url);
  }

  return NextResponse.json({ received: true });
}

async function fulfillOrder(session: Stripe.Checkout.Session, requestUrl: string) {
  const existing = await prisma.order.findUnique({
    where: { stripeSessionId: session.id },
  });
  if (existing) return; // already fulfilled — idempotent

  const bookIds = session.metadata?.bookIds?.split(",").filter(Boolean) ?? [];
  if (bookIds.length === 0) return;

  const books = await prisma.book.findMany({ where: { id: { in: bookIds } } });
  const email = session.customer_details?.email ?? session.customer_email;
  if (!email) return;

  const order = await prisma.order.create({
    data: {
      email,
      status: "PAID",
      stripeSessionId: session.id,
      stripePaymentIntentId:
        typeof session.payment_intent === "string" ? session.payment_intent : undefined,
      amountTotal: session.amount_total ?? books.reduce((sum, b) => sum + b.price, 0),
      currency: (session.currency ?? "usd").toUpperCase(),
      items: {
        create: books.map((book) => ({
          bookId: book.id,
          unitPrice: book.price,
        })),
      },
    },
    include: { items: { include: { book: true } } },
  });

  const origin = new URL(requestUrl).origin;

  await sendOrderConfirmationEmail({
    to: email,
    orderId: order.id,
    items: order.items.map((item) => ({
      title: item.book.title,
      author: item.book.author,
    })),
    total: order.amountTotal,
    currency: order.currency,
    downloadUrls: order.items.map((item) => ({
      title: item.book.title,
      url: `${origin}/account/downloads/${item.id}?token=${item.downloadToken}`,
    })),
  });
}
