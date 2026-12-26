# Omonigho Kenneth Jimmy — kenjimmy.xyz

> Personal portfolio, resume, and technical writing ("Shelf") for **Omonigho Kenneth Jimmy** (a.k.a. **Glitzyken**), a backend-heavy Product Engineer based in Lagos, Nigeria — live at [kenjimmy.xyz](https://kenjimmy.xyz/).

Rebuilt from scratch in **v2** on Nuxt 4 while preserving the v1 visual design, with cleaner architecture, accessible motion, and full technical SEO.

## Tech Stack

- **Framework & Language:** Nuxt 4, Vue 3, TypeScript, pnpm
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion:** GSAP (`ScrollTrigger`, `SplitText`) and Lenis smooth scrolling — plugins registered in a client plugin, animations reverted on unmount, and `prefers-reduced-motion` respected throughout
- **Content:** Nuxt Content v3 (`@nuxt/content`) with Markdown posts in `content/shelf/` and Shiki syntax highlighting (no external CMS)
- **Media, Fonts & Theme:** Nuxt Image (`@nuxt/image` with IPX WebP optimization), Nuxt Fonts (`@nuxt/fonts` self-hosted Latin Roboto), `@nuxtjs/color-mode` (light default with persisted preference)
- **Testing & Linting:** Vitest (`happy-dom`, unit tests only) and ESLint (`@nuxt/eslint`)

## Routes

| Route | Description |
| --- | --- |
| `/` | Hero, My Top Skills (scroll-assembled illustration on desktop), About / README, My Works, Keep In Touch (email, Cal.com booking, socials) |
| `/portfolio/` | Web Applications, Open Source (including the unofficial `mca-nodejs-sdk`), and Native Applications with project descriptions |
| `/resume/` | Summary, Download Resume PDF button (`/resume.pdf`), experience timeline, and "Tech I Use" stack logos |
| `/shelf/` | Technical articles index |
| `/shelf/[slug]/` | Individual article with author metadata, tags, cover image, and syntax-highlighted Markdown |
| `/shelf/topics/[slug]/` | Articles filtered by kebab-case tag slug (e.g. `/shelf/topics/node-js/`) |
| `/sitemap.xml` | Generated XML sitemap with canonical trailing-slash URLs |
| `/rss.xml` | Generated RSS 2.0 feed for the shelf |
| `/robots.txt` | Crawler rules referencing the sitemap |
| `/404.html` | Prerendered 404 page (`noindex, nofollow`) served via `public/_redirects` on Netlify |

## Features

- **Static generation (`pnpm generate`):** Prerendered to `.output/public` for static hosting on Netlify with security headers (`public/_headers`) and SPA-free 404 handling (`public/_redirects`).
- **Technical SEO & link previews:** Unique titles and meta descriptions, canonical URLs on `https://kenjimmy.xyz/` with consistent trailing slashes, Open Graph and Twitter `summary_large_image` tags, `lang="en"`, RSS autodiscovery, and JSON-LD structured data (`Person`, `WebSite`, `ProfilePage`, `CollectionPage`, `Blog`, `BlogPosting`, `BreadcrumbList`).
- **Responsive & accessible:** Mobile navigation drawer, keyboard-accessible cards and buttons, semantic heading order, WCAG-checked contrast, and descriptive alt text/ARIA labels.
- **Dark & light mode:** Defaults to light mode and persists the visitor's choice across loads.

## Project Structure

```text
app/
  assets/css/        Tailwind v4 theme tokens, prose styles, transitions
  components/        UI chrome, cards, icons, home sections, ErrorView, ProseImg
  composables/       useReducedMotion, useSectionReveal, useToast
  data/              site, projects, experience, and tech brand metadata
  layouts/           Default card layout with header, left social rail, footer
  pages/             File-based routes including shelf/, topics/, and 404.vue
  plugins/           gsap.client.ts and lenis.client.ts
  utils/             Date formatting, SEO meta, JSON-LD builders, tag re-exports
content/shelf/       Markdown articles managed with Nuxt Content v3
public/              Static assets, og-image.png, robots.txt, _headers, _redirects, app-ads.txt
server/routes/       Nitro routes for sitemap.xml and rss.xml
shared/utils/        Framework-agnostic URL, tag, and XML feed/sitemap helpers
tests/unit/          Vitest unit tests for data, dates, tags, SEO, JSON-LD, and feeds
docs/                Project brief, content review, and v1 reference material
```

## Development

Requires **Node.js** and **pnpm**.

```bash
# Install dependencies
pnpm install

# Start the local dev server
pnpm dev

# Run unit tests (Vitest)
pnpm test

# Build and prerender the static site to .output/public
pnpm generate

# Preview the generated static build locally
pnpm preview
```

## Adding Shelf Articles

Add a Markdown file in `content/shelf/<slug>.md` with frontmatter matching the schema in [content.config.ts](content.config.ts):

```yaml
---
title: "Article Title"
intro: "Short summary shown on cards, meta descriptions, and RSS."
author: "Kenneth Jimmy"
authorAvatar: "/images/shelf/<slug>/avatar.jpg"
date: "2026-12-26"
tags: ["Node.js", "TypeScript"]
cover: "/images/shelf/<slug>/cover.jpg" # optional
---
```

- Place article images in `public/images/shelf/<slug>/` so they are served locally and optimized through `@nuxt/image`.
- `cover` and `authorAvatar` are optional; articles without a cover fall back to `public/og-image.png`.
- New articles and topic pages are picked up automatically by `/shelf/`, `/shelf/topics/[slug]/`, `/sitemap.xml`, and `/rss.xml` on the next `pnpm generate`.

## Deployment Notes

- Keep `public/app-ads.txt` at the site root for AdSense.
- Place your public/redacted resume PDF at `public/resume.pdf` before deploying (the prerender crawler ignores `/resume.pdf` so builds succeed even if the file is not yet present).
- Deploy `.output/public` to Netlify (or another static host honoring `_headers` and `_redirects`).
