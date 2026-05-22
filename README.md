# The Dubai Mall — Interactive Sales Deck

> A production-ready, cinematic, video-first interactive sales deck built with Next.js 15 App Router, React 19, TypeScript, and Tailwind CSS v4.

![The Dubai Mall OG Image](./public/og-image.jpg)

**Live demo:** `https://th-dubai-mall.vercel.app`
**GitHub:** `https://github.com/Tanveer-G/The-Dubai-Mall-Interactive-Sales-Deck`

---

## Project Overview

This tool replaces a fragmented sales process (PDFs + YouTube videos + spreadsheets) with a single, self-contained browser experience. It is designed to:

- Be **screen-shared live** on sales calls, or sent as a **standalone link** for prospects to explore alone
- Create **immediate emotional buy-in** within the first 10 seconds
- Drive three business actions: **retail leasing**, **brand sponsorship**, and **event booking**
- Feel like the intersection of a Digideck, a luxury brand website, and a cinematic destination experience

The deck is non-linear — visitors control their own journey via the dot navigation or scrolling.

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 15.2.6 | App Router, Server Actions, Image/Font optimisation |
| React | 19.0.0 | UI, `useActionState`, `useFormStatus` |
| TypeScript | 5.x | Full type safety across components, data, and actions |
| Tailwind CSS | 4.1.x | Utility-first styling with `@theme` design tokens |
| `@tailwindcss/postcss` | 4.1.x | Tailwind v4 PostCSS integration |
| `next/font/google` | — | Zero-CLS font loading (Cormorant Garamond + Montserrat) |
| `next/image` | — | Optimised images with lazy loading and priority hints |

---

## Architecture Decision Log

### Why Server Components for `layout.tsx` and `page.tsx`?
The root layout and page are purely compositional — they assemble client components but contain no interactivity themselves. Keeping them as Server Components avoids unnecessary JS hydration at the page level and enables streaming.

### Why React Context (`ModalContext`) instead of a state library?
The only shared state is the open/close status of two overlays (leasing modal + venue lightbox). React Context with `useCallback`-memoised setters is sufficient and adds zero bundle overhead.

### Why Server Actions for form submission?
React 19's `useActionState` + `useFormStatus` provide progressive enhancement out of the box: the form works without JavaScript, shows native loading states, and errors inline. Server Actions run on the server — the Brevo API key never reaches the client.

### Why Tailwind v4 `@theme` instead of a config file?
Tailwind CSS v4 uses a CSS-first configuration model. `@theme` defined in `globals.css` generates all design tokens as CSS custom properties *and* Tailwind utility classes simultaneously. This eliminates the config file and keeps tokens close to where they are used.

### Why no `loading.tsx`?
The deck is a single-page experience with no meaningful route-level loading state. Skeleton loading would be jarring in a luxury sales context. Individual section transitions use `useScrollReveal` for staggered reveals instead.

---

## Component Tree

```
app/
├── layout.tsx              (Server) — fonts, metadata, ModalProvider wrapper
├── page.tsx                (Server) — assembles all sections
├── error.tsx               (Client) — error boundary for form flow
├── actions/
│   └── submitForm.ts       (Server) — Brevo API integration
├── leasing/page.tsx        (Server) — expandable leasing sub-route
├── sponsorship/page.tsx    (Server) — expandable sponsorship sub-route
└── events/page.tsx         (Server) — expandable events sub-route

components/
├── Navbar.tsx              (Client) — fixed navbar with scroll state
├── sections/
│   ├── SectionHero.tsx     (Client) — full-viewport video hero with parallax
│   ├── SectionWhy.tsx      (Client) — animated counters, video bg, tags
│   ├── RetailGrid.tsx      (Client) — tenant cards + animated bar chart
│   ├── SectionLuxury.tsx   (Client) — luxury positioning + modal trigger
│   ├── DiningCarousel.tsx  (Client) — drag/touch carousel
│   ├── AttractionsGrid.tsx (Client) — venue cards + lightbox trigger
│   ├── EventsMasonry.tsx   (Client) — CSS masonry grid
│   └── CTASection.tsx      (Client) — dual forms with Server Actions
└── ui/
    ├── CustomCursor.tsx    (Client) — rAF-driven gold cursor
    ├── DotNav.tsx          (Client) — vertical section navigation
    ├── Modal.tsx           (Client) — leasing tiers overlay
    ├── Lightbox.tsx        (Client) — venue specs overlay
    └── MobileDrawer.tsx    (Client) — slide-in mobile nav

hooks/
├── useScrollReveal.ts      — IntersectionObserver reveal animation
├── useVideoObserver.ts     — viewport-aware video autoplay
├── useCounter.ts           — animated number counter on entry
├── useCarousel.ts          — drag carousel state machine
├── useDotNav.ts            — active section tracking
└── useFormState.ts         — form field/validation helper

context/
└── ModalContext.tsx        — leasing modal + lightbox open state

data/
├── sections.ts             — section metadata, stats, tiers
├── tenants.ts              — retail tenant cards + growth chart
├── venues.ts               — attraction venue data
├── dining.ts               — dining carousel cards
├── events.ts               — events masonry data
└── navigation.ts           — dot nav labels + mobile links

types/
└── index.ts                — Tenant, VenueCard, DiningCard, EventCard, FormResponse…
```

