# INK & IRON — Vite + React SPA

Standard Vite + React + TanStack Router (client-side) build, ready for Vercel.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- `vercel.json` already includes the SPA rewrite for client-side routing.

## Structure
```
index.html              ← root entry, links /src/main.tsx
vercel.json             ← SPA rewrite for refresh-on-deeplink
src/
  main.tsx              ← React + TanStack Router bootstrap
  styles.css            ← Tailwind v4 + design tokens
  components/
    InkAndIron.tsx      ← landing page
    CustomCursor.tsx    ← needle-point cursor
    ui/                 ← shadcn/ui primitives
  assets/               ← hero + portfolio images
  lib/utils.ts
  hooks/use-mobile.tsx
```
