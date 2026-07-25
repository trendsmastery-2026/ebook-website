import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createSignedDownloadUrl } from "@/lib/download";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ orderItemId: string }> }
) {
  const { orderItemId } = await params;
  const token = new URL(request.url).searchParams.get("token");

  const item = await prisma.orderItem.findUnique({
    where: { id: orderItemId },
    include: { order: true, book: true },
  });

  if (!item || item.order.status !== "PAID") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const hasValidToken = !!token && token === item.downloadToken;

  const session = await auth();
  const isOwner = session?.user?.email === item.order.email;

  if (!hasValidToken && !isOwner) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const downloadUrl = await createSignedDownloadUrl(item.book.fileKey);
  return NextResponse.redirect(downloadUrl);
}
