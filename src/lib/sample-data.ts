export type Category =
  | "BUSINESS"
  | "TECHNOLOGY"
  | "FICTION"
  | "SELF_HELP"
  | "HEALTH"
  | "HISTORY";

export const categoryLabels: Record<Category, string> = {
  BUSINESS: "Business",
  TECHNOLOGY: "Technology",
  FICTION: "Fiction",
  SELF_HELP: "Self-Help",
  HEALTH: "Health",
  HISTORY: "History",
};

export type SampleBook = {
  slug: string;
  title: string;
  author: string;
  description: string;
  price: number;
  currency: string;
  category: Category;
  isFeatured: boolean;
  coverPalette: number;
};

export const sampleBooks: SampleBook[] = [
  {
    slug: "the-compounding-founder",
    title: "The Compounding Founder",
    author: "Maya Whitfield",
    description:
      "A practical playbook for building a business that gets stronger with every quarter, not just bigger.",
    price: 1999,
    currency: "USD",
    category: "BUSINESS",
    isFeatured: true,
    coverPalette: 0,
  },
  {
    slug: "systems-over-willpower",
    title: "Systems Over Willpower",
    author: "Derek Ansah",
    description:
      "Why discipline fails and design wins — a field guide to building habits that survive bad days.",
    price: 1499,
    currency: "USD",
    category: "SELF_HELP",
    isFeatured: true,
    coverPalette: 1,
  },
  {
    slug: "the-quiet-architecture",
    title: "The Quiet Architecture",
    author: "Elena Voss",
    description:
      "A literary novel about a structural engineer who discovers the blueprints for a city that shouldn't exist.",
    price: 1299,
    currency: "USD",
    category: "FICTION",
    isFeatured: true,
    coverPalette: 2,
  },
  {
    slug: "shipping-code-that-lasts",
    title: "Shipping Code That Lasts",
    author: "Priya Raman",
    description:
      "Engineering practices from teams that ship fast for a decade without drowning in technical debt.",
    price: 2499,
    currency: "USD",
    category: "TECHNOLOGY",
    isFeatured: true,
    coverPalette: 3,
  },
  {
    slug: "the-sleep-dividend",
    title: "The Sleep Dividend",
    author: "Dr. Owen Marsh",
    description:
      "The science of recovery, translated into a routine you'll actually keep for the rest of your life.",
    price: 1699,
    currency: "USD",
    category: "HEALTH",
    isFeatured: false,
    coverPalette: 4,
  },
  {
    slug: "empires-of-the-ledger",
    title: "Empires of the Ledger",
    author: "Thomas Iyer",
    description:
      "How double-entry bookkeeping quietly reshaped nations, war, and the rise of modern trade.",
    price: 1899,
    currency: "USD",
    category: "HISTORY",
    isFeatured: false,
    coverPalette: 5,
  },
  {
    slug: "the-second-brain-method",
    title: "The Second Brain Method",
    author: "Maya Whitfield",
    description:
      "A complete system for capturing, organizing, and actually using everything you learn.",
    price: 1799,
    currency: "USD",
    category: "SELF_HELP",
    isFeatured: true,
    coverPalette: 6,
  },
  {
    slug: "distributed-by-design",
    title: "Distributed by Design",
    author: "Priya Raman",
    description:
      "A hands-on guide to building resilient distributed systems without the folklore.",
    price: 2299,
    currency: "USD",
    category: "TECHNOLOGY",
    isFeatured: false,
    coverPalette: 7,
  },
];

export const sampleTestimonials = [
  {
    name: "Jordan Malik",
    title: "Product Lead, Fenwick Labs",
    quote:
      "I bought two books on a whim during a lunch break and had them on my phone before I finished my coffee. The checkout felt like something from a much bigger company.",
    rating: 5,
  },
  {
    name: "Sofia Arenas",
    title: "Independent Consultant",
    quote:
      "Systems Over Willpower actually changed how I plan my week. Vermilion Press's recommendations are shockingly on point.",
    rating: 5,
  },
  {
    name: "Ben Okafor",
    title: "Engineering Manager",
    quote:
      "Shipping Code That Lasts is now required reading for every new hire on my team. Instant download meant everyone had it the same afternoon.",
    rating: 5,
  },
  {
    name: "Harriet Cole",
    title: "Avid Reader",
    quote:
      "The Quiet Architecture kept me up until 2am. Delivery was instant and it just synced to my e-reader app without any hassle.",
    rating: 4,
  },
  {
    name: "Marcus Feld",
    title: "Founder, Northline Goods",
    quote:
      "Clean design, transparent pricing, and support that answered my enquiry within the hour. This is how digital products should be sold.",
    rating: 5,
  },
  {
    name: "Aiko Tanaka",
    title: "Physician",
    quote:
      "The Sleep Dividend is the first health book I've finished in a year — short chapters, real citations, no fluff.",
    rating: 5,
  },
];
