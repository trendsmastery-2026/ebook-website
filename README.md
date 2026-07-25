# Vermilion Press — E-Book Store

A static e-book storefront built with Next.js (App Router, TypeScript) and
Tailwind CSS, deployed to GitHub Pages as a static export. Ink-brush/wuxia
visual identity, an enquiry form (via FormSubmit) as the primary lead
magnet — new visitors are offered 15% off for sending an enquiry. A
floating WhatsApp widget offers click-to-chat with suggested queries on
every page.

## Live site

https://trendsmastery-2026.github.io/ebook-website/

## Stack

- **Framework:** Next.js 16 (App Router, TypeScript), static export (`output: "export"`)
- **Styling:** Tailwind CSS 4
- **Icons:** lucide-react
- **Forms:** [FormSubmit](https://formsubmit.co) (no backend — the contact form posts directly to a third-party relay that emails the submission)
- **Hosting:** GitHub Pages, auto-deployed via GitHub Actions on push to `main`

This is a static-only build — no database, auth, payments, or file storage.
Book data is sample content in `src/lib/sample-data.ts`.

## Pages

- `/` — hero, trust badges, featured books, how-it-works, testimonial teaser, CTA banner
- `/about`
- `/contact` — enquiry form with client-side required-field validation, reveals a 15% welcome code on submit
- `/contact/thank-you` — speaks a confirmation message via the Web Speech API (female voice, where available)
- `/testimonials` — includes `Review`/`AggregateRating` structured data
- `/privacy`

## SEO & security notes

- Per-page canonical URLs, `BookStore` JSON-LD in the root layout, `Review`/`AggregateRating` JSON-LD on the testimonials page
- `sitemap.xml` / `robots.txt` generated from `src/app/sitemap.ts` / `robots.ts`
- A `Content-Security-Policy` is set via `<meta>` in `layout.tsx` (GitHub Pages serves no custom HTTP headers, so this is the closest available to a header-based CSP — see the comment in that file for what it can't cover)
- `public/.well-known/security.txt` for responsible disclosure contact

## Getting started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs the static site to `out/`.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
static export (with `NEXT_PUBLIC_SITE_URL` set for correct canonical/sitemap
URLs) and publishes `out/` to GitHub Pages. `.github/workflows/ci.yml` runs
lint, type-check, and build on every push and pull request.
