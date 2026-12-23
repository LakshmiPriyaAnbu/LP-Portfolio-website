# Lakshmi Priya A — Portfolio v2

A cinematic, scroll-driven engineering portfolio, built with plain HTML, CSS and vanilla JavaScript. The v2 branch is a review branch; production GitHub Pages continues to deploy from main until intentionally merged.

## Run locally

```sh
python -m http.server 8765
```

Open http://localhost:8765. No build, API keys, network packages, framework, or authentication is required.

## Design

Cool white and cobalt in light mode; midnight navy and periwinkle in dark mode. Self-hosted, compressed Manrope and Space Grotesk font subsets (OFL licenses included), with system fallbacks and subtle project-specific colour accents. Appearance defaults to the operating-system setting and allows persistent System / Light / Dark choices. The portrait and project screenshots originate from the existing portfolio and public project documentation. Professional diagrams and demos are explicitly conceptual.

The compact recruiter-first default presents a smaller, clearly labeled project gallery, direct project jumps and three concise problem/solution/impact overviews, with full details available on demand. The optional Cinematic tour is available on viewports at least 901px wide and 721px high when reduced motion is not requested. Small and short screens retain all gallery, screenshot, chapter and globe controls without pinned project scenes. The project reel uses native touch scrolling and CSS scroll snapping; mouse dragging works with pointer capture, movement feedback, and click suppression. Keyboard arrows/Home/End, labeled controls and direct project links provide alternate paths. Native dialog case studies restore focus and can be read instead as standalone indexable pages. The scroll-linked hero holds a canvas-projected globe in place as six engineering chapters pass it, changing the domain, accent, symbol, and orientation. Drag, tap, arrows, and direct choices also control the globe. Wide editorial photographs establish the context for each scroll scene; the six globe chapters change their photographic backdrop and accent. The three independent project stories move from an illustrative problem photograph to authentic product screenshots for build, challenge and outcome, with native scroll and direct chapter controls. Eight compressed local WebP scene images total approximately 532 KB on disk. The photographs are generated illustrations, not documentary photos of the employer or projects. Reduced-motion users retain the same information and controls without pinning or decorative scroll motion. No continuous orbit animation loop, remote fonts, third-party analytics or artificial loading gate.

## Maintain

- index.html: introduction, work, experience, skills, learning, contact.
- cases.json: authoritative case narratives. Edit and run `python scripts/generate_cases.py` to regenerate cases.js, standalone projects and sitemap.
- style.css: adaptive tokens, layout, motion and component states.
- app.js: project reel, stories, filter/search, skills, timeline and simulations.
- story-motion.js: scroll-driven globe, pointer and keyboard controls, adaptive sticky project narratives.
- theme.js: pre-paint theme preference and synchronization.
- resume.html / resume.js: role- and skill-tailored selectable PDFs; original public résumé is a fallback.
- assets/: optimized WebP portrait, actual project screenshots and illustrative scene photographs.
- projects/: 12 independent and professional case stories with shareable URLs. The standalone and dialog stories use concise Problem, Solution and Impact bullets; independent projects add a practical How it works chapter. The generator also synchronizes the homepage scroll story from cases.json.
- tests/browser_test.py: regression test suite; uses Python Playwright, Chromium and Poppler pdftotext.

No salary expectations or business-services section is exposed. AI and ethical security learning is described as professional development, not invented expertise. No employer-private source code or screens are included.

## Test

```sh
node --check app.js
node --check story-motion.js
node --check cases.js
node --check theme.js
node --check resume.js
python scripts/generate_cases.py
python -m http.server 8765
# in a separate terminal with Playwright and Chromium installed
PORTFOLIO_TEST_URL=http://127.0.0.1:8765/ CHROMIUM=/path/to/chromium python tests/browser_test.py
```

See QA.md for verification results and environment limitations. Canonical URLs and sitemap use the existing GitHub Pages address and should be changed together if the published domain changes.
