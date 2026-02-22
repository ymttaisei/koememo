# SaaS Template

Micro-SaaS MVP template for rapid product development with vibe coding.

## Tech Stack

- **Framework**: Next.js (App Router) + TypeScript
- **UI**: Tailwind CSS + shadcn/ui
- **Auth & DB**: Supabase (Postgres + Auth + RLS)
- **Payments**: Stripe Hosted Checkout + Webhooks
- **Email**: Resend + React Email
- **Deploy**: Vercel

## Quick Start

```bash
# 1. Install
pnpm install

# 2. Setup env
cp .env.example .env.local
# Fill in Supabase, Stripe, Resend keys

# 3. Run database migration
# Go to Supabase SQL Editor and run supabase/migrations/00001_initial_schema.sql

# 4. Start dev
pnpm dev
```

## New Product Checklist (30 min)

1. "Use this template" on GitHub → clone → `pnpm install`
2. Create Supabase project → run migration → set env vars
3. Create Stripe product + annual price → set env vars
4. Edit `src/config/site.ts` (name, copy, pricing, FAQ)
5. Deploy to Vercel → set env vars → add Stripe webhook URL
6. Verify: LP → signup → dashboard → checkout → webhook

## Project Structure

```
src/
├── config/site.ts          ← EDIT THIS for each product
├── app/
│   ├── (marketing)/        Landing page
│   ├── (auth)/             Login / Signup
│   ├── (app)/              Dashboard (auth required)
│   └── api/webhooks/       Stripe webhooks
├── components/
│   ├── ui/                 shadcn/ui
│   ├── marketing/          LP sections
│   └── dashboard/          Dashboard shell
├── lib/                    Supabase, Stripe, Resend clients
├── actions/                Server Actions
└── emails/                 React Email templates
```

## Adding Your Product Feature

1. Add DB tables in `supabase/migrations/00002_your_feature.sql`
2. Create Server Actions in `src/actions/`
3. Build UI in `src/components/features/`
4. Wire into `src/app/(app)/dashboard/page.tsx`

## Stripe Setup

- Create a product + **yearly** price in Stripe Dashboard
- Copy the Price ID (`price_xxx`) to `site.ts → pricing.plan.stripePriceId`
- Add webhook endpoint: `https://yourdomain.com/api/webhooks/stripe`
- Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_failed`
