import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { BookCover } from "@/components/shop/book-cover";
import { ShieldCheck, Sparkles, Zap } from "lucide-react";
import { sampleBooks } from "@/lib/sample-data";

export function Hero() {
  const showcase = sampleBooks.slice(0, 3);

  return (
    <section className="ink-wash relative overflow-hidden border-b border-gold/15 bg-lacquer">
      <svg
        className="pointer-events-none absolute -left-24 top-0 h-full w-[120%] opacity-[0.07]"
        viewBox="0 0 800 600"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-20 300 C 150 180, 250 420, 420 260 C 560 130, 650 340, 820 220"
          stroke="var(--color-gold)"
          strokeWidth="60"
          strokeLinecap="round"
        />
      </svg>

      <Container className="relative grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:items-center lg:py-28">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium text-gold-soft">
            <Sparkles className="h-3.5 w-3.5" />
            Trusted by 10,000+ readers worldwide
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-balance text-paper sm:text-5xl lg:text-6xl">
            Stories that earn their ink.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-paper-dim">
            Curated business, technology, and fiction titles from writers who
            know their craft. Send an enquiry and we&apos;ll help you find
            your next read — plus 15% off your first order.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="/contact" size="lg">
              Claim 15% Off
            </ButtonLink>
            <ButtonLink href="/testimonials" variant="secondary" size="lg">
              Read Reviews
            </ButtonLink>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-paper-dim">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold" />
              Secure, encrypted enquiry form
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-gold" />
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
                className="shadow-xl shadow-black/40"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
