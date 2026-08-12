# 81 Market Demo QA Report

**QA date:** 2026-08-11  
**Local origin:** `http://localhost:4174`  
**Prepared Pages origin:** `https://owenlencki.github.io/81-market-demo`  
**Environment used:** Node.js `v26.0.0`, npm `11.12.1`  
**Result:** PASS — FINAL LOCAL AND PAGES BUILDS, 22-TEST SUITE, PREFIXED CAROUSEL REGRESSION, AND ROUTE QA CLEAN

## Production build and code quality

- Final `npm run check` passed 21 tests with the one intentional Pages-only leak scan skipped. Final exact `npm run pages:check` passed all 22 tests. Both commands ran ESLint, TypeScript project checks, the Vite production build, build-time prerendering, and the complete output suite; the latter left `dist/` in exact Pages mode.
- Current automated coverage includes fixed-action/short-height geometry (3 tests), deployment output/base/robots/sitemap policy (3), exact label/no-JS/editorial choreography (3), built link integrity (1), mobile-menu focus semantics (1), production reduced-motion CSS (1), route raw HTML/metadata/schema (2), and carousel behavior/lifecycle/state/static enhancement (8).
- Dependency installation remains lockfile-backed and reports 0 vulnerabilities.
- The project remains ordinary React + Vite + TypeScript + Tailwind code. The only deployment preparation is a static GitHub Pages workflow; no alternate site framework, hosting runtime, database, authentication layer, analytics, or live form transmission is present.
- Temporary source-review and crop-preview files were removed after the selected exterior original and its finished derivatives were verified.

## Route and build-artifact checks

The default local origin remains `http://localhost:4174`. Pages mode uses base `/81-market-demo/` and the exact configured public URL above. The final artifact in `dist/` is the Pages-mode build.

| Target | Current automated result |
|---|---|
| `/81-market-demo/` | Real `dist/index.html`; homepage content, metadata, schema, links, and prefixed local assets asserted |
| `/81-market-demo/reviews/` | Real `dist/reviews/index.html`; hard refresh and review-route hydration asserted |
| `/81-market-demo/robots.txt` | Informational project-subpath file: `User-agent: *`, `Allow: /`, no `Disallow`, and the exact Pages-mode sitemap URL |
| `/81-market-demo/sitemap.xml` | Exactly the prepared homepage and reviews HTTPS URLs |
| `/81-market-demo/images/exterior-mural-1440.avif` | Referenced local desktop hero candidate exists |
| `/81-market-demo/images/exterior-mural-mobile-480.avif` | Referenced local mobile hero candidate exists |

The two prerendered route titles remain distinct:

- `81 Market | Gifts, Gourmet Foods & Cocktails in Waupaca`
- `81 Market Reviews | Gifts & Cocktails in Waupaca, WI`

## Build-time raw HTML

- Final Pages-mode `dist/index.html` is 35,380 bytes and contains the homepage H1, primary copy, NAP, review content, exact `03 / Talk of the Lakes` label, art-directed hero `<picture>`, route title/description, exact Pages canonical, noindex meta, absolute HTTPS social image, factual `Store` JSON-LD, and visible-FAQ `FAQPage` JSON-LD before JavaScript.
- Final Pages-mode `dist/reviews/index.html` is 18,635 bytes and contains its route-specific H1/copy, NAP, all six featured Google review excerpts, exact leave-review action, route title/description, exact Pages canonical, noindex meta, absolute HTTPS social image, and factual `Store` JSON-LD before JavaScript.
- Automated assertions reject an empty root, remote Facebook CDN image references, Google-derived `aggregateRating`, and embedded `Review` schema.
- Generated robots output always allows `/`, never emits `Disallow`, and names the exact mode sitemap. The Pages copy is below a repository subpath rather than the `github.io` origin root, so it is informational and cannot enforce origin-wide crawler behavior. Each page’s `noindex, nofollow, noarchive, nosnippet` meta is the operative public-demo indexing directive. Neither mechanism restricts access; private or authenticated hosting is the only stronger protection for a nonpublic review.
- Homepage-only preloads use `imagesrcset`/`imagesizes` with the same mobile and desktop candidates as the hero `<picture>`, and automated raw-HTML assertions lock those candidate sets. `/reviews/` intentionally does not preload the hero. At 360px/DPR1, the browser selected the intended local `/images/exterior-mural-mobile-480.avif` candidate.
- Pages structured-data and social imagery use `https://owenlencki.github.io/81-market-demo/images/exterior-mural-1440.jpg`; local mode retains `http://localhost:4174/images/exterior-mural-1440.jpg`.

