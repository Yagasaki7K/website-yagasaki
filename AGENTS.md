## Build

- If the user reports a build error, investigate and fix it; do not proactively start a build just to verify.

<!-- BEGIN:astro-agent-rules -->

## This site is Astro (native, no React)

This project was migrated from Next.js to Astro. Pages and components are `.astro` files under `src/pages/` and `src/components/`; there is no React, no styled-components and no framer-motion. Styling is plain CSS in `src/styles/` (globals.css, fonts.css, navigation.css, footer.css) plus scoped/global `<style>` blocks in components. Interactivity is vanilla JS in `<script>` blocks inside `.astro` components.

- `astro.config.mjs`: site `https://yagasaki.vercel.app`, `trailingSlash: "never"` and `build.format: "file"`, so URLs stay exactly `/about`, `/blog`, `/artigo/<slug>` with no trailing slash. Do not change these.
- Every page wraps its content in `src/layouts/BaseLayout.astro` (props: `title`, `description`, `canonicalPath`, `ogImage`, `ogType`, `articleDate`, `tags`), which renders Navigation, Footer, SnowOverlay, the default SEO and the pre-paint theme script. Do not render Navigation/Footer again inside a page.
- Theme: `data-theme` on `<html>`, persisted in `localStorage` under `theme`, defaults to `prefers-color-scheme`. Colors live in `src/styles/globals.css` (`#000` / `#7159c1`).
- December snow: `SnowOverlay.astro` + the toggle in `Navigation.astro`, available only in December or with `NEXT_PUBLIC_FORCE_SNOW=true` / `PUBLIC_FORCE_SNOW=true` at build time, coordinated via the `christmas-effects:change` window event.
- Icons are inline Lucide SVG paths; do not add lucide-react or any React dependency.
- `bun run build` runs the generators in `scripts/` (RSS, sitemap, blog index, OG images) and then `astro build` into `dist/`. Dev/preview run on port 3000.
- Deployment is Vercel with `vercel.json` (framework `astro`, `bun run build`, output `dist`, cache headers: immutable for `/_astro/*` and images/fonts, `s-maxage=600` otherwise).

<!-- END:astro-agent-rules -->
