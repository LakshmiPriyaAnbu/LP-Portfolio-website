# Lakshmi Priya A — Portfolio v2

An editorial, interactive engineering portfolio, built with plain HTML, CSS and vanilla JavaScript. The v2 branch is a review branch; production GitHub Pages continues to deploy from main until intentionally merged.

## Run locally

```sh
python -m http.server 8765
```

Open http://localhost:8765. No build, API keys, network packages, framework, or authentication is required.

## Design

Warm ivory, charcoal and terracotta in light mode; ink, warm-white and coral in dark mode. Georgia display type, system sans-serif and monospace metadata; all local/system fonts. Appearance defaults to the operating-system setting and allows persistent System / Light / Dark choices. The portrait and project screenshots originate from the existing portfolio and public project documentation. Professional diagrams and demos are explicitly conceptual.

The hero reel uses native touch scrolling and CSS scroll snapping; mouse dragging works with pointer capture, movement feedback, and click suppression. Keyboard arrows/Home/End, labeled controls and direct project links provide alternate paths. Native dialog case studies restore focus and can be read instead as standalone indexable pages. Scroll-linked progress, small photo parallax, image reveals, chapter transitions and magnetic controls are intentionally restrained. Reduced-motion and Quick mode retain all information without decorative movement. No orbit animation loop, remote fonts, third-party analytics or artificial loading gate.

## Maintain

- index.html: introduction, work, experience, skills, learning, contact.
- cases.json: authoritative case narratives. Edit and run `python scripts/generate_cases.py` to regenerate cases.js, standalone projects and sitemap.
- style.css: adaptive tokens, layout, motion and component states.
- app.js: project reel, stories, filter/search, skills, timeline and simulations.
- theme.js: pre-paint theme preference and synchronization.
- resume.html / resume.js: role- and skill-tailored selectable PDFs; original public résumé is a fallback.
- assets/: optimized WebP portrait and actual project screenshots.
- projects/: 12 independent and professional case stories with shareable URLs.
- tests/browser_test.py: regression test suite; uses Python Playwright, Chromium and Poppler pdftotext.

No salary expectations or business-services section is exposed. AI and ethical security learning is described as professional development, not invented expertise. No employer-private source code or screens are included.

## Test

```sh
node --check app.js
node --check cases.js
node --check theme.js
node --check resume.js
python scripts/generate_cases.py
python -m http.server 8765
# in a separate terminal with Playwright and Chromium installed
PORTFOLIO_TEST_URL=http://127.0.0.1:8765/ CHROMIUM=/path/to/chromium python tests/browser_test.py
```

See QA.md for verification results and environment limitations. Canonical URLs and sitemap use the existing GitHub Pages address and should be changed together if the published domain changes.
