# Inkwell — E-Book Store

A commercial-grade e-book storefront built with Next.js 16, Prisma, Stripe, and NextAuth.

## Stack

- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL (Neon) via Prisma ORM
- **Payments:** Stripe Checkout (test mode) with webhook-driven fulfillment
- **Auth:** NextAuth.js (magic link via Resend), guest checkout supported
- **File storage:** Vercel Blob (private, signed download URLs)
- **Email:** Resend (order confirmations, enquiry notifications, magic links)

## Features

- Home / key-selling landing page (hero, trust badges, featured books, how-it-works, testimonials)
- Book catalog with search, category filters, and pagination
- Cart, Stripe Checkout, and idempotent order fulfillment via webhook
- Account area with order history and secure, short-lived download links
- Enquiry / contact form with validation and rate limiting
- Testimonials page
- Minimal shared-secret-gated admin views for orders and enquiries
- Sitemap, robots.txt, Open Graph image, and per-page metadata

## Getting started

```bash
npm install
cp .env.example .env   # fill in DATABASE_URL and other keys
npm run dev
```

See `.env.example` for the full list of required environment variables
(Neon Postgres, Stripe test keys, Resend, Vercel Blob, NextAuth secret).

## Database

```bash
npx prisma migrate dev   # apply schema
npm run db:seed          # seed sample books + testimonials
```

## Deployment

Deploys to Vercel. `npm run build` runs `prisma generate` and
`prisma migrate deploy` before `next build`, so `DATABASE_URL` must be set
in the deployment environment. Configure the Stripe webhook endpoint
(`/api/webhooks/stripe`) separately in the Stripe dashboard for the
production URL.