## GitHub Pages subpath browser QA

The exact Pages-mode build was served from its real project prefix at `http://127.0.0.1:4184/81-market-demo/` for an isolated test, without changing the assigned port-4174 demo.

- Homepage and reviews returned HTTP 200; JavaScript returned `text/javascript`, CSS returned `text/css`, the selected hero returned `image/avif`, and the sitemap returned `text/xml`.
- Desktop 1280×720 and mobile 360×800 checks passed on both routes with zero horizontal overflow and no broken rendered images. Desktop used the standard header; 360px used the fixed Call/Directions bar.
- At 360px the browser selected `/81-market-demo/images/exterior-mural-mobile-480.avif`, matching the responsive preload and avoiding a duplicate 720px priority request.
- Clicking from home to reviews, directly hard-refreshing `/81-market-demo/reviews/`, then using browser Back and Forward preserved the correct H1, `data-route`, title, canonical, and repository prefix.
- Observed scripts, styles, fonts, favicon, logos, hero, and product images all loaded beneath `/81-market-demo/`. Browser console and warning logs remained empty; no hydration or MIME errors occurred.
- Output assertions found zero localhost/127.0.0.1 literals and zero actionable domain-root URL leaks across Pages HTML, JavaScript, CSS, XML, and text. Both pages retain `noindex, nofollow, noarchive, nosnippet`; there is no generated `404.html` fallback.

## Final browser viewport QA

Both routes were measured at 320×568, 360×800, 568×320, 667×375, 844×390, and 1440×900 against the production preview.

- Every case reported `document.documentElement.scrollWidth === innerWidth`; the progressive reveal transforms no longer create transient horizontal overflow.
- H1s and primary actions were inside the first viewport and clear of both the header and fixed action bar in all five compact/short-height sizes. The fixed Call/Directions bar appeared at 320, 360, 568×320, 667×375, and the special 844×390 breakpoint; it stayed hidden at 1440×900.
- Homepage and review-page first-view actions remained visible at all sizes. At 844×390 the review action finished above the centered 520px action bar; at 320×568 the compact layouts retained clear CTA/bar separation.
- Priority hero/reviews elements entered their final reveal state after mount. Shop image masks were browser-verified through a group-root observation proxy, remained revealed after scrolling away and back, and all route reveal targets completed after a full-page pass.
- All seven rendered homepage images completed with nonzero natural dimensions after the lazy-load pass. The 360px hero selected the 480px mobile AVIF; the 1440px hero selected the 1440px desktop AVIF.
- Escape returned focus to the mobile menu trigger. Selecting Shop from the mobile menu closed it, updated `#shop`, and deliberately focused `#shop-title` rather than the document body.
- Browser console/warning logs were empty on both routes throughout the viewport, reveal, navigation, image, and carousel checks. Automated link integrity also passed every local asset, anchor, route, and safe external-link assertion.
- The short-landscape CSS branch was measured as fully static. Its exclusion for `.review-track` was then browser-tested at 667×375: Next changed the active slide to 2/6 and the computed track matrix moved with it, preserving visual/ARIA parity.
- The OS-level reduced-motion branch and the document-hidden timer gate are locked by production-CSS/source assertions; the interactive browser matrix separately confirmed the equivalent short-landscape static composition and the out-of-view timer stop.

