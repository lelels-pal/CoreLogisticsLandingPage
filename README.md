# CoreLogistics Landing Page

Standalone marketing site for **CoreLogistics** (Control Tower, Gate & Yard, Warehouse Floor, and Driver Cab), ready for Vercel deployment.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run typecheck
npm run build
```

## Vercel & Custom Domain Setup

1. Import this repository in Vercel (framework preset: **Vite**, build command: `npm run build`, output directory: `dist`).
2. Add your custom domain under **Project Settings → Domains**.
3. Optionally set `VITE_SITE_URL=https://yourdomain.com` in **Project Settings → Environment Variables** so `index.html`, `robots.txt`, `sitemap.xml`, and `llms.txt` resolve canonical URLs to your domain.
