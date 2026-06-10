# nextjs-saas

Production-ready Next.js 16 App Router boilerplate. Everything wired. Nothing placeholder.

## Stack

- **Framework** — Next.js 16 App Router + React 19
- **Styling** — Tailwind v4 + Geist/Geist Mono (via `next/font`)
- **Auth** — Better Auth (magic link + Google OAuth)
- **Database** — Turso (libSQL + Drizzle ORM)
- **Email** — Resend
- **Billing** — Stripe subscriptions + webhooks
- **Deploy** — Vercel

## Setup

```bash
# 1. install
pnpm install

# 2. copy env and fill in real values
cp .env.example .env

# 3. push schema to your Turso database
pnpm db:push

# 4. run dev
pnpm dev
```

## Env vars

See `.env.example`. Note: client-accessible vars require the `NEXT_PUBLIC_` prefix.

| Variable | Description |
|---|---|
| `TURSO_DATABASE_URL` | `libsql://your-db.turso.io` |
| `TURSO_AUTH_TOKEN` | Turso token |
| `AUTH_SECRET` | `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | Same as `NEXT_PUBLIC_APP_URL` |
| `NEXT_PUBLIC_APP_URL` | Your app origin |
| `RESEND_API_KEY` | Resend API key |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` from Stripe dashboard |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |

## Deploy to Vercel

1. Push to GitHub
2. Import project in Vercel — Next.js auto-detected
3. Set all env vars from `.env.example` in the Vercel dashboard
4. Set Stripe webhook endpoint to `https://your-app.vercel.app/api/stripe/webhook`

No `vercel.json` needed — Vercel handles App Router natively.

## Scripts

```bash
pnpm dev           # start dev server
pnpm build         # production build
pnpm lint          # biome lint
pnpm db:push       # push schema to Turso
pnpm db:studio     # open Drizzle Studio
```

## Key routes

| Route | Description |
|---|---|
| `app/api/auth/[...all]/route.ts` | Better Auth catch-all handler |
| `app/api/stripe/webhook/route.ts` | Stripe webhook handler |

## Notes

- **Next.js 16 proxy** — `middleware.ts` is deprecated and renamed to `proxy.ts`. Export function must be named `proxy` (not `middleware`). Use `NextProxy` type.
- **Env prefix** — Public vars need `NEXT_PUBLIC_` prefix (not `PUBLIC_`). Server-only vars have no prefix.
- **Better Auth in Server Components** — call `auth.api.getSession({ headers: await headers() })` from `next/headers`
- **Stripe API v2026** — `current_period_end` removed; `invoice.subscription` removed. See `lib/server/stripe/webhooks.ts`.
- **pnpm + drizzle-orm** — `.npmrc` has `resolve-peers-from-workspace-root=true` to prevent duplicate drizzle-orm instances from Better Auth's kysely peer dep
