# fanghaiz.top

> **不满是向上的车轮。**
> *Discontent is the wheel that turns us upward.*

Personal homepage, multi-subdomain directory, and Markdown blog for `fanghaiz.top`, built with **Astro** and deployed on **Cloudflare Pages**.

## Structure

- `src/data/site.ts` — Single source of truth for personal profile, optional social links, About/Now items, track lines, and projects.
- `src/content/posts/` — Markdown articles (supports GFM tables, Shiki syntax highlighting, automatic TOC, and bundled offline KaTeX math).
- `src/components/CartographicCanvas.astro` — Custom vector city road & topographic contour trajectory artwork.
- `public/_headers` — Cloudflare Pages security headers (`CSP`, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`).

## Commands

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build static output to ./dist
npm run preview  # Preview ./dist locally
```

## Deployment (Cloudflare Pages)

- **Framework preset**: `Astro`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
