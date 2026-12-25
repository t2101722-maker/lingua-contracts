# LinguaContracts

Multilingual contract builder for freelancers in the CIS and Kazakhstan who work with clients from the USA and Europe.

**MVP (current version):** landing page in 3 languages (EN / RU / KK) and a working contract builder that generates a service agreement in all three languages, with download, print / PDF and copy.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- No backend required for the MVP: the draft is saved in `localStorage`
- Languages: `/en`, `/ru`, `/kk`

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you will be redirected to `/ru`.

Pages:

- `/ru`, `/en`, `/kk` — landing page (hero, problem, features, steps, pricing, FAQ)
- `/ru/builder`, `/en/builder`, `/kk/builder` — contract builder

## Project structure

```
app/
  layout.tsx               root layout
  page.tsx                 redirect to /ru
  globals.css              styles + print rules
  [locale]/
    layout.tsx             locale check + SEO metadata
    page.tsx               landing page
    builder/page.tsx       contract builder page
components/
  Header.tsx               sticky nav + language switcher
  Footer.tsx
  Icons.tsx                inline SVG icons
  ContractBuilder.tsx      form + live preview + download / print / copy
lib/
  i18n.ts                  EN / RU / KK dictionary and metadata
  contract.ts              contract generator (text, HTML, plain text)
```

## Security

- The MVP has no backend, no database and no accounts. It has no API keys or secrets to hide: there is nothing in this repository to steal.
- Contract data stays in the user's browser (`localStorage`) and is never sent anywhere.
- Security headers (CSP, frame protection, no-sniff, HSTS) are set in `next.config.ts`.
- When payments and accounts are added: keep all secrets in hosting environment variables, never in the repository.
- DDoS protection is done by the hosting or a CDN in front of the site, not by app code.

## Roadmap

1. Payments (Stripe / local methods for the CIS and Kazakhstan) — Pro $29/mo, Business $49/mo.
2. Accounts + cloud storage of contracts.
3. Invoices and contract history.
4. Email templates and referral program.
