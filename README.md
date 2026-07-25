# Inkwell — E-Book Store

A static e-book storefront built with Next.js (App Router, TypeScript) and
Tailwind CSS, deployed to GitHub Pages as a static export.

## Live site

https://trendsmastery-2026.github.io/ebook-website/

![Homepage screenshot](public/screenshots/homepage.png)

## Stack

- **Framework:** Next.js 16 (App Router, TypeScript), static export (`output: "export"`)
- **Styling:** Tailwind CSS
- **Hosting:** GitHub Pages, auto-deployed via GitHub Actions on push to `main`

This is a static-only build — no database, auth, payments, or file storage.

## Pages

- Home — hero, trust badges, featured books, how-it-works, testimonials
- About
- Contact
- Testimonials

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
static export and publishes `out/` to GitHub Pages. `.github/workflows/ci.yml`
runs lint, type-check, and build on every push and pull request.