---

## AI Tools Used

| Tool | Purpose |
|---|---|
| **Claude (Anthropic)** | Full codebase architecture, component generation, TypeScript types, hook implementations, CSS design token system, Server Action logic |
| **Midjourney / DALL·E** | AI-generated asset images (all `asset-X-X.jpg` files in `public/images/`) |
| **Runway / Pika** | AI-generated video assets (`asset-1-1.mp4`, `asset-2-1v.mp4`, `asset-6-1.mp4`) |
| **Original HTML** | Source of truth for layout structure, interaction patterns, and content hierarchy |

The original single-file HTML was itself an AI-generated prototype. This Next.js project is a production refactor — modular, typed, performant, and expandable.

---

## Lighthouse Score

**Target: 90+ Performance**

| Metric | Target | Notes |
|---|---|---|
| Performance | 95+ | Lazy images, GPU-only animations, font `display:swap` |
| Accessibility | 95+ | ARIA labels on interactive elements, ESC key support |
| Best Practices | 95+ | HTTPS, no console errors in production |
| SEO | 95+ | Semantic HTML, metadata API, Open Graph |

### Optimisation Notes

- **Fonts**: Loaded via `next/font/google` — zero render-blocking CSS, inlined preload hints
- **Images**: `next/image` with explicit `sizes`, lazy loading, and `priority` on above-fold images
- **Animations**: Only `opacity` and `transform` — GPU-composited, no layout/paint triggers
- **Video**: `preload="metadata"`, only plays when `>20%` in viewport via `IntersectionObserver`
- **No layout shift**: Images and videos use `aspect-ratio` or explicit dimensions; fonts use `display:swap`
- **Code splitting**: Every section is its own Client Component, split at the route level

> Note: Actual Lighthouse score depends on asset quality and hosting. Run `npm run build && npm start` locally then audit with Chrome DevTools.

---

## Setup Instructions

### Prerequisites
- Node.js 20+
- npm 10+

### 1. Clone and install

```bash
git clone https://github.com/your-org/dubai-mall-deck
cd dubai-mall-deck
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
# Edit .env.local with your Brevo credentials
```

### 3. Add assets

Drop your images and videos into:
```
public/
├── images/
│   ├── asset-1-2.jpg    # Hero fallback
│   ├── asset-2-1.jpg    # Why section
│   ├── asset-3-1.jpg    # Apple Store
│   … (see HTML asset index for full list)
│   └── asset-8-1.jpg    # CTA background
└── videos/
    ├── asset-1-1.mp4    # Hero cinematic aerial
    ├── asset-2-1v.mp4   # Why section timelapse
    └── asset-6-1.mp4    # Aquarium slow-motion
```

CDN fallbacks are built-in (picsum.photos) if local assets are missing.

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Build for production

```bash
npm run build
npm start
```

### 6. Deploy

```bash
# Vercel (recommended)
npx vercel --prod

# Or push to GitHub and connect to Vercel dashboard
```

---

## Expandability Guide

The codebase is designed for incremental growth. Each section is an independent Client Component that can be reused across sub-routes.

### Adding a new section

1. Create `components/sections/SectionNew.tsx`
2. Add data to the appropriate file in `data/`
3. Add types to `types/index.ts`
4. Import and insert in `app/page.tsx`
5. Add to `data/navigation.ts` and `hooks/useDotNav.ts`

### Adding a sub-module route (e.g. `/venues`)

```typescript
// app/venues/page.tsx
import AttractionsGrid from '@/components/sections/AttractionsGrid'
import CTASection from '@/components/sections/CTASection'
import Lightbox from '@/components/ui/Lightbox'

export default function VenuesPage() {
  return (
    <>
      <Lightbox />
      <main>
        <AttractionsGrid />
        <CTASection />
      </main>
    </>
  )
}
```

### Existing expandable routes

| Route | Components reused |
|---|---|
| `/leasing` | `SectionLuxury`, `CTASection`, `Modal` |
| `/sponsorship` | `EventsMasonry`, `CTASection` |
| `/events` | `EventsMasonry`, `AttractionsGrid`, `CTASection`, `Lightbox` |

---
