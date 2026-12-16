# Business consulting Website

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/mkbousnina-3065s-projects/v0-business-consulting-website)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/npHGFd14hpG)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Deployment

Your project is live at:

**[https://vercel.com/mkbousnina-3065s-projects/v0-business-consulting-website](https://vercel.com/mkbousnina-3065s-projects/v0-business-consulting-website)**

## Build your app

Continue building your app on:

**[https://v0.app/chat/npHGFd14hpG](https://v0.app/chat/npHGFd14hpG)**

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository

## Homepage design (Locomotive Scroll style)

The homepage (`app/page.tsx`) is a port of the [Locomotive Scroll](https://scroll.locomotive.ca/) landing page
(MIT, © Locomotive Inc., source: `packages/landing` in `locomotivemtl/locomotive-scroll`), restyled for AIBC.

| File | What it is |
| --- | --- |
| `components/landing/i18n/fr.ts`, `en.ts`, `de.ts` | All site text, one file per language (edit copy here; keep the same structure in all three) |
| `components/landing/content.ts` | Values shared by all languages (email, page links) |
| `components/landing/aibc-landing.tsx` | Homepage markup, same structure/class names as the Locomotive site |
| `components/landing/kit.tsx` | Shared pieces for every page: header + mobile menu, footer, hero, blocks, steps, images |
| `components/pages/*.tsx` | Inner pages (IA & Data, Cloud, Web & Cloud, Études de cas, Blog, Consultation) built from the kit |
| `app/landing-pages.css` | Styles for the navigation and inner-page blocks |
| `components/landing/use-loco-app.ts` | Smooth scroll (locomotive-scroll v5), header colour switching, text fade-in, rail marquee, hover shuffle, footer scramble (gsap) |
| `app/landing.css` | Locomotive's compiled CSS, recoloured and scoped to `.loco` so other pages are untouched |
| `public/loco/sprite.svg` | Shapes and icons, including the AIBC "I" mark |
| `app/fonts/` | Inter Tight + Bricolage Grotesque (SIL OFL), free stand-ins for Locomotive's paid fonts |

Palette: logo red `#FF3131` (replaces Locomotive blue), white, black; logo blue `#38B6FF` only as a small accent.

Run locally: `pnpm install && pnpm dev`, then open http://localhost:3000.

### Languages (FR / EN / DE)

The address decides the language: French at the root (`/apps`), English under `/en` (`/en/apps`), German under `/de`.
Each version is rendered on the server, so search engines index all three. The FR · EN · DE switch (header and
phone menu) moves to the same page in the other language; internal links keep the current language
(`components/landing/kit.tsx` → `Link`). Routes for `/en` and `/de` live in `app/[lang]/` and reuse the same page components.
Old `?lang=en` links redirect to the matching address.

### Apps on demand (`/apps`)

`/apps` presents the on-demand app offer: clients pick apps, AIBC delivers a dedicated server with the apps installed
(one-click templates), domain/DNS, SSL, firewall, backups and 24/7 operation by engineers and AI agents.
Each category has its own page at `/apps/<category>` (erp, ecommerce, crm, ai, automation, collaboration, analytics,
learning, websites, security). The catalogue lives in `components/landing/apps.ts`; every app listed there has a
one-click deployment template (`template` field = template name on the deployment platform).
The footer links and the contact form's app picker are built from the same list.
`/consultation?pack=erp#formulaire` pre-selects a category's apps in the form; `?apps=Odoo,n8n` pre-selects single apps.

### Icons and share previews

- Browser/app icons: `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png` (from the square logo), plus `app/manifest.ts`.
- Each page has its own title, description and 1200×630 share image (`public/og/<page>.png`), wired through
  `components/landing/seo.ts`. To regenerate after changing texts:
  `node scripts/build-og-pages.mjs && python3 scripts/make-og-images.py` (needs `pip install pillow cairocffi fonttools brotli`).

### Search engines (SEO)

- `app/sitemap.ts` → `/sitemap.xml` (all pages), `app/robots.ts` → `/robots.txt`
- `components/landing/structured-data.tsx`: schema.org data — Organization + WebSite on every page,
  WebPage + breadcrumb trail on every inner page, Service on service and app-category pages
- Google Search Console verification: add the environment variable `GOOGLE_SITE_VERIFICATION`
  (the code from Google's "HTML tag" method) in Vercel, then redeploy

### Blog articles

Articles live in `components/landing/articles.ts` (FR / EN / DE), served at `/blog/<slug>`, `/en/blog/<slug>`, `/de/blog/<slug>`.
After adding or editing one, rebuild titles and share images: `node scripts/build-og-pages.mjs && python3 scripts/make-og-images.py`.

### Visit statistics

Vercel Analytics is included (`<Analytics />` in `app/layout.tsx`). Turn it on in the Vercel dashboard → project → Analytics.
