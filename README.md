# LinguaContracts

Multilingual contract and invoice builder for freelancers in the CIS and Kazakhstan who work with clients from the USA and Europe.

**Current version:** landing page in 3 languages (EN / RU / KK), contract builder, invoice builder, accounts with contract and invoice history.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Neon serverless Postgres (`@neondatabase/serverless`) for accounts, history and Pro requests
- Own email + password auth: scrypt password hashes, random session token in an http-only cookie
- OAuth sign-in / sign-up: Google, GitHub, Yandex (optional, enabled by environment variables)
- Languages: `/en`, `/ru`, `/kk`

## Run locally

```bash
npm install
echo "DATABASE_URL=postgresql://..." > .env.local
npm run dev
```

Open http://localhost:3000 — you will be redirected to `/ru`.
Tables are created automatically on the first request.

Pages:

- `/ru`, `/en`, `/kk` — landing page
- `/ru/builder`, `/en/builder`, `/kk/builder` — contract builder (`?contract=<id>` opens a saved one)
- `/ru/invoices`, `/en/invoices`, `/kk/invoices` — invoice builder (`?invoice=<id>` opens a saved one)
- `/ru/login` — sign in / create account (email + password, or Google / GitHub / Yandex when configured)
- `/ru/dashboard` — account: contract and invoice history, security panel
- `/ru/security` — security and data protection page

## Project structure

```
app/
  layout.tsx               root layout
  page.tsx                 redirect to /ru
  globals.css              styles + print rules
  api/
    auth/{register,login,logout,logout-all,password}   session API
    auth/oauth/[provider]          OAuth start + callback (Google, GitHub, Yandex)
    contracts/[id]                 contract history API
    invoices/[id]                  invoice history API
    pro-request                    saves Pro email requests
  [locale]/
    layout.tsx             locale check + SEO metadata
    page.tsx               landing page
    builder/page.tsx       contract builder page
    invoices/page.tsx      invoice builder page
    login/page.tsx         sign in / register
    dashboard/page.tsx     account + history
components/
  Header.tsx, Footer.tsx, Icons.tsx
  ContractBuilder.tsx      contract form + preview + save
  InvoiceBuilder.tsx       invoice form + preview + save
  AuthForm.tsx, LogoutButton.tsx, DeleteButton.tsx
  ProSignup.tsx
lib/
  i18n.ts                  EN / RU / KK dictionary and metadata
  contract.ts              contract generator (text, HTML, plain text)
  invoice.ts               invoice generator (text, HTML, plain text)
  db.ts                    Neon client + automatic schema
  auth.ts                  password hashing, sessions, current user
  oauth.ts                 OAuth providers (Google, GitHub, Yandex)
  security.ts              client IP + same-origin request checks
  validate.ts              input cleaning
  rateLimit.ts             in-memory + database attempt limits
```

## Environment variables

| Name | What it is |
| --- | --- |
| `DATABASE_URL` | Neon Postgres connection string (project → Connection Details) |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign-in (optional) |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | GitHub sign-in (optional) |
| `YANDEX_CLIENT_ID`, `YANDEX_CLIENT_SECRET` | Yandex sign-in (optional) |
| `APP_URL` | Public site URL for OAuth redirects, e.g. `https://lingua-contracts.vercel.app` (recommended) |

Set them in Vercel → Project → Settings → Environment Variables (Production and Preview).

OAuth redirect URI to register at each provider:

- Google: `https://lingua-contracts.vercel.app/api/auth/oauth/google/callback`
- GitHub: `https://lingua-contracts.vercel.app/api/auth/oauth/github/callback`
- Yandex: `https://lingua-contracts.vercel.app/api/auth/oauth/yandex/callback`

For local tests use `http://localhost:3000/api/auth/oauth/<provider>/callback`.
Sign-in buttons appear on `/login` only for providers that have both variables set.

## Security

- Secrets stay in hosting environment variables, never in the repository.
- Passwords are stored as scrypt hashes with a random salt; session cookies are http-only, same-site and Secure in production. Only a hash of the session token is stored.
- Every history query is limited by the session user id, so one user cannot read another user's contracts or invoices.
- Login, register, password change, OAuth start and Pro requests are rate limited in memory and in Postgres (`rate_limits` table), so limits work across server instances.
- State-changing API routes check the `Origin` header (`lib/security.ts`) to block cross-site requests.
- The account page has a security panel: change or set a password (other sessions are signed out) and sign out on all devices. Sessions are capped at 10 per user.
- OAuth uses one-time database states, PKCE for Google, exact redirect URIs and verified emails only. An OAuth login is not auto-linked to an account that has a password.
- Contract and invoice data is validated and cut to a fixed length on the server.
- Security headers (CSP, frame protection, no-sniff, HSTS, COOP, CORP) are set in `next.config.ts`.
- Without an account the builders work fully in the browser (`localStorage`) and do not send data anywhere.

## Roadmap

1. Payments (Stripe / local methods for the CIS and Kazakhstan) — Pro $12/mo. Free plan allows 3 contracts and 3 invoices per account in total (lifetime counters on `users`, so deleting does not free a place).
2. Custom domain.
3. Email templates and referral program.
