import Link from "next/link";
import { BookOpen } from "lucide-react";
import { Container } from "@/components/ui/container";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All Books" },
      { href: "/shop?category=BUSINESS", label: "Business" },
      { href: "/shop?category=TECHNOLOGY", label: "Technology" },
      { href: "/shop?category=FICTION", label: "Fiction" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/account", label: "My Library" },
      { href: "/account/login", label: "Sign In" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <Container className="py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
              <BookOpen className="h-6 w-6 text-indigo-600" />
              <span>Inkwell</span>
            </Link>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Curated e-books, delivered instantly. Read anywhere, own forever.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-sm text-slate-500 dark:border-slate-800 sm:flex-row">
          <p>© {new Date().getFullYear()} Inkwell. All rights reserved.</p>
          <p>Secure checkout powered by Stripe</p>
        </div>
      </Container>
    </footer>
  );
}
