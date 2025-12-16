# Ekaiva Bakehouse Web

Premium, mobile-first React + TypeScript experience for Ekaiva Bakehouse (Bhubaneswar). Soft lilac, warm whites, airy storytelling-first layout with frictionless enquiry flows.

## Stack

- React 19 + TypeScript (Vite)
- Tailwind CSS (brand tokens, grain texture), Framer Motion, Radix UI
- React Router, React Hook Form + Zod, sonner toasts
- Testing: Vitest + Testing Library
- Icons: lucide-react

## Getting started

```bash
npm install --legacy-peer-deps
npm run dev
```

Open http://localhost:5173.

## Scripts

- `npm run dev` – start Vite dev server
- `npm run build` – type-check + production build
- `npm run test` – Vitest + jsdom
- `npm run lint` – ESLint

## Structure

```
src/
  app/            # App shell, router, providers
  components/     # UI primitives, layout, SEO/reveal utilities
  features/       # Enquiry modal, menu grid/sheet, gallery lightbox
  pages/          # Home, Menu, Visit, Gallery, NotFound
  data/           # Local JSON-like seed data (menu, gallery, site)
  styles/         # Tailwind + theme tokens
  types/, utils/  # Shared typing and helpers
  tests/          # Unit tests for UI + flows
```

## Theming & UX

- Warm white background `#f6f1eb`, soft lilac primary `#c8b5ff`, charcoal text.
- Serif headings (Playfair Display) + Inter body.
- Rounded 12–20px, soft shadows, subtle grain utility (`grain` class).
- Micro-interactions: reveal on scroll, hover lift, animated modals/sheets.
- Sticky header, sticky category tabs on Menu, sticky mobile action bar.

## Features

- Home storytelling: hero, story highlights, signature picks carousel, experience cards, testimonials, visit teaser.
- Menu: sticky category tabs, filters (eggless/bestseller/new), menu cards with prices, Radix sheet for item details (allergens, pairing, available in-store note).
- Visit/Studio: address/map/call buttons, hours, studio blurb, FAQ accordion, enquiry form with Zod validation + success toast.
- Gallery: masonry grid, category filter, lightbox viewer with tags.
- Global enquiry modal: multi-type (Cake/Bulk/General) dynamic fields, animated sheet, success state with WhatsApp/Call CTAs.
- SEO per page via `SEO` component, ScrollToTop, ErrorBoundary fallback.

## Accessibility & performance

- Focus rings, aria labels, keyboard-friendly modals and accordions.
- Responsive images with lazy loading placeholders.
- Mobile safe-area padding for bottom bar.
- Prefers-reduced-motion friendly animations via framer-motion configs.

## Replacing placeholders

- Place your brand assets in `public/brand/`:
  - `logo.png` (header/footer wordmark)
  - `banner.png` (home hero / brand banner)
- The app will automatically pick them up; no code changes needed once files are added.

- Images: swap Unsplash URLs in `src/data/menu.ts`, `src/data/gallery.ts`, and hero/signature assets in `src/pages/Home`.
- Copy: edit `siteInfo` in `src/data/site.ts` for address, phone, social, FAQs, testimonials, hours.
- Branding: tweak Tailwind tokens in `tailwind.config.js` and `src/styles/theme.css`.

## Testing

```bash
npm run test
```

Includes coverage for button variants, enquiry validation/success, menu filters, menu item sheet, and gallery lightbox interactions.
