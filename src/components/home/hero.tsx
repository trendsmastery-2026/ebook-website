import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { BookCover } from "@/components/shop/book-cover";
import { ShieldCheck, Star, Zap } from "lucide-react";
import { sampleBooks } from "@/lib/sample-data";

export function Hero() {
  const showcase = sampleBooks.slice(0, 3);

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-indigo-50 via-white to-white dark:border-slate-800 dark:from-indigo-950/40 dark:via-slate-950 dark:to-slate-950">
      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:items-center lg:py-28">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-300">
            <Star className="h-3.5 w-3.5 fill-current" />
            Trusted by 10,000+ readers worldwide
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            E-books worth staying up late for.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-400">
            Curated business, technology, and fiction titles from writers who
            know their craft. Secure checkout, instant download, read on any
            device — forever.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="/shop" size="lg">
              Browse the Collection
            </ButtonLink>
            <ButtonLink href="/testimonials" variant="secondary" size="lg">
              Read Reviews
            </ButtonLink>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-indigo-600" />
              Secure Stripe checkout
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-indigo-600" />
              Instant, DRM-friendly download
            </div>
          </div>
        </div>

        <div className="relative mx-auto grid w-full max-w-md grid-cols-3 gap-4 sm:gap-6">
          {showcase.map((book, i) => (
            <div
              key={book.slug}
              className={i === 1 ? "translate-y-6" : "translate-y-0"}
            >
              <BookCover
                title={book.title}
                author={book.author}
                palette={book.coverPalette}
                className="shadow-xl ring-1 ring-black/5"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
