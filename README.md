# Lakshmi Priya A — Engineering Portfolio v2

Software developer working across mobile applications, full-stack systems, embedded software and connected devices, with growing expertise in AI engineering, intelligent automation and secure systems.

This portfolio brings together real project screenshots, professional experience, interactive demonstrations and clear problem → solution → impact case studies. It is designed to help recruiters, engineering leaders and collaborators understand both the work and the thinking behind it.

## Open the portfolio

**[View the interactive v2 preview](https://lakshmi-priya-engineering-portfolio.cherry-betta-9164.chatgpt.site)**

| Explore | Preview |
|---|---|
| Project gallery | [Independent projects](https://lakshmi-priya-engineering-portfolio.cherry-betta-9164.chatgpt.site/#project-gallery) |
| Professional projects | [Experience in practice](https://lakshmi-priya-engineering-portfolio.cherry-betta-9164.chatgpt.site/#professional-projects) |
| Engineering skills | [Technical toolkit](https://lakshmi-priya-engineering-portfolio.cherry-betta-9164.chatgpt.site/#expertise) |
| Interactive learning | [Engineering lab](https://lakshmi-priya-engineering-portfolio.cherry-betta-9164.chatgpt.site/#lab) |
| Role-focused résumé | [View and download résumé](https://lakshmi-priya-engineering-portfolio.cherry-betta-9164.chatgpt.site/resume.html) |

The hosted v2 preview is currently private to the authorized ChatGPT account. Other viewers can run the v2 branch locally using the instructions below. The existing [GitHub Pages portfolio](https://lakshmipriyaanbu.github.io/LP-Portfolio-website/) continues to serve the main branch; v2 has not been merged into production.

## Selected projects

| Project | What it does | Source / demo |
|---|---|---|
| MiniRedis Visualizer | Interactive database playground that helps learners see how commands change stored data. | [Source](https://github.com/LakshmiPriyaAnbu/mini-redis-visualizer) · [Demo](https://mini-redis-visualizer.onrender.com/) |
| GitQuest | Learn Git through interactive commands, branching, merging, conflict resolution and guided quests. | [Source](https://github.com/LakshmiPriyaAnbu/GitQuest) · [Demo](https://gitquest-y41k.onrender.com/) |
| SpendWise | Personal finance dashboard for transaction tracking, bank-statement imports, budgets and spending insights. | [Source](https://github.com/LakshmiPriyaAnbu/SpendWise) · [Demo](https://spendwise-vrcw.onrender.com/) |

The portfolio also covers professional work across connected health and smart-device apps, Bluetooth, firmware, web development, voice interfaces and cross-platform quality engineering. Twelve standalone case studies provide context, contributions and intended or demonstrated value without exposing private employer source code or screens. Live project demos use free-tier hosting and may take a moment to start.

## Experience and design

- **Recruiter-first overview:** smaller project gallery cards, short descriptions, direct project links and immediately readable problem, solution and impact summaries.
- **Optional cinematic tour:** short scroll-linked globe exploration, photographic transitions and pinned project storytelling on viewports at least 901px wide and 721px high when motion is permitted.
- **Interactive project exploration:** native swipe, mouse drag, keyboard navigation, screenshot switching and detailed case-study chapters.
- **Responsive and accessible:** mobile/tablet/desktop layouts; keyboard controls, visible focus, labeled buttons, direct links, reduced-motion support and readable static content when pinned choreography is unsuitable.
- **Appearance:** system-default light/dark mode with persistent manual controls. Cool white and cobalt in light mode; midnight navy and periwinkle in dark mode, with locally hosted Manrope and Space Grotesk fonts.
- **Engineering lab:** local interactive database and agent-workflow simulations; both are illustrative, not hosted production services.
- **Role-focused résumé:** selectable-text PDF generation for software development, mobile, web/backend, embedded/IoT, quality engineering, AI/automation and secure software focus. Viewers choose the relevant profile instead of browsing a collection of résumé files.
- **Performance-conscious implementation:** plain HTML, CSS and JavaScript; compressed WebP assets, lazy-loaded screenshots, event-driven animation, and no framework, remote fonts, continuous orbit animation or third-party analytics.
- **Search discoverability:** semantic HTML, standalone project URLs, descriptive page titles, meta descriptions, social metadata, canonical URLs and sitemap. The private preview is not intended for indexing; the public domain and sitemap must be aligned before release.

The portrait and product screenshots originate from the existing portfolio and public project documentation. Generated editorial scene images are labeled as illustrations. AI and ethical security learning are presented as areas of professional development, not unverified expertise.

## Run locally

Requires Python 3; no API keys, build process, packages or authentication are needed to view this static website.

```sh
git clone --branch v2 https://github.com/LakshmiPriyaAnbu/LP-Portfolio-website.git
cd LP-Portfolio-website
python3 -m http.server 8765
```

Open [http://localhost:8765/](http://localhost:8765/) in your browser and keep the terminal running while testing.

## Project structure

| Path | Purpose |
|---|---|
| `index.html` | Portfolio, case-study overview, experience, skills, learning and contact |
| `style.css` | Responsive layout, visual tokens, themes, transitions and accessibility |
| `app.js` | Gallery, case studies, project search/filter, skills and demonstrations |
| `story-motion.js` | Globe interaction and adaptive scroll-driven storytelling |
| `theme.js` | Pre-paint system/light/dark theme and preferences |
| `cases.json` | Single source of truth for case-study narratives |
| `cases.js` | Generated data used by the interactive case-study interface |
| `scripts/generate_cases.py` | Synchronizes project narratives, standalone pages and sitemap |
| `projects/` | Shareable standalone case-study pages |
| `resume.html` / `resume.js` | Role selector, résumé preview and selectable PDF generation |
| `assets/` | Local portrait, authentic project screenshots, illustrative photographs and fonts |
| `robots.txt` / `sitemap.xml` | Search crawl and discovery configuration |
| `tests/` / `QA.md` | Static/content checks, browser regression suite and verification notes |

## Maintain project content

Edit `cases.json` and regenerate the derived files:

```sh
python3 scripts/generate_cases.py
```

Update SEO descriptions and the sitemap/canonical domain together if the public deployment address changes. Keep numerical impact claims grounded in documented evidence.

## Verify and test

Run syntax, static HTML and content checks:

```sh
for file in app.js story-motion.js cases.js theme.js resume.js; do
  node --check "$file"
done
python3 tests/static_test.py
python3 tests/content_test.py
```

For browser regression testing (requires Python Playwright, Chromium and Poppler):

```sh
python3 -m http.server 8765
# In another terminal, with the test dependencies installed:
PORTFOLIO_TEST_URL=http://127.0.0.1:8765/ CHROMIUM=/path/to/chromium python3 tests/browser_test.py
```

Static and narrative checks passed. Managed Chromium testing confirmed project controls and responsive layouts at representative widths from 320px to 1920px; the default page was approximately 35% shorter than the full tour in the measured desktop viewport. The full automated browser suite could not run in the build environment because the local Chromium executable was unavailable. Physical-device and cross-browser testing remain release checks. See [QA.md](QA.md) for the detailed verification record.

## Contact

- [GitHub](https://github.com/LakshmiPriyaAnbu)
- [LinkedIn](https://www.linkedin.com/in/lakshmi-priya-anbarasu-490463206)

**Branch:** `v2` — review and validation. Production publication via `main` is a separate release decision.
