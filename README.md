# MAGALAS — Digital Solutions Agency Website

**"Technology Designed Around Your Business."** · **Build. Innovate. Grow.**

Built with Next.js 16 (App Router), TypeScript, GSAP, Lenis, Framer Motion, WebGL2, and Three.js.

## Brand System

| Token | Value | Usage |
| --- | --- | --- |
| `--ink` | `#172923` | Forest Ink primary surfaces & body text on ivory |
| `--ivory` | `#F5F4EF` | Warm Ivory canvas & reversed text on Forest Ink |
| `--lime` | `#B9E769` | Digital Lime primary CTAs & accent markers (fills/highlights only) |
| `--slate` | `#69766F` | Secondary metadata & borders |
| `--ink-88` | `#32413B` | Hover fill state on primary CTAs |
| `--hairline` | `rgba(23, 41, 35, .14)` | 1px structural dividers |

- **Typography:** `Manrope` (500–800) for display titles, section headings, navigation, buttons and metrics; `Inter` (400–600) for body copy and uppercase tracked captions (`+14%` tracking).
- **Supplied Logo Assets:** Located in `public/images/logo/` (`magalas-mark-ink.png`, `magalas-mark-ivory.png`, and `magalas-logo-source.png`), plus `app/icon.png`. Never redraw or apply drop-shadow/gradient effects.

## Setup & Commands

```bash
npm install
npm run dev       # Starts Next.js development server (http://localhost:3000)
npx tsc --noEmit  # Verifies strict TypeScript compilation
npm run build     # Builds production bundle
```

## Environment Variables

- `NEXT_PUBLIC_ENABLE_TESTIMONIALS` (`"false"` by default): Keeps client testimonials hidden behind the feature flag until real, verified client quotes are provided.
- `CONTACT_WEBHOOK_URL` (optional): HTTP endpoint where validated `POST /api/contact` project briefs are forwarded after honeypot and rate-limit checks.

## Bilingual Support (EN / SW)

- Client-side `EN | SW` toggle mounted in both the Mobile Navigation Overlay and the Footer, persisting preference in `localStorage` and syncing `<html lang>`.
- Native English and Tanzanian Swahili copy strings live in [`lib/i18n.ts`](./lib/i18n.ts).

## Key Routes

- `/` — Homepage
- `/websites` — Interactive website concepts & live concept customiser
- `/tools` — Motion & WebGL2 Shader Lab (`Text Motion`, `Shaders`, `Cursors`)
- `/inspiration` — Typography specimen, framed Heroes & Bento UI Wall
- `/work` & `/work/[slug]` — `JoyVite`, `Seating Management System`, `BMS`, and case studies with slide-over `DeviceMockup` previews
- `/services` & `/services/[slug]` — 4-pillar interactive spotlight, 6 divisions with mobile bottom sheet, and packages
- `/industries` & `/industries/[slug]` — 7-sector interactive solutions matcher
- `/about` — Studio Story, Foundation Triad, Principles & feature-flagged Testimonials
- `/contact` & `POST /api/contact` — Direct concierge contact desk with honeypot + per-IP rate limiting
