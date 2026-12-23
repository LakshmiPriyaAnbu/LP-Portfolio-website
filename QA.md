# Portfolio v2 — verification

## Project copy refresh

- Replaced long bug-centered narratives with concise, practical problem, solution and impact content. The three independent scroll stories retain four chapters, splitting the solution into build and real-world workflow; professional cases use three.
- Case data, homepage scenes, dialog and standalone HTML share one canonical source. Updated browser regression expectations for dynamic chapter counts.
- SEO metadata and professional experience copy shortened; role-focused résumé project descriptions aligned with the new narratives. No invented outcomes or experience claims added.
- Cloud Chromium verified GitQuest chapter 03/04, matching screenshot and two list items; independent dialog changed to the four new chapter labels; Firmware project selector and three-stage dialog updated correctly. At 390px and 320px nominal frame widths, GitQuest and SpendWise chapter 3 had zero vertical stage overflow.
- Static checks passed for 14 HTML pages, JavaScript syntax, 12 case records and seven résumé PDF generation presets. Actual physical-device and cross-browser checks are still pending.

## Executed in the premium editorial revision

- Removed the redundant visible Story mode control; optional reading layout is inside the appearance menu. Mobile navigation uses an icon with accessible open/close labels.
- GitQuest screenshot is now displayed without artificial chrome or letterboxing; browser inspection at 1348px content width showed 862 × 539px image (native 8:5 ratio). Full-size link tracks the selected screenshot. Direct chapter selection and native scrolling checked.
- On 390px and 320px nominal phone frames, GitQuest and SpendWise challenge stages retained all content without clipping. Tablet challenge layout confirmed no stage overflow. All nine tested document widths (320–1920px nominal) were within 1px of the available width after fonts loaded.
- Changed visual tokens to cool white/cobalt and midnight navy/periwinkle; project accent colours coordinated with photography. Added 76 KB of local WOFF font files and licenses. Physical devices, other browsers and measured performance remain unverified.

## Executed in the photo-led revision

- Eight local WebP scene photographs, approximately 532 KB total on disk; actual screenshots retained. Hero, globe, project stages and transition photographs use full-width imagery.
- Desktop cloud Chromium: confirmed natural scroll changes globe backdrop, domain, and orientation; selecting a domain changes the scene directly. Confirmed the MiniRedis problem photograph transitions to actual screenshots at chapters 02 and 04; manual selection changes chapter 03 and its screenshot.
- At six viewport widths after the full-bleed adjustment, page width and project stage width matched the viewport. The broader layout was tested from 320 to 1920px across nine widths. At 320 and 390px, GitQuest and SpendWise challenge chapter content fit the visible project stage without vertical overflow.
- Local HTML links/IDs, image files, and JavaScript syntax checked. Updated regression expectations for the chapter-to-screenshot mapping. The automated browser suite still needs to be run on a full local browser installation.

## Executed in the prior cinematic restoration

- Desktop visual: restored original bold hero, authentic portrait, dark globe panel, and appearance icon. Native wheel scrolling moved the active aspect from 01 to 02, and the canvas stayed pinned; dragging changed 02 to 03 at the same scroll position. Globe keyboard ArrowRight selected the next aspect.
- Appearance menu displayed Light, Dark and Use device setting; Dark updated the navigation and page.
- Native scroll through MiniRedis changed the chapter to 02 / 04, switched the screenshot to shot-datatypes.webp, and highlighted the matching narrative beat.
- Responsive preview iframe checks at nominal 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px: document width matched viewport width at all nine widths. At 390px, clicking the globe changed the aspect, and scrolling pinned the panel and updated the domain.
- Static HTML link/ID checks and JavaScript syntax checks. No physical mobile device or full automated browser suite available.

## Earlier V2 checks (before cinematic restoration)

- Chromium browser visual inspection: light and dark desktop, mobile-width dark layout, desktop and mobile-width story dialog, résumé preview.
- Gallery: next/previous controls, real mouse drag on desktop and 390px layout, selected slide updates, drag does not open story, project click opens correct story, keyboard arrow selection.
- Story: next step updates, close, and direct standalone project page contains all five steps.
- Professional project filters/search, including no-results state, and domain selection.
- Theme: light/dark switching, reload persistence, and quick mode exposes content without scroll reveal.
- MiniRedis simulation: SET, GET, DEL.
- Responsive iframe checks at nominal 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px; all final document widths matched available viewport widths. At 320px, an intrinsic-width project exhibition overflow was identified, fixed and retested.
- Seven generated role-specific PDFs read successfully by Poppler, with selectable Lakshmi Priya A text and one page each. Browser résumé role selection rendered; download control clicked.
- Static test: 14 HTML pages, no missing local file/fragment links or duplicate IDs. Node syntax checks passed for four JavaScript files.

## Remaining verification limits

The browser installed in the local shell is unavailable; the provided automated Playwright test suite could not be executed end-to-end in that environment. Browser interaction checks above used the available cloud Chromium preview. Mobile layouts were tested using iframe viewport widths and mouse interactions, not physical touch hardware or native Safari/Firefox. The reel uses native touch scrolling and CSS snap. The globe reserves horizontal drags while permitting vertical page scroll. Test actual phone swipes, cross-browser behavior, reduced motion, assistive technology and measured Lighthouse performance before production release. No claim is made of a guaranteed WCAG compliance score, Lighthouse score, or real-user Core Web Vitals.

External demos are linked from project repositories; their current uptime is not assumed. The previous GitHub Pages production branch is untouched.

## Recruiter-first responsive revision

- Default project stages use a short, always-visible Problem / Solution / Impact overview, and each detailed chapter is selectable without scrolling. Retained the swipe/drag gallery with 470px maximum cards and clear project descriptions. Work navigation goes straight to that gallery.
- Cinematic scroll tour is opt-in on sufficiently wide/tall, motion-permitted viewports. The default keeps brief scroll-linked globe exploration on compatible screens, and all globe, chapter and gallery controls remain usable in static layouts.
- Managed Chromium desktop (1363 × 936): default page 13,887px vs tour 21,288px, about 35% shorter; compact stages measured 546px each. Gallery cards 470 × 294px images. Next-arrow navigation, GitQuest dialog, manual chapter/screenshot and tour toggling verified.
- Static HTML and case data checks and JavaScript syntax passed. Local Chromium executable unavailable; physical devices and full cross-browser suite not yet verified.
- Responsive Chromium frames at nominal widths 320, 390, 768, 1024, 1440 and 1920px: document width matched available viewport (no horizontal overflow). 390px frame: 296px gallery card, 755px GitQuest stage; AI globe selection and manual GitQuest chapter selection restored the matching screenshot, then overview.
