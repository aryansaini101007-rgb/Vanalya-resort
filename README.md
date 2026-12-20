# Vanalya Resort

Official website for **Vanalya Resort**, a private forest retreat bordering Rajaji National Park in Uttarakhand, India.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI Library:** React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Motion & Scrolling:** GSAP (ScrollTrigger), Lenis, CSS animations
- **Icons:** Lucide React & custom botanical/3D highlight artwork
- **Fonts:** `Cormorant Garamond` & `Plus Jakarta Sans` via `next/font/google`

## Features & Routes

- `/` — Homepage with `Vanalya` typing logo loader, landscape hero video + floating availability panel, 3D curved accommodation carousel, interactive Discover Vanalya section with sample review showcase & animated 3D resort highlights, connected 3-step forest journey, Experiences in the Wild asymmetrical gallery with dynamic gradients, immersive twilight section, interactive Guest Stories, and integrated landscape footer with oversized `VANALYA` wordmark.
- `/about` — Story, ethos, and official Vanalya crest
- `/accommodation` — Canopy Villas & Riverstone Pavilions
- `/experiences` — Forest drives, birdwatching, nature walks, forest dining, and stillness
- `/gallery` — Category-filtered visual journal with accessible native `<dialog>` lightbox
- `/location` — Rajaji National Park setting and arrival guide
- `/reservations` — Accessible stay-enquiry form with validation & WhatsApp/email dispatch preview (supports query-parameter prefill from the hero booking bar)
- `/contact` — Enquiry channels and hours
- `/privacy-policy` & `/terms` — Legal pages
- `/robots.txt` & `/sitemap.xml` — Dynamic SEO configuration

## Local Installation & Development

1. Clone the repository:
   ```bash
   git clone https://github.com/aryansaini101007-rgb/Vanalya-resort.git
   cd Vanalya-resort
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Optional variables:
   - `NEXT_PUBLIC_INDEXABLE`: Keep `"false"` for preview/staging (`noindex` + `robots.txt` disallow). Set to `"true"` for final production launch.
   - `NEXT_PUBLIC_SITE_URL`: Canonical base URL for metadata, Open Graph, and sitemap.
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` / `NEXT_PUBLIC_BOOKING_EMAIL`: Live reservation channels (when unset, `/reservations` runs in Demo Mode).

4. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

## Production Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Project Structure

- `src/app/` — App Router pages, metadata, `favicon.ico`, `icon.png`, `apple-icon.png`, `robots.ts`, `sitemap.ts`
- `src/components/` — Reusable layout, navbar, loader, hero, gallery, reservation form, and section components (`redesign/`, `v3/`, `atlas/`)
- `src/config/` — Centralised site settings (`site.ts`) and content/asset manifest (`content.ts`)
- `public/assets/` — Optimised videos (`hero-desktop.mp4`, `hero-mobile.mp4`), photography, transparent brand logos, botanical/wildlife engravings, and 3D highlight assets
- `public/images/` — Supporting legacy/source image paths

## Deployment & Portability

- Currently previewed on **Vercel** with no Vercel-only runtime dependencies (`@vercel/*` packages are not used).
- Fully portable to **Hostinger Node.js Web Hosting** (`npm run build` + `npm run start`).
