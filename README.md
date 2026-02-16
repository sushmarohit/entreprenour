# The Life Of An Entrepreneur – Landing Page

Mobile-first, high-converting landing page for a skills-based program. Built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, i18next, and Razorpay (test mode).

## Tech Stack

- **React 19** + **Vite 7** + **TypeScript**
- **Tailwind CSS v4** (utility-first, `@tailwindcss/vite`)
- **Framer Motion** (animations, reduced-motion aware)
- **i18next** (English + Hindi, persisted)
- **Zustand** (theme, language, payment modal state, persisted)
- **React Router** (ready for more routes)
- **Razorpay** (test environment integration)

## Getting Started

### Prerequisites

- Node.js **20.19+** or **22.12+** (see [Vite requirements](https://vite.dev/guide/))
- npm / yarn / pnpm

### Install & run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build

```bash
npm run build
npm run preview   # preview production build
```

### Tests

```bash
npm run test      # if Vitest is added to package.json
```

## Environment Variables

Copy `.env.example` to `.env` and set:

| Variable | Description |
|----------|-------------|
| `VITE_RAZORPAY_KEY_ID` | Razorpay **test** key ID from [Dashboard → API Keys](https://dashboard.razorpay.com/app/keys). Never commit `.env` or expose the secret key in the frontend. |
| `VITE_GROQ_API_KEY` | Optional. [Groq](https://console.groq.com) free-tier API key for **AI-generated roadmaps**. If unset, predefined roadmaps (Sales, Public Speaking, Marketing, etc.) are used. |

Production: create orders and verify Razorpay signatures on your **backend** only.

## Features

- **Sections:** Hero, Problem, Skills, Real Skills, Pricing (Learner’s + Master’s), Monthly Qualification, Differentiator, Results, Final CTA, Footer
- **Theme:** Black + Gold; dark/light toggle with `localStorage` persistence
- **i18n:** English (default) and Hindi; language switcher; persisted
- **Payments:** Razorpay test mode; dynamic pricing; success/failure handling; duplicate-payment guard
- **Animations:** Hero fade/slide, section reveal on scroll, pricing card hover, CTA pulse; respects `prefers-reduced-motion`
- **Mobile:** Sticky bottom CTA, scroll-to-top, responsive layout (320px–1440px)
- **A11y:** Semantic HTML, ARIA, keyboard nav, focus states, contrast-friendly

## Deployment (Vercel / Netlify)

1. Connect the repo to Vercel or Netlify.
2. Set **build command:** `npm run build`
3. Set **output directory:** `dist`
4. Add **environment variables** in the dashboard (e.g. `VITE_RAZORPAY_KEY_ID` for test).
5. Optional: add `vercel.json` or `netlify.toml` for redirects/headers.

### SEO

- Meta description and theme-color are in `index.html`.
- OpenGraph tags are present; add a real `og-image.png` in `public/` for social previews.

## Project Structure (high level)

```
src/
  components/   layout (Header, Footer, ScrollToTop, StickyCta)
               sections (Hero, Problem, Skills, Pricing, …)
               ui (SectionReveal)
               payment (PaymentModal)
  hooks/        useThemeSync, useRazorpayPayment
  i18n/         config + locales (en, hi)
  pages/        Landing
  store/        useAppStore (Zustand)
  types/        shared types
  utils/        razorpay helpers
  test/         setup + specs
```

## License

Private. All rights reserved.
