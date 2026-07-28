# TowHold

Roadside Help When You Need It Most — emergency bike/scooter roadside
assistance landing page for Perumbakkam, Sholinganallur, Semmancheri,
Navalur, Medavakkam and OMR, Chennai.

No backend, no database, no login. The rider selects the issue, shares
GPS location, and TowHold generates a prefilled WhatsApp message to the
dispatch number.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before deploying

1. Open `lib/whatsapp.ts` and replace `DISPATCH_WHATSAPP_NUMBER` with your
   real WhatsApp Business number in international format (digits only, no
   `+`), e.g. `91XXXXXXXXXX`.
2. Update `SITE_URL` in `app/layout.tsx`, and the URLs in `app/robots.ts`
   and `app/sitemap.ts`, to your production domain.
3. Optionally add a real `favicon.ico` / OpenGraph image under `app/` or
   `public/`.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (hero entrance only)
- Lucide React icons
- Browser Geolocation API
- BigDataCloud reverse geocoding (free, no API key) for the "Area" field,
  with graceful fallback if it fails or is blocked

## Folder structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Home page (Navbar + SosFlow + Footer)
  globals.css
  robots.ts
  sitemap.ts
  favicon.svg
  success/
    page.tsx         Post-redirect confirmation screen
components/
  Navbar.tsx
  Hero.tsx
  ServiceSelection.tsx
  BikeModelInput.tsx
  LocationSection.tsx
  SosButton.tsx
  Footer.tsx
  SosFlow.tsx         Client component: owns form state + validation
lib/
  types.ts
  services.ts
  whatsapp.ts         Message + wa.me link builder
  geocode.ts          Reverse geocoding helper
```