## Progressive editorial motion and static fallbacks

- Both routes now use progressive editorial choreography: base SSR/no-JS content remains fully visible, JavaScript adds the reveal-ready state only after mount, and pending motion styles are scoped to that enhanced state.
- Motion-safe clients use a 12% `IntersectionObserver` threshold with a lower-viewport root margin. Stable group roots are observed so fully clipped image/text masks cannot suppress their own observer entry; every reveal batch is marked once and immediately unobserved. The market-window hero, separately observed Shop product moments, Sip shutter/list, `03 / Talk of the Lakes` proof, Visit/FAQ panels, reviews-edition cover, review-card sequence, and invitation actions do not replay on scroll.
- The previous infinite image drift is removed. Default hero motion is a one-shot 1.8-second `hero-image-settle` animation with one iteration and `forwards` fill, plus the one-time four-edge frame draw and copy reveal.
- The hero image remains an actual `<img>` in an art-directed `<picture>`, eager/high priority, rather than a CSS background.
- With JavaScript unavailable, no ready/pending class is added and all content stays visible. If `IntersectionObserver` is unavailable, the hook reveals everything instead of hiding content.
- Production CSS and the motion hook provide a complete `prefers-reduced-motion: reduce` state: all reveal content and frame lines are immediately composed with animation/transitions removed, smooth scrolling is disabled, and the carousel stays a static review grid.
- At `max-height: 500px` in landscape, reveal content and frame lines also use the fully visible static composition so short screens never wait on or clip editorial motion.
- `tests/editorial-choreography.test.mjs` and `tests/motion-a11y.test.mjs` assert exact labeling, raw no-JS visibility, one-shot reveal orchestration, enhanced-state gating, short-landscape/reduced-motion fallbacks, and final minified hero/review-grid CSS.

## Carousel lifecycle and keyboard accessibility

- SSR and the first client render use `review-carousel--static`: all six reviews are present as a visible grid with no carousel role, tab stop, handlers, controls, live region, transform, or slide `aria-hidden`. After mount, the component enhances only when `prefers-reduced-motion` is false; reduced-motion users remain on the same static contract.
- Rotation is allowed only when the surrounding reviews section is at least 55% visible and `document.hidden` is false. Leaving the threshold or hiding the document clears the active timer through the derived rotation state without changing explicit autoplay intent.
- User autoplay intent remains separate from focus/hover/drag and lifecycle gates. Ordinary keyboard focus and every manual navigation interaction persistently set intent to paused; blur clears only the transient focus gate and never rewrites paused intent to playing. A pointer-down marker prevents focus-before-click from inverting the Pause/Play action shown on the rotation control. Deliberate Play sets intent to playing, but focus and hover continue to gate actual rotation until the interaction leaves. Swipe and previous/next/keyboard navigation retain modular wraparound.
- The visible counter remains non-live. Only explicit button, keyboard, or swipe navigation writes the polite announcement; timer-driven movement does not.
- Eight focused carousel tests cover intent versus actual rotation, 55% section and document-visibility gates, persistent focus/manual Pause intent, transient focus/hover gates, the executable pointerdown → focus → click state sequence, manual-only announcements, explicit Enter/Space activation, and the SSR/reduced-motion static enhancement contract. The production motion assertion checks the shipped static-grid CSS.
- Final 360px Pages-prefix regression began with focus outside the carousel, 68.5% review-section visibility, `data-autoplay-intent="playing"`, and actual rotation playing. Clicking the visible Pause once committed `paused`, exposed Play with `aria-pressed="true"`, and held Review 2 unchanged for 7.3 seconds while focused. After focus moved to the menu trigger, it remained paused on Review 2 for another 7.3 seconds; blur did not restart it.
- With the same rotation control focused, Space committed Pause and Enter committed Play; the label, `aria-pressed`, intent, and waiting state changed together. While focus remained inside, Play correctly waited. After focus/hover left and the section returned to 68.5% visibility, actual state became playing and Review 2 advanced exactly once to Review 3 over the next 7.3-second interval. Existing manual Next/Previous/swipe wrap, track/ARIA parity, and fixed-bar focus-clearance checks remain clean.

