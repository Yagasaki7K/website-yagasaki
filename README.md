# Personal Portfolio Project

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fyagasaki.vercel.app&label=website)](https://yagasaki.vercel.app)
[![GitHub stars](https://img.shields.io/github/stars/yagasaki7k/website-yagasaki)](https://github.com/yagasaki7k/website-yagasaki/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/yagasaki7k/website-yagasaki)](https://github.com/yagasaki7k/website-yagasaki/commits/main)
[![Astro](https://img.shields.io/badge/Astro-5-black?logo=astro)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178c6?logo=typescript)](https://www.typescriptlang.org/)

Personal website and portfolio of **Anderson Marlon** - software engineer, indie hacker and Taekwondo black belt - with a Markdown-powered blog, photo gallery and an on-device AI assistant.

**Live site:** [https://yagasaki.vercel.app](https://yagasaki.vercel.app)

---

## Features

- **Portfolio home** - intro, tech stack, featured projects (Campinas Fighters, MeuBoi), work experience and a contact form.
- **Blog** - 119 articles written in Markdown, with search, reading-time estimates and per-article SEO.
- **Article pages** - Markdown rendered to HTML with syntax highlighting, Open Graph / Twitter cards and canonical URLs.
- **Photo gallery** - 125 photos with a lightbox modal and responsive grid.
- **About / CV** - full résumé, courses and certifications.
- **Taekwondo** - journey, belts and championships as a 1st Dan black belt at Campinas Fighters.
- **Dark / light theme** - persisted in `localStorage`, respects `prefers-color-scheme`, applied before first paint to avoid flashing.
- **December snow effect** - lightweight canvas snowfall, reduced when `prefers-reduced-motion` is set.
- **RSS feed** - available at [`/rss.xml`](https://yagasaki.vercel.app/rss.xml).
- **Automated dependency updates** - weekly via a reusable GitHub Actions workflow.

## 🛠️ Tech Stack

| Layer           | Technology                                                                                                      |
| --------------- | --------------------------------------------------------------------------------------------------------------- |
| Framework       | [Astro 5](https://astro.build/) (native, no React)                                                              |
| UI              | Astro components + plain CSS (`src/styles/`)                                                                    |
| Language        | [TypeScript 5.9.3](https://www.typescriptlang.org/)                                                             |
| Content         | Markdown files + [gray-matter](https://github.com/jonschlinkert/gray-matter) + [marked](https://marked.js.org/) |
| SEO             | `src/layouts/BaseLayout.astro` (Open Graph / Twitter cards)                                                     |
| Animation       | Vanilla JS + CSS                                                                                                |
| Icons           | Inline [Lucide](https://lucide.dev/) SVG paths                                                                  |
| Dates           | [dayjs](https://day.js.org/)                                                                                    |
| RSS             | [feed 5.2.1](https://github.com/jpmonette/feed)                                                                 |
| Package manager | [Bun](https://bun.sh/) (`bun.lock`)                                                                             |
| Hosting         | [Vercel](https://vercel.com/)                                                                                   |

## Project Structure

```text
.
├── .github/workflows/          # CI - Update Dependencies (reusable workflow)
├── articles/                   # 119 Markdown blog posts
├── public/
│   ├── photos/                 # Photo gallery images
│   ├── projects/               # Featured-project screenshots
│   ├── stack/                  # Tech-stack icons
│   ├── anderson-marlon-cv.pdf  # Downloadable CV
│   └── rss.xml                 # Static RSS feed
├── rss/
│   └── route.ts                # RSS route handler
├── scripts/
│   └── processPhotos.ts        # Renames new photos, optimizes, thumbs and depth maps
├── src/
│   ├── components/             # Navigation, Footer, SnowOverlay, StackIcon… (.astro)
│   ├── icons/
│   ├── media/                  # Self-hosted Geist fonts (woff2)
│   ├── layouts/
│   │   └── BaseLayout.astro    # SEO, theme script, Navigation/Footer/SnowOverlay
│   ├── pages/                  # Astro file-based routing
│   │   ├── index.astro         # Home / portfolio
│   │   ├── about.astro         # About + CV
│   │   ├── blog.astro          # Blog index + search
│   │   ├── artigo/[slug].astro # Article pages
│   │   ├── photos.astro        # Photo gallery
│   │   └── taekwondo.astro     # Taekwondo journey
│   ├── styles/                 # globals.css, fonts.css
│   ├── types/
│   └── utils/                  # Reading time, date formatting, Redis views…
├── getSecurity.ts              # Shai-Hulud 2.0 supply-chain attack detector
├── getTime.js                  # Timestamp helper for commit messages
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **18.20.8+** (required by Astro 5)
- [Bun](https://bun.sh/) (recommended - the repo ships `bun.lock`)

### Install

```bash
git clone https://github.com/yagasaki7k/website-yagasaki.git
cd website-yagasaki
bun install
```

### Run locally

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Pages auto-update as you edit files under `src/pages/`.

### Build & start (production)

```bash
bun run build
bun run preview
```

### Other scripts

| Script                | What it does                                                                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `bun run lint`        | Runs ESLint over the project                                                                                                                     |
| `bun run photos`      | Photo pipeline: renames new photos in `public/photos`, regenerates optimized images, thumbs, manifest and parallax depth maps |
| `bun run clean`       | Removes `node_modules` and reinstalls                                                                                                            |
| `bun run astro:update` | Upgrades Astro to latest                                                                                                                         |
| `bun run vercel`      | Production build (same as `bun run build`)                                                                                                       |
| `bun run commit`      | Interactive helper: pulls, updates deps, runs the security check, processes new photos (rename, optimize, thumbs, depth maps), builds, then commits with a timestamped message and pushes |

## Writing an Article

Add a Markdown file to `articles/`. The file name becomes the URL slug (`my-post.md` → `/artigo/my-post`). Every post needs this frontmatter:

```markdown
---
title: "My article title"
excerpt: "One or two sentences shown on the blog index and in SEO tags."
image: "https://images.unsplash.com/photo-..."
tags: ["Next.js", "Productivity"]
date: "2026-12-06T12:00:00-03:00"
---

Your content here, in Markdown.
```

- `date` accepts an ISO date (`2026-12-06`) or a full date-time with timezone (`2026-12-06T12:00:00-03:00`).
- Posts are sorted newest-first on `/blog` and built as static pages at deploy time.

## Deployment

The site deploys automatically on [Vercel](https://vercel.com/) - every push to `main` triggers a production build and deploy at [yagasaki.vercel.app](https://yagasaki.vercel.app).

To deploy your own copy, import the repository in the [Vercel dashboard](https://vercel.com/new) - no environment variables are required for the default build.

## Automation

| Workflow                                                    | Schedule         | What it does                                                                                             |
| ----------------------------------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------- |
| `Update Dependencies` (`.github/workflows/bun-update.yaml`) | Daily, 12:00 UTC | Calls the reusable `Yagasaki7K/script-update` workflow to update dependencies and open the update commit |

## Author

**Anderson Marlon** - Software Engineer

- Website: [yagasaki.vercel.app](https://yagasaki.vercel.app)
- GitHub: [@Yagasaki7K](https://github.com/Yagasaki7K)
- LinkedIn: [in/andersonmarlon](https://linkedin.com/in/andersonmarlon)
- X / Twitter: [@Yagasaki7K](https://twitter.com/Yagasaki7K)
- Email: [yagasakiwanderlust@proton.me](mailto:yagasakiwanderlust@proton.me)
