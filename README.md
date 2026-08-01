# KYM Global Insights

Marketing website for **KYM Global Insights** — Market Intelligence Agent.

Built with Next.js (App Router) + TypeScript + Tailwind CSS. All pages are
statically generated at build time, so the site is fast, lightweight, and
deploys anywhere that serves static/Node output — Vercel with zero config.

## Pages

- `/` — Home
- `/services` — Market Research, Primary Research Interviews, AI Research
  Agentic Solutions, Competitive Intelligence
- `/about` — Mission, approach, industries served
- `/contact` — Contact form + contact details

## Getting started locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploying to Vercel

1. Push this repository to GitHub (already done if you're reading this on
   the deployed branch).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — no build settings needed. Click **Deploy**.

Alternatively, with the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Before going live — things to customize

- **Contact form backend**: the contact form (`components/ContactForm.tsx`)
  posts to the endpoint in `NEXT_PUBLIC_FORM_ENDPOINT`. Create a free form at
  [formspree.io](https://formspree.io) (or any form backend that accepts a
  `POST` with `FormData`), then add the env var in Vercel:
  `NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx`.
  Without it, the form falls back to opening a `mailto:` draft.
- **Email address**: `info@kymgl.com` is used in `components/Footer.tsx`,
  `components/ContactForm.tsx`, and `app/contact/page.tsx` — update if this
  changes.
- **Domain**: `siteUrl` in `app/layout.tsx` and `app/sitemap.ts` is set to
  `https://kymgl.com`. Point Vercel at that domain (or update these if a
  different domain is used).
- **Logo**: the header/footer use a lightweight inline SVG wordmark
  (`components/Logo.tsx`). Swap it for a real logo file if you have one.

## Tech notes

- Fonts (Inter + Sora) are self-hosted via `next/font/google` — no runtime
  requests to Google Fonts, no layout shift.
- No client-side JS beyond the mobile nav toggle and the contact form; every
  page is prerendered as static HTML.
- Color theme (navy/teal) lives in `tailwind.config.ts` — edit the `navy`
  and `teal` color scales to reskin the whole site.
