# LP's Path: a story game portfolio

**[Play this version in the browser](https://raw.githack.com/LakshmiPriyaAnbu/LP-Portfolio-website/v2-claude-game-lps-path/index.html)** | [Marble game](https://raw.githack.com/LakshmiPriyaAnbu/LP-Portfolio-website/v2-claude-game/index.html) | [Scroll storytelling version](https://raw.githack.com/LakshmiPriyaAnbu/LP-Portfolio-website/v2-claude-scroll-storytelling/index.html) | [Current live site](https://lakshmipriyaanbu.github.io/LP-Portfolio-website/)

GitHub Pages publishes only the `main` branch, so the first three links use raw.githack.com, a free preview service for public repositories. It can take a few minutes to show new changes.

Walk with LP through six tiny levels: college, first job, iPhone and Android apps, smart devices, a project gallery and the things she likes. Each level has one simple task, one friend and one short story card. Every level can be skipped, and "Read as a page" shows everything at once.

- `index.html`: the words on every card, the menus and the reading page
- `game.js`: levels, dialogue, walking and camera, using Three.js
- `cast.js`: LP and her friends, modelled in code
- `mini-*`, `git-*`, `spend-*` (`.webp`): project screenshots, shown with sample data
- `real.webp`: the cut-out photo LP holds up with "See the real me"
- `resumes/`: seven one-page PDFs, one per role. Update a file and keep its name
- `LICENSE`: all rights reserved. This is not open source
- The game runs only on the owner's addresses. Elsewhere, only the reading page opens, with a link back here
- The published code is compacted. The readable source is kept privately by the owner

Design, content and pictures © 2026 Lakshmi Priya A. All rights reserved.

Run it with a local server, for example `python3 -m http.server`. The notes below describe the version on `main`.

---

# Lakshmi Priya A — Portfolio Website

A single-page, responsive developer portfolio with light/dark theme support.
Built with plain HTML, CSS, and vanilla JavaScript — no framework, no build step.

**Live site:** https://lakshmipriyaanbu.github.io/LP-Portfolio-website/
**Repository:** https://github.com/LakshmiPriyaAnbu/LP-Portfolio-website

---

## Project structure

| Path | Description |
|---|---|
| `index.html` | Page markup and page-specific styles |
| `portfolio/pro.css` | Design system — color tokens, light/dark themes, shared components |
| `portfolio/theme.js` | Light/dark theme toggle (persisted via `localStorage`) |
| `photo.jpg` | Hero portrait |
| `uploads/` | Résumé PDF and project screenshots referenced from `index.html` |

Fonts (Open Sans and JetBrains Mono) load from Google Fonts and fall back to system fonts when offline.

---

## Local development

1. Clone the repository and open the folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and select **Open with Live Server**.

Alternatively, open `index.html` directly in a browser — auto-reload on save will not be available.

---

## Editing

**Content** — Edit the markup directly in `index.html`. Sections are identified by id: `#about`, `#work`, `#builds`, `#experience`, `#stack`, `#versatility`, `#contact`.

**Links** — Update in `index.html`:
- Contact email: `lakshmipriya.anbu07@gmail.com`
- GitHub and LinkedIn URLs
- Résumé: `uploads/LakshmiPriya_resume.pdf`

**Photo** — Replace `photo.jpg` with a new image of the same name (portrait, ~4:5 ratio recommended).

**Theme** — Color tokens are defined at the top of `portfolio/pro.css`:
- `:root { … }` — light theme
- `[data-theme="dark"] { … }` — dark theme

Update `--accent`, `--bg`, `--text`, `--text-2`, `--border`, and `--panel` to adjust the palette.

**Navigation** — Nav links use `href="#section-id"` for smooth-scroll. To route "Let's talk" to email instead, change its `href` to `mailto:lakshmipriya.anbu07@gmail.com`.

---

## Deployment

Hosted via GitHub Pages, configured to deploy from `main` / `/ (root)`. To publish changes:

```bash
git add .
git commit -m "Update portfolio"
git push
```

The site is available at:
**https://lakshmipriyaanbu.github.io/LP-Portfolio-website/**

Alternative hosts (e.g. Netlify, Vercel) can be used if a custom domain is needed.
