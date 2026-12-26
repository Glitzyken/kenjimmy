# kenjimmy.xyz v2

Portfolio site. docs/brief.md is the source of truth for scope, content,
design and motion.

## Stack

Nuxt 4, TypeScript, pnpm, Tailwind CSS v4, GSAP, Lenis, Nuxt Content,
Nuxt Image, Nuxt Fonts, @nuxtjs/color-mode.

## Rules

- Keep the v1 design. Don't redesign or rewrite copy unless I ask.
- Blog posts are Markdown in content/shelf/. No CMS.
- Register GSAP plugins in a client plugin and revert animations on unmount.
- Respect prefers-reduced-motion.
- Ask when something is unclear. Don't guess.
- Ask before adding major dependencies.
- Don't run git commit. I make all commits.

## Testing

- Unit tests only (Vitest), for real logic. No E2E tests unless I ask.
- Write every test well and keep it up to date.
- Temporary spec files may be kept.

## Commands

- pnpm dev
- pnpm generate
- pnpm test
