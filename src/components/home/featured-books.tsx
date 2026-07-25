import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { BookCard } from "@/components/shop/book-card";
import { sampleBooks } from "@/lib/sample-data";

export function FeaturedBooks() {
  const featured = sampleBooks.filter((book) => book.isFeatured).slice(0, 4);

  return (
    <section className="bg-slate-50 py-20 sm:py-28 dark:bg-slate-900/40">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="Bestsellers"
            title="Featured this month"
            description="Hand-picked titles our readers keep coming back for."
          />
          <ButtonLink href="/contact" variant="secondary">
            Enquire About a Title
          </ButtonLink>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {featured.map((book) => (
            <BookCard key={book.slug} {...book} />
          ))}
        </div>
      </Container>
    </section>
  );
}
