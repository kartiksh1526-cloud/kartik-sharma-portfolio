# Kartik Sharma — Portfolio Website (Vercel-Ready)

Funky Retro-Synth portfolio for **Kartik Sharma**, BCA 1st Year student at **Tecnia Institute of Advanced Studies (GGSIPU), New Delhi**.

## Project Files
- `index.html` — Main portfolio with Synth Deck hero, Project Arcade, Achievements, Experience, Stack, Education, Connect, and same-tab Executive CV modal.
- `styles.css` — Midnight Grape + Hot Magenta / Electric Cyan / Solar Tangerine Retro-Synth styling with `@media print` CV export.
- `app.js` — Project category filtering, inspect modal, same-tab Resume modal, and clipboard helpers.
- `resume.html` — Standalone print/PDF resume sheet (`/resume` via cleanUrls).
- `404.html` — Branded 404 route with root-relative assets.
- `icon.svg` — Gradient `KS` favicon.
- `robots.txt` — Crawler allow rule.
- `vercel.json` — Clean URLs, security headers, and static asset caching.

## Deploy to Vercel
1. **Direct CLI Deploy**:
   ```bash
   npx vercel --prod
   ```
   Accept the defaults (no build command needed, output directory `.`).
2. **GitHub + Vercel Dashboard**:
   Push branch `main` to `https://github.com/kartiksh1526-cloud/kartik-sharma-portfolio.git` (logged in as `kartiksh1526-cloud` or with collaborator access) and import the repo at [vercel.com/new](https://vercel.com/new) with **Framework Preset: Other**.
