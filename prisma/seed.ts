import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { sampleBooks, sampleTestimonials } from "../src/lib/sample-data";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  for (const book of sampleBooks) {
    await prisma.book.upsert({
      where: { slug: book.slug },
      update: {},
      create: {
        slug: book.slug,
        title: book.title,
        author: book.author,
        description: book.description,
        price: book.price,
        currency: book.currency,
        category: book.category,
        coverPalette: book.coverPalette,
        isFeatured: book.isFeatured,
        fileKey: `books/${book.slug}.epub`,
      },
    });
  }

  for (const [index, testimonial] of sampleTestimonials.entries()) {
    await prisma.testimonial.upsert({
      where: { id: `seed-${index}` },
      update: {},
      create: {
        id: `seed-${index}`,
        authorName: testimonial.name,
        authorTitle: testimonial.title,
        quote: testimonial.quote,
        rating: testimonial.rating,
        displayOrder: index,
      },
    });
  }

  console.log(
    `Seeded ${sampleBooks.length} books and ${sampleTestimonials.length} testimonials.`
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
