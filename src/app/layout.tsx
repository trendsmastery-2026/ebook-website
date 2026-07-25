import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { WhatsAppWidget } from "@/components/layout/whatsapp-widget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "600", "700"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const BRAND = "Vermilion Press";
const title = "Vermilion Press — E-Books Bound in Ink & Legend";
const description =
  "A boutique e-book store for readers who want more than a download link. Curated business, technology, fiction, self-help, health, and history titles — instant delivery, secure checkout. Join now for 15% off your first order.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Vermilion Press",
  },
  description,
  keywords: [
    "e-books",
    "buy ebooks online",
    "digital books store",
    "instant ebook download",
    "curated ebooks",
    "Vermilion Press",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    siteName: BRAND,
    type: "website",
    locale: "en_US",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "BookStore",
  name: BRAND,
  url: SITE_URL,
  description,
  email: "trends.mastery@gmail.com",
  image: `${SITE_URL}/opengraph-image`,
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
    >
      <head>
        {/*
          Static export on GitHub Pages has no server, so this is delivered via <meta>
          rather than a response header. Meta-delivered CSP can't carry frame-ancestors
          or report-uri (silently ignored per spec) — those need an HTTP header, which
          isn't available on GH Pages hosting. script-src/style-src allow 'unsafe-inline'
          because Next's static export hydrates via inline RSC payload scripts and this
          app sets a couple of inline style attributes (book spine colors); everything
          else (no external script/frame/object origins) is still meaningfully locked down.
        */}
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; form-action 'self' https://formsubmit.co; base-uri 'self'; object-src 'none'"
        />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta name="theme-color" content="#150e0c" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-lacquer">
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
