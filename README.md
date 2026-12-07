# DEON. — Deepak Deon Portfolio Redesign

Midnight Blue premium redesign for [deepakdeon.in](https://deepakdeon.in) — a typography-first,
editorial portfolio. Dark theme `#080B12` / `#0E1420` / `#111827`, single accent `#2878FF`,
Space Grotesk + Archivo + Noto Sans Malayalam. No yellow, no lime. Vanilla HTML, CSS and
JavaScript only — no build step, no framework, no backend.

> **Status:** work in progress on branch `redesign/midnight-blue`. Nothing here is live yet.
> GitHub Pages deploys from `main`, so the preview goes live only after this branch is
> reviewed and merged into `main`. Do **not** merge without the owner's approval, and do
> not touch DNS or the live site (D30N/d30n.github.io).

## Structure
- `index.html` — Homepage: typography-first hero ("DEEPAK DEON." / "I build things for the digital world."), Featured Android Apps, Web Projects, Content Creator (Instagram + reels + community stats), Articles & Memories, About, Contact (incl. Buy me a coffee)
- `apps/index.html` — Full Android Apps showcase (10 apps with filters & search)
- `websites/index.html` — Full Web Projects showcase (7 live sites with browser previews)
- `articles/index.html` — Bilingual (EN/ML) Articles & Memories hub (191 articles, reader controls `A−` / `A+`, hash deep-links `#android` `#telegram` `#reels` `#memories`)
- `new/index.html` — What's New changelog feed
- `android/`, `telegram/`, `reels/`, `memories/` — Legacy URL redirects to `/articles/#<category>`
- `assets/` — Design tokens (`tokens.css`), layout (`global.css`), components (`components.css`), portfolio data (`data.js`), and shared UI runtime (`main.js`)

## Verified numbers (do not inflate)
- 10 public Android apps · 7 live websites & tools · 17 builds total
- 191 articles & stories (Android 51, Telegram 38, Reels 57, Memories 45) · 380K+ reads
- 84 reels · 50K+ Instagram followers · 15K+ Telegram subscribers

## Local Preview
No build step required:
```bash
python -m http.server 4173
```
Then open `http://localhost:4173`.

## Deploy
Works out of the box on **GitHub Pages** (Deploy from a branch: `main` / root), **Cloudflare Pages**, **Netlify**, or **Vercel** (root directory, no build command needed). Do **not** add a `CNAME` file — the custom domain is configured at the user-site level.
