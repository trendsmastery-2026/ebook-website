import { NextResponse } from "next/server";
import { getCartBookIds } from "@/lib/cart";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  if (!stripe) {
    return NextResponse.json(
      { error: "Payments are not configured yet. Please try again later." },
      { status: 503 }
    );
  }

  const bookIds = await getCartBookIds();

  if (bookIds.length === 0) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const books = await prisma.book.findMany({
    where: { id: { in: bookIds }, isPublished: true },
  });

  if (books.length === 0) {
    return NextResponse.json(
      { error: "None of the items in your cart are available." },
      { status: 400 }
    );
  }

  const origin = new URL(request.url).origin;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: books.map((book) => ({
      quantity: 1,
      price_data: {
        currency: book.currency.toLowerCase(),
        unit_amount: book.price,
        product_data: {
          name: book.title,
          description: `by ${book.author}`,
        },
      },
    })),
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout/cancel`,
    metadata: {
      bookIds: books.map((b) => b.id).join(","),
    },
  });

  if (!session.url) {
    return NextResponse.json(
      { error: "Unable to create checkout session." },
      { status: 500 }
    );
  }

  return NextResponse.json({ url: session.url });
}
