# DEON. — Deepak Deon Portfolio Redesign

Modern Bento + Dark Creator-Dev redesign for [deepakdeon.in](https://deepakdeon.in).

## Structure
- `index.html` — Bento homepage (Hero, Featured Android Apps, Web Projects, Popular Reels, Articles, About & Contact)
- `apps/index.html` — Full Android Apps showcase (10 apps with filters & search)
- `websites/index.html` — Full Web Projects showcase (7 live sites with browser previews)
- `articles/index.html` — Bilingual (EN/ML) Articles & Memories hub with reader controls (`A−` / `A+`)
- `new/index.html` — What's New changelog feed
- `android/`, `telegram/`, `reels/`, `memories/` — Legacy URL redirects to `/articles/#<category>`
- `assets/` — Design tokens (`tokens.css`), layout (`global.css`), components (`components.css`), portfolio data (`data.js`), and shared UI runtime (`main.js`)

## Local Preview
No build step required:
```bash
python -m http.server 4173
```
Then open `http://localhost:4173`.

## Deploy
Works out of the box on **GitHub Pages**, **Cloudflare Pages**, **Netlify**, or **Vercel** (root directory, no build command needed).
