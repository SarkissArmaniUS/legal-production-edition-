# Atlas Law Group — Multilingual Law-Firm Website (Demo)

A production-style marketing website for a law firm in **English, German and French**, built with **Next.js, TypeScript, Tailwind CSS and GSAP**.

> **Demo project.** "Atlas Law Group" is a fictional firm, not a real law practice. All names, phone numbers, addresses, e-mails, reviews, statistics and case results are fictional placeholders and are marked as sample data on the site. This website does not provide legal services or legal advice.

## Why this is a separate clone

This repository is an anonymised clone of a production website I built for a law firm ([orden.in.ua](https://orden.in.ua)).

The original project belongs to the client and contains real names, contact details, case information and advertising identifiers, so its source code cannot be published. To be able to show my work, I created this separate demo:

- the structure and content were rewritten with fictional data and a different brand;
- no client, case or confidential information is included, and no real tracking IDs are used;
- German and French versions were added to demonstrate multilingual routing and SEO;
- it is published with the permission of the law firm, for portfolio and evaluation purposes.

## Legal and compliance notes

The site was built with the legal side of a law-firm website in mind:

- **Clear labelling.** Every page carries a visible notice that this is a fictional demo, and statistics, cases and reviews are labelled as sample data, so nobody can mistake it for a real practice or real client results.
- **No confidential data.** No real clients, cases, contacts or credentials are in the code or in the git history.
- **Consent-based tracking.** Google Ads tracking is off by default and activates only when the environment variables are set; the cookie banner updates Google Consent Mode.
- **Privacy policy.** Available in all three languages as a generic GDPR-style sample (controller, legal bases, recipients, retention, data-subject rights). It is a template, not legal advice, and must be replaced by a policy reviewed by a qualified lawyer before real use.
- **Not indexed.** Search engines are blocked by default (`NEXT_PUBLIC_INDEXABLE`), so the fictional firm does not appear in search results.
- **Team page.** Uses placeholder profiles only.

## Features

- Landing page: hero, services, audience, process, cases, trust, reviews, contact form.
- Service pages and a team page with an org chart.
- Three languages: English at `/`, German at `/de`, French at `/fr` (`/team`, `/services/<slug>`), language switcher, `hreflang` alternates and a multilingual sitemap.
- Privacy policy and thank-you page in all three languages.
- Lead form with server-side validation (Zod), honeypot and rate limiting; notifications via Telegram bot and e-mail (Resend).
- Cookie banner and Google Consent Mode defaults.
- Optional Google Ads tracking: form-submission conversion on the thank-you page and site-wide click conversions for phone and messenger links.
- SEO: metadata, canonical URLs, JSON-LD (`LegalService`, `Service`, `BreadcrumbList`), robots, sitemap.
- Scroll animations with GSAP, with `prefers-reduced-motion` support.

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS, GSAP, Zod, Resend, deployed on Vercel.

## Getting started

```bash
npm install
cp example.env .env.local   # fill in only what you need
npm run dev
```

## Configuration

Copy `example.env` to `.env.local`. Leave the advertising variables empty to disable tracking.

| Variable | Purpose |
| --- | --- |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Lead notifications to Telegram |
| `RESEND_API_KEY`, `LEAD_EMAIL_FROM` | Lead notifications by e-mail |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Google tag ID (`AW-0000000000`) |
| `NEXT_PUBLIC_ADS_LEAD_LABEL` | Conversion label for the form submission |
| `NEXT_PUBLIC_ADS_PHONE_LABEL` | Conversion label for phone clicks |
| `NEXT_PUBLIC_ADS_MESSENGER_LABEL` | Conversion label for Telegram / Viber / WhatsApp clicks |
| `NEXT_PUBLIC_SITE_URL` | Public site URL |
| `NEXT_PUBLIC_INDEXABLE` | Keep `false` for the demo (no indexing, empty sitemap); `true` only for a real site |

## Project structure

- `src/app` — routes for English (root), `/de` and `/fr`
- `src/components` — sections, pages (`HomeView`, `ServiceView`, `TeamView`, `LegalViews`) and UI
- `src/lib/content*.ts` — copy and contact data per language; `ui.ts` — interface strings
- `src/lib/i18n.ts`, `seo.ts`, `privacy.ts` — language helpers, SEO helpers, privacy policy texts

## Permission and usage

Published for portfolio and evaluation purposes with the consent of the law firm. The code and content may be viewed (for example by prospective employers or clients). Copying, redistribution or commercial reuse requires the author's prior written permission. See [LICENSE](./LICENSE).
