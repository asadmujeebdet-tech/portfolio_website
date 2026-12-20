# Asad Mujeeb — Portfolio

Next.js 16 + React 19 + three.js. Deploys to Vercel with zero config.

## Highlights
- Hero with a 3D animated bar chart (three.js) that rises and draws a trend line; falls back to a static chart without WebGL and respects reduced motion
- Dark, recruiter-friendly design: every section shares one aligned two-column layout; works from phones to wide desktops
- Conversion-first: Hire me / resume above the fold, mobile action dock (Email, WhatsApp, Resume), contact form with mailto fallback
- Key projects, skills, experience with company logos, volunteer section with posters and photos, awards and certificates
- SEO: metadata, Open Graph image, JSON-LD, sitemap, robots; old Flask URLs redirect to the new sections

## Quality
- Lighthouse (production build): Accessibility, Best Practices and SEO 100 on mobile and desktop; Performance 100 desktop, about 90 mobile
- Security headers set in `next.config.mjs`: CSP, HSTS, X-Frame-Options, Permissions-Policy. If you add a third-party script or service, allow its host in the CSP there
- ESLint and TypeScript run in CI (`.github/workflows/ci.yml`) on every push

## Develop
```bash
npm ci
npm run dev      # local
npm run lint     # ESLint
npm run typecheck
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
