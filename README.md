# Asad Mujeeb — Portfolio

Next.js 16 + React 19 + three.js. Deploys to Vercel with zero config.

## Highlights
- Interactive 3D data field in the hero (raw data → segments → trend → funnel), drag to rotate, scroll and mouse parallax
- 3D tool sphere, glare-tilt cards, count-up results, scroll progress bar
- Conversion-first: Hire me / resume above the fold, mobile action dock (Email, WhatsApp, Resume), contact form with mailto fallback
- Mobile-first, keyboard accessible, respects `prefers-reduced-motion`, 3D degrades gracefully without WebGL
- SEO: metadata, Open Graph image, JSON-LD, sitemap, robots; old Flask URLs redirect to the new sections

## Develop
```bash
npm ci
npm run dev
```
All content lives in `lib/data.ts`.

## Deploy on Vercel
No environment variables are needed.
1. Import this repo in Vercel (Next.js and Node 22 are auto-detected).
2. Deploy.

**Contact form:** messages are emailed to the address in `lib/data.ts` through FormSubmit. The first
submission after going live sends an activation email to that inbox. Click the confirm link once, and every
later message arrives normally.

Build: `npm run build` · Start: `npm start`
