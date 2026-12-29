<!-- Verified 2026-12-29 against d230f01. -->

# down-to-shoot

D.T.S Media marketing site — a six-page Nuxt 4 + Tailwind v4 static brochure that funnels three audiences (brands, couples, artists) to a WhatsApp conversation. Static output lands via `pnpm nuxt generate` → `.output/public/`, served by AWS Amplify Hosting + CloudFront. Planning lives in `_bmad-output/initiative-dts-website/`; the UX spine is `website/DESIGN.md` + `website/EXPERIENCE.md`; stack decisions are in `_bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md`.

## Policy

- No runtime secrets or backend state (INV-1). Any API key belongs at build time or in a client-side vendor, never in app code or `runtimeConfig.public`.
- WhatsApp (`wa.me/18683788364`) must be reachable in ≤ 2 taps from every page at every viewport (INV-2, OKR-5).
- No hex literals in `.vue` or `.ts`. Every color, font, size, spacing, radius, and shadow resolves to a token in `app/assets/css/main.css`'s `@theme` block (INV-3). The one deliberate palette break — WhatsApp green `#25D366` — lives there as `--color-whatsapp` and is used only in `app/components/WhatsappCta.vue`.
- Never use `#FFFFFF`, synthesized italics, audio-on autoplay, or a palette-recolored WhatsApp button (INV-4, carried from DESIGN.md).
- Honour `prefers-reduced-motion: reduce`: suppress autoplay reels, hover lifts, scroll drift; the poster still shows (INV-5).
- Do not change `amplify.yml`'s `frameworks[0].framework` from `WEB` — `WEB_DYNAMIC` provisions SSR Lambdas we do not have and breaks OKR-3.
- Do not `corepack prepare pnpm@latest` in `amplify.yml`; `corepack enable` reads the pinned `packageManager` and keeps `--frozen-lockfile` honest.
- Do not hand-edit `.nuxt/` or `.output/` — build output. `dist/` is a symlink into `.output/public`.
- Do not add analytics, cookies, forms, or a privacy page in v1 (CAP-5 is conditional; OQ-1 is dormant).

## Where things are

- Site source: `app/` (Nuxt `srcDir` — `pages/`, `components/`, `composables/`, `layouts/`, `assets/` all nested here).
- Static assets served as-is: `public/` (reel posters, OG image, favicon, brand SVGs).
- Build & hosting config: `nuxt.config.ts`, `amplify.yml`.
- Design tokens & visual system: `website/DESIGN.md` (authoritative). The machine mirror is `app/assets/css/main.css`'s `@theme` block — update both in the same commit.
- Page-by-page UX spec: `website/EXPERIENCE.md`.
- Initiative, RFC, epics, stories: `_bmad-output/initiative-dts-website/`. Tickets use the BMad schema (`tickets.toml` indexes each level).
- Brand & business source files (SVG logos, service menu scans): `docs/brand assets/`, `docs/business info/`.
- Placeholder asset generator (bitmap posters, OG, favicon PNG): `scripts/gen-placeholders.mjs`.
- BMad method, agents, skills, and config: `_bmad/`.

## Running and verifying

- Node 22 (pinned in `.nvmrc` / `.node-version`); pnpm 10.19.0 via Corepack (`packageManager` in `package.json`). Run `corepack enable` once; do not install pnpm globally.
- `pnpm install --frozen-lockfile` — install deps. Matches Amplify.
- `pnpm dev` — Nuxt dev server with HMR.
- `pnpm nuxt generate` — the canonical build. Emits `.output/public/*.html` per route plus hashed `_nuxt/*` assets; this is what Amplify ships.
- `pnpm preview` — serve the generated bundle locally. Closer to prod than `pnpm dev`; use it before pushing visual changes.
- `node scripts/gen-placeholders.mjs` — regenerate placeholder posters / OG / favicon from `docs/brand assets/icon.svg` (only when a placeholder changes).
- Typecheck: no standalone command. `nuxt prepare` (runs as `postinstall`) regenerates `.nuxt/tsconfig.json` which the root `tsconfig.json` extends. `pnpm nuxt generate` fails on TS errors.
- No test suite, no linter, no pre-commit hooks, no CI typecheck. Verification is manual: generate the site, preview on mobile + desktop, re-check INV-1 through INV-5 by hand before pushing.
- No axe-core or pa11y in CI — deliberate (solution-design §Accessibility). Accessibility is held at baseline, not certified.

## Conventions that differ from defaults

- Nuxt `srcDir: 'app/'` — pages live in `app/pages/`, not `pages/`. Auto-imports resolve under `app/`.
- Tailwind v4 via `@tailwindcss/vite`: no `tailwind.config.js`, no `postcss.config.js`. Tokens live only in `app/assets/css/main.css`'s `@theme` block.
- Static generation (`nuxt generate`), not SSR, even though `ssr: true`. Nitro `prerender.crawlLinks` walks the site; a new top-level route unreachable from an existing link must be added to `nitro.prerender.routes`.
- Public runtime config (`runtimeConfig.public.{siteUrl, elfsightWidgetId}`) is set in the Amplify env panel, not committed. Keep defaults buildable (INV-1).
- One `<h1>` per page. Eyebrows are `<p class="eyebrow">`, never a heading element.
- Images: `loading="eager"` above the fold, `loading="lazy"` below; videos use `preload="metadata"` with `playsinline`, `muted`, and a poster.
- The Elfsight Instagram embed is wrapped in `app/components/InstagramFeed.vue`: static fallback tiles must render first in the HTML and the script loads lazily via IntersectionObserver.

## Known pitfalls

- `amplify.yml`'s CSP deliberately allows `'unsafe-inline'` in `script-src` — Nuxt SSG emits inline `<script>` for the importmap and `window.__NUXT__` bootstrap, and Amplify cannot issue per-request nonces. Removing it blocks hydration. Any new third-party script or connect domain must be added here.
- `nitro.prerender.failOnError: false` — a broken route will not fail the build. After `pnpm nuxt generate`, verify every expected `.html` is in `.output/public/`.
- Hashed `/_nuxt/**` assets have `Cache-Control: max-age=31536000, immutable`. Never ship a non-content-addressed JS/CSS file at that path.
- Google Fonts are downloaded and self-hosted at build time (`@nuxtjs/google-fonts` with `download: true`). Changing the font list rewrites `.nuxt/` assets; re-generate before pushing.
- `_bmad/` and `_bmad-output/` are committed and part of the BMad workflow — not scratch. Scripts under `_bmad/` are shared tooling.
