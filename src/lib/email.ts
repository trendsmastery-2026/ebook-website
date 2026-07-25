import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const FROM = process.env.EMAIL_FROM ?? "Inkwell <no-reply@inkwell.example>";

async function send(params: { to: string; subject: string; html: string }) {
  if (!resend) {
    console.warn(`[email] RESEND_API_KEY not set — skipped email to ${params.to}: ${params.subject}`);
    return;
  }
  await resend.emails.send({ from: FROM, ...params });
}

export async function sendOrderConfirmationEmail({
  to,
  orderId,
  items,
  total,
  currency,
  downloadUrls,
}: {
  to: string;
  orderId: string;
  items: { title: string; author: string }[];
  total: number;
  currency: string;
  downloadUrls: { title: string; url: string }[];
}) {
  const formattedTotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(total / 100);

  const itemsHtml = items
    .map((item) => `<li>${item.title} — <span style="color:#64748b">${item.author}</span></li>`)
    .join("");

  const downloadsHtml = downloadUrls
    .map(
      (d) =>
        `<li><a href="${d.url}" style="color:#4f46e5">${d.title} — Download</a></li>`
    )
    .join("");

  await send({
    to,
    subject: `Your Inkwell order #${orderId.slice(-8).toUpperCase()} is ready`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto">
        <h2>Thanks for your order!</h2>
        <p>Order total: <strong>${formattedTotal}</strong></p>
        <p><strong>Items:</strong></p>
        <ul>${itemsHtml}</ul>
        <p><strong>Your downloads:</strong></p>
        <ul>${downloadsHtml}</ul>
        <p style="color:#64748b;font-size:13px">Download links expire after a short window for security — sign in to your Inkwell account anytime to get fresh links.</p>
      </div>
    `,
  });
}

export async function sendEnquiryNotificationEmail({
  name,
  email,
  subject,
  message,
}: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const notifyTo = process.env.ENQUIRY_NOTIFY_EMAIL ?? process.env.EMAIL_FROM;
  if (!notifyTo) return;

  await send({
    to: notifyTo,
    subject: `New enquiry: ${subject}`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto">
        <h2>New contact form enquiry</h2>
        <p><strong>From:</strong> ${name} (${email})</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p>${message.replace(/\n/g, "<br/>")}</p>
      </div>
    `,
  });
}
