# SNAG DXB — Property Inspection Landing Page

A premium, luxury landing page for SNAG DXB, Dubai's property inspection experts. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide Icons.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
```

This produces a static export in the `out/` folder (see `next.config.mjs`), ready to deploy to any static host (Vercel, Netlify, S3/CloudFront, etc).

## Structure

- `app/` — root layout, global styles, page composition
- `components/` — one component per section (Navbar, Hero, Services, FAQ, etc.)
- `tailwind.config.ts` — brand palette (Navy #0A1E3F, Gold #F4B400), fonts, shadows, animations

## Customize

- **Contact details**: update phone/WhatsApp numbers and email in `components/Navbar.tsx`, `FloatingButtons.tsx`, `FinalCTA.tsx`, `Footer.tsx`.
- **Images**: replace the Unsplash placeholder URLs in `Hero.tsx`, `InspectionProcess.tsx`, `FinalCTA.tsx` with real photography.
- **Copy**: all section copy lives directly in each component file.
