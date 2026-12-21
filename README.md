# Vanalya Resort

Website for **Vanalya Resort**, a private forest retreat in Village Bukandi, 1.5 km from Vindhya Wasini Temple, Rajaji National Park, Rishikesh, Uttarakhand – 246121, India.

## Technology Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI:** React 19, TypeScript (strict mode), Tailwind CSS v4
- **Motion:** GSAP (ScrollTrigger), Lenis smooth scroll, native CSS transitions
- **Icons:** Lucide React
- **Package Manager:** `npm` (Node.js 20+ recommended; tested on Node 24)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start local development server |
| `npm run build` | Build optimized production bundle |
| `npm run start` | Run production server locally |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Run strict TypeScript check |

## Environment Configuration

Copy `.env.example` to `.env.local` if you need to override defaults.

| Variable | Description |
| :--- | :--- |
| `NEXT_PUBLIC_INDEXABLE` | Set to `"true"` only for the final production domain (`"false"` keeps preview `noindex` + `robots.txt` disallow) |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL for `metadataBase`, `sitemap.xml`, `robots.txt`, and JSON-LD |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Primary WhatsApp number in digits (defaults to `918449999991`) |
| `NEXT_PUBLIC_PHONE_DISPLAY` | Primary display phone (defaults to `+91 84499 99991`) |
| `NEXT_PUBLIC_ALTERNATE_PHONE` | Alternate phone in digits (defaults to `919837288865`) |
| `NEXT_PUBLIC_ALTERNATE_PHONE_DISPLAY` | Alternate display phone (defaults to `+91 98372 88865`) |
| `NEXT_PUBLIC_BOOKING_EMAIL` | Optional official resort email (hidden gracefully when unset) |

## Key Architecture

- **Single source of truth:** `src/config/site.ts` (official business name, address, phone numbers, check-in/check-out `12:00 PM (Noon)`, SEO URL config)
- **Approved resort photography:** `public/assets/images/resort/` (79 unique owner-provided WebP images)
- **Hero videos:** `public/assets/videos/hero-desktop.mp4` and `hero-mobile.mp4` (with `public/assets/photography/hero-resort-poster.jpg`)
- **Two-step reservation modal:** `src/components/reservation/` — shared React portal modal opened by booking CTAs sitewide (in-memory draft, custom India-timezone calendar, guest counters, background scroll lock + Lenis pause, exact scroll restoration). Direct visits to `/reservations` reuse the same two-step card inline.
- **WhatsApp integration:** `src/lib/whatsapp.ts` — centralized URL & message builder targeting `https://wa.me/918449999991` with single-navigation handling (preventing duplicate WhatsApp drafts).
- **Legal pages:** `/privacy-policy` and `/terms` rendered as server components with sticky desktop TOC and collapsible mobile contents.

## Routes

`/`, `/about`, `/accommodation`, `/experiences`, `/gallery`, `/location`, `/reservations`, `/contact`, `/privacy-policy`, `/terms`, `/robots.txt`, `/sitemap.xml`

## Deployment Notes

- **Vercel Preview:** Uses standard Next.js build (`npm run build`). Keep `NEXT_PUBLIC_INDEXABLE="false"` on preview URLs so they do not compete with the future custom domain.
- **Hostinger:** Requires Node.js hosting support for Next.js App Router (including image optimization and response security headers defined in `next.config.ts`). Verify the chosen Hostinger plan supports Node.js apps before cutover.
