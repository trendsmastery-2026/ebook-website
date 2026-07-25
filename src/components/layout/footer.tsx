import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SealMark } from "@/components/ui/seal-mark";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [{ href: "/privacy", label: "Privacy Policy" }],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-lacquer-soft">
      <Container className="py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-semibold text-paper">
              <SealMark />
              <span>Vermilion Press</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-paper-dim">
              A boutique for readers who want more than a download link.
              Curated e-books, delivered instantly.
            </p>
            <p className="mt-4 text-sm text-gold-soft">
              New here? Send an enquiry and get{" "}
              <span className="font-mono">15% off</span> your first order.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-paper">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-paper-dim hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gold/10 pt-8 text-sm text-paper-dim/70 sm:flex-row">
          <p>© {new Date().getFullYear()} Vermilion Press. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