## Mobile-menu focus recovery

- Source-level assertions verify that Escape restores focus to the menu trigger, same-page links deliberately transfer focus to their target heading, modified clicks retain native navigation, missing targets fall back to the trigger, and reduced-motion users receive instant rather than smooth scrolling.
- Browser QA confirmed Escape focus recovery and same-page Shop focus transfer at 360×800.

## Links, imagery, metadata, and console

- Automated link-integrity checks passed for every local `href`, `src`, `srcset`, route, and hash target in both prerendered documents.
- Prerender/source assertions cover all intended image alternative text, reject remote Facebook CDN sources, and verify every built local `href`, `src`, `srcset`, route, and hash target.
- Every built external `target="_blank"` link is required to include both `noopener` and `noreferrer`.
- The exact Google review destination remains `https://www.google.com/search?q=81+Market+Waupaca&ludocid=3505325592995234156#lrd=0x88010b320f32a121:0x30a56b0e0891016c,3,,,`.
- Phone remains `tel:+19205724208`; event email remains `mailto:sassyblond68@yahoo.com`; directions use the exact matched Place ID listing.
- Final post-motion browser logs contained no console errors or warnings; responsive `currentSrc` selection matched the expected local desktop/mobile hero candidates.
- Local canonicals: `http://localhost:4174/` and `http://localhost:4174/reviews/`.
- Pages canonicals: `https://owenlencki.github.io/81-market-demo/` and `https://owenlencki.github.io/81-market-demo/reviews/`.
- Both routes retain unique title/description/Open Graph/Twitter fields and `noindex, nofollow, noarchive, nosnippet`.
- Homepage schema types: `Store`, `FAQPage`. Reviews schema type: `Store`. No review-rating schema is emitted.

## Exterior image provenance and performance

- Hero original is the official Facebook photo at `https://www.facebook.com/photo/?fbid=734944052062306&set=a.431969209026460`, posted by 81 Market on February 21, 2024 and observed as its current profile image on 2026-08-11.
- Original downloaded resolution is 2048×1536; SHA-256 is `37a4ca933778d0c859da48f43c3447aa7e94278acaef8580efb03e0c97d0c20b`.
- Six wide and six mobile derivatives were generated locally as AVIF/JPEG. Desktop AVIF weights are 63–203 KB; mobile AVIF weights are 78–196 KB.
- The full stable permalink, observed temporary CDN delivery URL, exact dimensions, intended uses, cautions, and SHA-256 for every derivative are recorded in `assets/SOURCES.md`.
- The page never hotlinks the source asset. Identifiable adults are presented only as an unnamed group in official location imagery; live reuse still requires client approval.

## Final scope check

- Complete homepage and separate `/reviews/` experience: present.
- Distinctive authentic exterior hero with responsive preload, one-shot motion, mobile art direction, and reduced-motion fallback: present.
- Usable navigation, sticky actions, verified NAP/hours/offerings/reviews, and exact Google review CTA: present.
- Build-time prerendered visible content and route metadata/schema: present.
- Discreet Vaelro footer credit uses the `eight-one-market` campaign slug.
- A future GitHub Pages workflow is present with the required pinned official action SHAs, `npm ci`, `npm run pages:check`, and a dist-only upload. No repository initialization, commit, push, deployment, account/domain change, external write, or live data submission occurred.
- Local root-mode and Pages project-subpath builds are both verified. The existing assigned localhost demo remains on port 4174; the isolated port-4184 Pages test server was stopped after QA.
