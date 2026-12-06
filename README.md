# Personal Portfolio Project

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fyagasaki.vercel.app&label=website)](https://yagasaki.vercel.app)
[![GitHub stars](https://img.shields.io/github/stars/yagasaki7k/website-yagasaki)](https://github.com/yagasaki7k/website-yagasaki/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/yagasaki7k/website-yagasaki)](https://github.com/yagasaki7k/website-yagasaki/commits/main)
[![Next.js](https://img.shields.io/badge/Next.js-16.5.0-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.1-61dafb?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178c6?logo=typescript)](https://www.typescriptlang.org/)

Personal website and portfolio of **Anderson Marlon** — software engineer, indie hacker and Taekwondo black belt — with a Markdown-powered blog, photo gallery and an on-device AI assistant.

**Live site:** [https://yagasaki.vercel.app](https://yagasaki.vercel.app)

---

## Features

- **Portfolio home** — intro, tech stack, featured projects (Campinas Fighters, MeuBoi), work experience and a contact form.
- **Blog** — 119 articles written in Markdown, with search, reading-time estimates and per-article SEO.
- **Article pages** — Markdown rendered to HTML with syntax highlighting, Open Graph / Twitter cards and canonical URLs.
- **Photo gallery** — 125 photos with a lightbox modal and responsive grid.
- **About / CV** — full résumé, courses and certifications.
- **Taekwondo** — journey, belts and championships as a 1st Dan black belt at Campinas Fighters.
- **Dark / light theme** — persisted in `localStorage`, respects `prefers-color-scheme`, applied before first paint to avoid flashing.
- **December snow effect** — lightweight canvas snowfall, reduced when `prefers-reduced-motion` is set.
- **AI assistant (H3L3N4)** — on-device chatbot powered by Chrome's built-in AI, answering only from the site's own content (`llms.txt`).
- **RSS feed** — available at [`/rss.xml`](https://yagasaki.vercel.app/rss.xml).
- **Automated dependency updates** — weekly via a reusable GitHub Actions workflow.

## 🛠️ Tech Stack

| Layer           | Technology                                                                                                      |
| --------------- | --------------------------------------------------------------------------------------------------------------- |
| Framework       | [Next.js 16.5.0](https://nextjs.org/) (Pages Router)                                                            |
| UI              | [React 19.3.1](https://react.dev/), [styled-components 6.7.0](https://styled-components.com/)                   |
| Language        | [TypeScript 5.9.3](https://www.typescriptlang.org/)                                                             |
| Content         | Markdown files + [gray-matter](https://github.com/jonschlinkert/gray-matter) + [marked](https://marked.js.org/) |
| SEO             | [next-seo 6.8.0](https://github.com/garmeeh/next-seo)                                                           |
| Animation       | [framer-motion 12.43.0](https://www.framer.com/motion/)                                                         |
| Icons           | [lucide-react](https://lucide.dev/)                                                                             |
| Dates           | [dayjs](https://day.js.org/)                                                                                    |
| RSS             | [feed 5.2.1](https://github.com/jpmonette/feed)                                                                 |
| Package manager | [Bun](https://bun.sh/) (`bun.lock`)                                                                             |
| Hosting         | [Vercel](https://vercel.com/)                                                                                   |

## Project Structure

```text
.
├── .github/workflows/          # CI — Update Dependencies (reusable workflow)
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
│   └── renamePhotos.ts         # Renumbers gallery photos sequentially
├── src/
│   ├── botData/                # Chatbot config + avatar
│   ├── components/             # Navigation, Footer, SnowOverlay, StackIcon…
│   ├── icons/
│   ├── media/                  # Self-hosted Geist fonts (woff2)
│   ├── pages/                  # Pages Router
│   │   ├── index.tsx           # Home / portfolio
│   │   ├── about.tsx           # About + CV
│   │   ├── blog.tsx            # Blog index + search
│   │   ├── artigo/[slug].tsx   # Article pages
│   │   ├── photos.tsx          # Photo gallery
│   │   ├── taekwondo.tsx       # Taekwondo journey
│   │   ├── callback.tsx        # Spotify OAuth callback
│   │   ├── _app.tsx
│   │   └── _document.tsx
│   ├── proxy.ts                # Cache headers (Next.js 16 proxy)
│   ├── sdk/                    # H3L3N4 on-device chatbot SDK
│   ├── styles/                 # globals.css, fonts.css
│   ├── types/
│   └── utils/                  # Reading time, date formatting, Redis views…
├── getSecurity.ts              # Shai-Hulud 2.0 supply-chain attack detector
├── getTime.js                  # Timestamp helper for commit messages
├── llms.txt                    # Site knowledge base (chatbot context)
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **20.9+** (required by Next.js 16)
- [Bun](https://bun.sh/) (recommended — the repo ships `bun.lock`)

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
bun run start
```

### Other scripts

| Script                | What it does                                                                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `bun run lint`        | Runs ESLint over the project                                                                                                                     |
| `bun run clean`       | Removes `node_modules` and reinstalls                                                                                                            |
| `bun run next:update` | Upgrades Next.js, React, React DOM and `eslint-config-next` to latest                                                                            |
| `bun run vercel`      | Production build (same as `bun run build`)                                                                                                       |
| `bun run commit`      | Interactive helper: pulls, updates deps, runs the security check, renames new photos, builds, then commits with a timestamped message and pushes |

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

The site deploys automatically on [Vercel](https://vercel.com/) — every push to `main` triggers a production build and deploy at [yagasaki.vercel.app](https://yagasaki.vercel.app).

To deploy your own copy, import the repository in the [Vercel dashboard](https://vercel.com/new) — no environment variables are required for the default build.

## Automation

| Workflow                                                    | Schedule         | What it does                                                                                             |
| ----------------------------------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------- |
| `Update Dependencies` (`.github/workflows/bun-update.yaml`) | Daily, 12:00 UTC | Calls the reusable `Yagasaki7K/script-update` workflow to update dependencies and open the update commit |

## Author

**Anderson Marlon** — Software Engineer

- Website: [yagasaki.vercel.app](https://yagasaki.vercel.app)
- GitHub: [@Yagasaki7K](https://github.com/Yagasaki7K)
- LinkedIn: [in/andersonmarlon](https://linkedin.com/in/andersonmarlon)
- X / Twitter: [@Yagasaki7K](https://twitter.com/Yagasaki7K)
- Email: [yagasakiwanderlust@proton.me](mailto:yagasakiwanderlust@proton.me)
