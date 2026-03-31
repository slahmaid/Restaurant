# Mercato Restaurant Website

A premium single-location restaurant marketing website built with React + TypeScript + Vite.

## Included in this build

- Conversion-focused Home page (hero, highlights, trust, CTAs)
- Menu experience with tabs (`lunch`, `dinner`, `drinks`, `seasonal`), dietary badges, and optional PDF fallback
- Reservation flow via third-party provider (OpenTable / Resy / Tock / SevenRooms), deep-link + optional embed
- Visit page (location, hours, parking, transit, contact)
- About / chef story page
- Private dining / catering / events page
- Careers page
- Accessibility statement and Privacy policy pages
- Sticky mobile action bar (Reserve / Call / Directions)
- LocalBusiness structured data (JSON-LD)
- Route-level code splitting and custom 404 page

## Tech stack

- React 19 + TypeScript
- React Router
- Vite
- CSS modules-by-page pattern (plain CSS files)

## Key editable content files

- `src/config/venue.ts` - address, hours, phone, email, maps link
- `src/config/reservations.ts` - reservation provider + booking URLs/embed
- `src/components/menu/menuData.ts` - menu tabs/items, dietary tags, PDF URL
- `src/content/about.ts` - chef story
- `src/content/events.ts` - events packages/process
- `src/content/careers.ts` - open roles and hiring copy
- `src/content/legal.ts` - accessibility/privacy text

## Menu PDF fallback

By default, menus are HTML-first and no PDF link is shown.

To enable a downloadable PDF:

1. Put your file in `public/menus/` (example: `public/menus/mercato-dinner.pdf`)
2. Set `MENU_PDF_URL` in `src/components/menu/menuData.ts`:

```ts
export const MENU_PDF_URL = '/menus/mercato-dinner.pdf'
```

## Run locally

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Launch checklist (what makes this feel truly "$10k")

- Replace all stock photos with licensed/professional assets
- Paste live reservation links/embed from your provider dashboard
- Replace demo phone/email/address/hours with real venue details
- Add analytics + Search Console + conversion events (reserve/call/directions)
- Verify mobile performance and Core Web Vitals
- Validate accessibility with keyboard + screen reader passes
- Have legal copy reviewed by counsel
- Verify all external links and metadata before go-live

## Out of scope by default (typically separate projects)

- Full online ordering + payment + kitchen ticketing + loyalty stack
- Multi-location enterprise workflows
- Ongoing monthly SEO / ads / social / content retainers