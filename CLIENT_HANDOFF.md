# Client Website Handoff Document

## Project Overview

**Client name:** UNKNOWN [VERIFIED — the assignment supplies no contracting contact; a Town of Farmington June 15, 2026 packet names Lori A. Sasse only as agent for Little Black Dog Designs, LLC, DBA 81 Market, so no client or ownership role is assumed]

**Business name:** 81 Market [VERIFIED — Google Business Profile and official Facebook display name, checked 2026-08-11]

**Industry:** Local Retail & Restaurants — retail path [INFERRED — verified Store category and mixed retail/bar offering]; Google primary category “Store” [VERIFIED — Google Maps place record, checked 2026-08-11]

**Location:** King / Waupaca Chain O’Lakes, with postal NAP in Waupaca, Wisconsin [VERIFIED — official website describes “downtown King, WI”; Google Business Profile uses Waupaca postal address]

**Contracted tier:** SPEC DEMO — no contract. Homepage-scale demo with the user’s explicit `/reviews` route override. Hard build cap 1–2 hours (Sales & Discovery Playbook §2). [VERIFIED — DEMO-mode assignment and scope override]

**Scope limits:** Complete homepage plus a separate `/reviews` page, usable navigation, static SEO foundations, visible FAQ/schema, `robots.txt`, and a small sitemap. The code supports localhost and a prepared future GitHub Pages project base, but no repository creation, push, deployment, domain work, or account change was authorized or performed. No ecommerce, real form transmission, analytics, or additional service pages. [VERIFIED — explicit user scope overrides]

**Gates:** N/A — pre-contract sales asset. This document authorizes a demo build only; any client deliverable still requires Stage 0 gates (contract, deposit, content). [VERIFIED — DEMO-mode process]

**Brief source:** Cold-Start Processor v1.3 — DEMO mode · Research date: 2026-08-11 [VERIFIED — assignment and research log]

**Website purpose:** Help nearby residents and Chain O’Lakes visitors understand what 81 Market offers, trust the experience, and plan an in-person visit. [INFERRED — Store category + official “Sip & Shop” positioning + review themes]

**Primary action:** Get Directions to the verified Google Maps listing. [INFERRED — Local Retail & Restaurants retail conversion pattern + no verified online store]

**Current website:** `https://the81market.com/` redirects to `https://the81market.wordpress.com/`; it is an official brochure with authentic copy and imagery but no navigation, review proof, meaningful CTA, weekly hours, or strong raw-HTML SEO. [VERIFIED — official Facebook link + redirect and page audit, 2026-08-11]

## Brand Identity

**Brand colors:** Black and white are the verified logo colors. Use a restrained warm amber/balsamic accent derived from authentic liquor, wood, and olive-oil photography; the accent is a design inference, not an official brand color. [VERIFIED — official logo and photos] [INFERRED — photo-derived accent]

**Logo:** A usable official black-and-white `EIGHT ONE / N° / 81 / MARKET / WAUPACA WISCONSIN` mark is saved locally at `assets/originals/81-market-logo.png`. [VERIFIED — official website image URL]

**Font preferences:** Use Literata for display headings and Jost for body/UI text. [VERIFIED — official WordPress typography] The pairing should be self-hosted and used consistently. [INFERRED — preserve the existing editorial brand cue]

**Tone/voice:** Exuberant, conversational, locally proud, customer-grateful, and comfortable with “the 81.” [INFERRED — official copy and recent Facebook writing] Exact samples: “We strive to bring you local, Wisconsin made products in every area we can. By supporting our business, you are supporting many other local businesses.” [VERIFIED — official website] “So much fun in the 81 this weekend! Huge shout out to all our customers that help us do what we love!!” [VERIFIED — official Facebook post visible 2026-08-11]

**Visual direction:** A high-contrast black-and-white editorial retail system with warm product photography, an intentional spacing rhythm, one 12px radius language, and restrained amber accents for actions, review stars, section markers, and focus. [INFERRED — logo, official photography, and competitor scan] **Signature visual moment:** a full-bleed official exterior image centered on 81 Market’s lake-labeled Chain O’Lakes wall mural, framed by a fine animated “market window” perimeter and a one-shot cinematic image settle. The mobile route uses a dedicated vertical crop; reduced-motion users receive the complete static composition. [INFERRED — user hero direction + official exterior imagery + implemented motion system]

**Motion direction:** Both routes use one-shot progressive editorial choreography for imagery, copy, proof, and actions. Base SSR/no-JS markup remains fully visible; motion-safe clients enhance after mount and reveal each observed element once; reduced-motion users and short landscapes at `max-height: 500px` receive the fully composed static presentation. [VERIFIED — implemented motion hook/CSS and automated source/production assertions]

## Target Audience

**Primary customer:** Residents, gift shoppers, and visitors spending time around King and the Waupaca Chain O’Lakes who want distinctive gifts, gourmet foods, lake-day items, or a social shopping stop. [INFERRED — official product list, location language, and Google review content]

**What the customer is feeling when they search:** Curious but unsure whether 81 Market is primarily a shop, bar, or event space; they need a fast picture of the experience, current hours, and directions. [INFERRED — mixed verified offering set + current website information gaps]

**What the customer needs to believe to take action:** That the selection is genuinely varied, the atmosphere is welcoming, the staff is friendly, and the destination is worth adding to a King/Chain O’Lakes visit. [INFERRED — recurring verified Google review topics “unique items,” “friendly staff,” “atmosphere,” and “choices,” checked 2026-08-11]

## Pages to Build

Homepage and `/reviews` only. [VERIFIED — explicit user scope override] Homepage navigation uses real anchors; the Reviews item routes to `/reviews`; all other navigation destinations are valid sections or verified external actions. [INFERRED — smallest usable two-route architecture]

### Homepage

**Headline:** “Sip, shop & discover something new in King.” [INFERRED — verified “Sip & Shop” positioning + King location; 8 words]

**Subheadline:** “Specialty gifts, gourmet foods, lake-day finds and a full bar—together near the Chain O’Lakes.” [VERIFIED — official website offerings and locality language]

**Review section label:** `03 / Talk of the Lakes` [VERIFIED — implemented homepage copy and exact source/prerender assertion]

**Hero visual:** `assets/originals/exterior-mural.jpg`, downloaded from the official 81 Market Facebook photo `https://www.facebook.com/photo/?fbid=734944052062306&set=a.431969209026460` and converted to wide desktop plus vertical mobile AVIF/JPEG crops. The photo shows the actual exterior wall and Chain O’Lakes mural with a group gathered below; no pictured person is named or assigned a business role. [VERIFIED — official Facebook photo, visual inspection, local hash register]

**Trust signal for hero:** 4.8 stars from 31 Google reviews. [VERIFIED — Google Maps listing, checked 2026-08-11]

**Services to feature:** Olive oils, balsamics, gourmet foods, jams, dips, pasta, and snacks; specialty liquors, wine, cocktails, and a full bar; gifts, clothing, décor, books, barware, and kitchen goods; lake-day essentials including beach towels, swimsuits, bags, hats, and sandals. [VERIFIED — official website]

**Differentiators:** Reviewers repeatedly mention friendly staff (6 reviews), unique items (4), atmosphere (4), clothing (3), gift items (2), gourmet food (2), and the shopping experience (2). [VERIFIED — Google Maps review-topic filters, checked 2026-08-11] Official copy also states an intention to bring in Wisconsin-made products where possible. [VERIFIED — official website]

**Social proof:** “What a fun store! Wide variety of home decor, gourmet foods, perfect baby gifts, and the best selection of sweatshirts and T-shirts! An added bonus is being able to have a cocktail or mocktail while you shop!” — Sarah Ogden, via Google. [VERIFIED — Google Maps, displayed as a 5-star review, checked 2026-08-11] “This shop is a gem. Not only does it carry unusual items (try the balsamic vinegar!) it is gorgeous inside--one of those shops that is both friendly and serene. And if all you want is a t-shirt, the quality is great. I wish I lived closer!” — Charlotte Rogan, via Google. [VERIFIED — Google Maps, displayed as a 5-star review, checked 2026-08-11] “This great boutique/classy al fresco bar is definitely a Can't Miss on your next Chain O'Lakes excursion. The proprietors are friendly and funny and helpful, the items available for purchase are unique and beautiful, and the collection is super-eclectic. There's a gift for everyone on your list at 81 Market!” — Molly Stone, via Google. [VERIFIED — Google Maps, displayed as a 5-star review, checked 2026-08-11]

**FAQ questions:** What can I shop for at 81 Market? Can I have a drink while I shop? What are the current weekly hours? Does 81 Market rent space for private events? [VERIFIED — official website offerings + Google hours] Answers must be visible, answer-first, and 40–60 words. [VERIFIED — Vaelro build rules]

### Service Pages

None — this is a two-route spec demo and the verified offerings are grouped on the homepage. [VERIFIED — explicit user scope override]

### About Page

No separate About route is included. An editorial local-commitment aside reuses the official Wisconsin-made/local-business-support message; King/Chain O’Lakes locality and the shop-and-sip identity appear in the surrounding homepage content. [VERIFIED — official website and implemented scope] No founding year, family-owned claim, owner biography, or unverified staff identity appears. [VERIFIED — evidence discipline]

### Contact Page

Homepage Visit section only. [VERIFIED — user scope]

- Phone number: `(920) 572-4208` [VERIFIED — Google Business Profile, 2026-08-11]
- Email: `sassyblond68@yahoo.com` for private-event inquiries [VERIFIED — official website, 2026-08-11]
- Physical address: `N2728 County Rd QQ, Waupaca, WI 54981` [VERIFIED — Google Business Profile, copied character-for-character, 2026-08-11]
- Hours: Monday–Tuesday closed; Wednesday 10 AM–5 PM; Thursday 10 AM–6 PM; Friday–Saturday 10 AM–5 PM; Sunday 10 AM–3 PM. [VERIFIED — Google Maps weekly hours, 2026-08-11; holiday warning was visible on the research date]
- Preferred contact method: Directions first, phone second, event email only in the event-rental context. [INFERRED — Local Retail conversion pattern + public contact emphasis]

### Additional Pages

`/reviews`: visible aggregate rating/count, six exact public Google review quotations, transparent source labels, accessible browsing controls where applicable, and a prominent Google review action. [VERIFIED — explicit user scope override + Google review evidence]

## Specific Functionality Requested

- Two usable logical routes: `/` and `/reviews`, with route-level lazy loading and valid navigation. The shared base helper emits `/81-market-demo/` and `/81-market-demo/reviews/` in Pages mode and strips that base before browser/SSR route resolution. [VERIFIED — explicit user scope and Pages preparation]
- Build-time prerendering so `dist/index.html` and `dist/reviews/index.html` contain their H1, primary copy, NAP, review content, unique title/description/canonical/noindex, and applicable JSON-LD before JavaScript. [VERIFIED — explicit user technical requirement]
- One-shot progressive editorial choreography spans both routes. Pending reveal styles are activated only after JavaScript mount, each IntersectionObserver target is revealed once and unobserved, and the unenhanced raw HTML remains fully visible. Missing IntersectionObserver support, reduced-motion preference, and short landscapes at `max-height: 500px` resolve to a fully visible static composition. [VERIFIED — implementation and automated editorial/motion assertions]
- Homepage horizontal review carousel using verified reviews only, with touch/pointer swipe, truthful Pause/Play intent, previous/next, keyboard arrows/Home/End, visible focus, manual-only polite status, and modular wraparound. Ordinary keyboard focus and every manual navigation action persistently set user intent to paused; blur never rewrites paused intent to playing. A pointer-down marker prevents focus-before-click from inverting the action displayed by the rotation control. Deliberate Play sets intent to playing, while active focus/hover remain transient rotation gates until the interaction leaves. [VERIFIED — explicit user accessibility requirement + implementation + executable state-sequence assertions + final 360px pointer/Space/Enter browser regression, 2026-08-11]
- Carousel SSR and the initial client render expose all six reviews through the stable `review-carousel--static` grid contract, without carousel/slide roles, tab stop, handlers, controls, live region, transform, or `aria-hidden`. After mount it enhances only if reduced motion is false. Autoplay additionally requires at least 55% visibility of the surrounding review section and `document.hidden === false`; losing either lifecycle gate stops rotation without discarding explicit Pause/Play intent. [VERIFIED — implementation, prerender output, and focused carousel assertions]
- Responsive height/orientation rules are implemented and browser-verified on both routes at 320×568, 360×800, 568×320, 667×375, 844×390, and 1440×900, with no horizontal overflow and with H1s/actions clear of the fixed bar. Same-page mobile navigation and Escape deliberately restore or transfer focus. [VERIFIED — final production browser QA, 2026-08-11]
- The homepage image preload uses matching `imagesrcset`/`imagesizes`, and raw-HTML assertions lock the mobile/desktop candidate sets while `/reviews` omits the hero preload. At 360px/DPR1 the browser selected the intended local 480px AVIF; at 1440px it selected the local 1440px AVIF. [VERIFIED — production raw HTML and final browser QA]
- Full `/reviews` experience with verified excerpts only and a prominent external Google review action. [VERIFIED — explicit user scope]
- The visible CTA label is `Leave a Google review`; it uses the exact live-listing URL that opened the “81 Market” Google review composer during the 2026-08-11 browser check: `https://www.google.com/search?q=81+Market+Waupaca&ludocid=3505325592995234156#lrd=0x88010b320f32a121:0x30a56b0e0891016c,3,,,`. [VERIFIED — Google live UI + user oversight link]
- Visible FAQ plus `FAQPage` JSON-LD and factual `Store` schema. Google-sourced rating and review content remains visible and clearly attributed, but is intentionally excluded from the business’s own `Store` JSON-LD. [VERIFIED — explicit user SEO policy + verified Google proof]
- Store schema and social metadata use an absolute URL for the locally stored exterior image: `http://localhost:4174/images/exterior-mural-1440.jpg` in local mode and `https://owenlencki.github.io/81-market-demo/images/exterior-mural-1440.jpg` in Pages mode. Neither hotlinks Facebook’s temporary CDN delivery URL. [VERIFIED — implementation and dual-mode raw-HTML assertions]
- Route meta uses `noindex, nofollow, noarchive, nosnippet`; this per-page directive is the operative indexing instruction for the public demo. Generated `robots.txt` contains `User-agent: *`, `Allow: /`, no `Disallow`, and the exact mode sitemap. The Pages copy is served below the repository subpath and is informational rather than an origin-root crawler policy. Robots/noindex are not access control; private or authenticated hosting is the only stronger protection for a nonpublic review. Local canonicals/sitemap use `http://localhost:4174/` and `/reviews/`; Pages mode uses `https://owenlencki.github.io/81-market-demo/` and `/reviews/`. [VERIFIED — explicit user SEO/Pages policy + implementation and dual-mode output assertions]
- No contact form is required; if a demo-only interaction is added, it must send no network request and clearly state that fact. [VERIFIED — user scope]
- The current suite contains 22 tests across nine files: geometry/short-height behavior (3), deployment output/base/robots/sitemap policy (3), exact label/no-JS/editorial choreography (3), link integrity (1), menu focus semantics (1), minified reduced-motion CSS (1), route raw HTML/metadata/schema (2), and carousel behavior/lifecycle/state/static enhancement (8). Final local `npm run check` passed 21 with one intentional Pages-only skip; exact `npm run pages:check` passed 22/22 and left `dist/` in Pages mode. [VERIFIED — dual-mode automated QA, 2026-08-11]
- **Final browser QA status:** PASS. The full local viewport matrix remains clean. The exact Pages build additionally passed 1280×720 and 360×800 on both prefixed routes, reviews hard refresh, home/reviews navigation, Back/Forward, responsive hero selection, assets/MIME, zero overflow, and zero console/hydration errors. [VERIFIED — final local and Pages production browser QA, 2026-08-11]

## Assets Available

- Logo files: Official monochrome logo saved at `assets/originals/81-market-logo.png`. [VERIFIED — official website]
- Photos: Nine authentic photos plus the official logo are saved locally in `assets/originals/`. The hero uses the official Facebook exterior mural; product/interior imagery comes from the official WordPress library and covers olive oils, a gourmet basket, candles/books, décor, merchandise, and the Sip & Shop atmosphere. No pictured person is identified in page copy. [VERIFIED — official source files; visual inspection 2026-08-11]
- Existing copy/content: Official product, “Sip & Shop,” patio/full-bar, Wisconsin-made, lake-day, and event-space copy is available for evidence-grounded adaptation. [VERIFIED — official website]
- Testimonials/reviews: Google rating 4.8 from 31 reviews and at least six exact attributable public quotations are verified. [VERIFIED — Google Maps, 2026-08-11]
- Brand guidelines: No standalone guideline document was found; derive the system from the official monochrome mark, Literata/Jost typography, and authentic warm product photography. [VERIFIED — source audit] [INFERRED — visual system]

## Competitive Context

Turners Fresh Market uses authentic farm imagery, seasonal promotion, store details, and direct contact on a white/charcoal/green system. [VERIFIED — `https://turnersfreshmarket.com/index.html`, 2026-08-11] Main Street Marketplace uses storefront photography, immediate hours, Shopify navigation, and an olive/black/white palette. [VERIFIED — `https://mainstreetwaupaca.com/`, 2026-08-11] Chez Posh uses a conventional retail top nav, real storefront imagery, editorial story/vendor sections, and a cream/deep-blue/gold palette. [VERIFIED — `https://www.chezposh.com/`, 2026-08-11] Shared conventions are authentic product/location imagery, current categories, visible hours/location, and visit/shop actions. [INFERRED — three-site comparison] The execution lever is the business-specific Chain O’Lakes exterior mural, treated as a full-bleed editorial market window with clear visit actions and review proof. [INFERRED — competitor gaps + verified brand asset]

## Open Questions

- Who is the contracting contact, and what ownership/title language—if any—may be published for Lori A. Sasse? [VERIFIED — the assignment supplies no contact and the municipal record verifies only an agent role]
- Should event inquiries continue to use `sassyblond68@yahoo.com`, or is there a newer preferred address? [VERIFIED — current official website publishes this address; currentness is unconfirmed]
- Is the phrase “area’s largest selection” supportable with current inventory data? [VERIFIED — official website makes the claim] It is omitted from the demo until independently supported. [INFERRED — claim-risk control]
- Which product categories and seasonal items should be prioritized today, and which are no longer stocked? [INFERRED — retail inventory changes]
- Does “in-store pickup” connect to an active public ordering path? [VERIFIED — Google attribute says in-store pickup] No online-order CTA is included because no verified public ordering destination was found. [INFERRED — conservative action design]
- May identifiable customer/staff photos be used in a future live site, and who appears in the Jan 2026 portrait? [VERIFIED — official sources publish people images without identity labels]
- Should “King” or “Waupaca” lead future search targeting? [VERIFIED — official copy uses King while the postal address uses Waupaca]
- An indexed Facebook snippet once displayed N2724, while Google, the official website, the Facebook About panel, tourism listing, and municipal records use N2728. [VERIFIED — source comparison] Confirm the incorrect snippet is stale before any live launch. [INFERRED — NAP cleanup recommendation]

## Assumptions Made

- Directions is the highest-value first action because 81 Market is a physical store without a verified public ecommerce destination. [INFERRED — Store category + source audit]
- “King” is suitable for visitor-facing locality language while Waupaca remains the exact postal NAP. [INFERRED — official copy + Google address]
- The official exterior-mural group image may be used as atmosphere/location proof in the localhost concept because it was publicly posted by the business; no person is identified or presented as owner/staff. Client approval or replacement photography is still required for any live launch. [INFERRED — authenticity and rights-safe usage boundary]
- Warm amber may be used as the single accent because it is present in authentic liquor/wood/product imagery, although the official mark itself is monochrome. [INFERRED — photo palette]
- Current review excerpts remain accurate as of the research date but should be rechecked before any live launch. [INFERRED — review data can change]

## Build Notes for Claude Code

- Follow all universal Vaelro rules and apply the Local Retail & Restaurants retail override. [VERIFIED — industry mapping]
- Use ordinary React + Vite + TypeScript + Tailwind with a normal `src/` and `public/` structure. [VERIFIED — explicit user technical direction]
- Preserve the code-only boundary: do not add an alternate framework, service-specific application scaffold/runtime, background service, database, or authentication layer. The only deployment preparation is the requested static Pages workflow. [VERIFIED — explicit user technical boundary and Pages override]
- Keep localhost root mode on port 4174 and Pages mode configurable with `SITE_BASE=/81-market-demo/`, `SITE_ORIGIN=https://owenlencki.github.io`, and `SITE_URL=https://owenlencki.github.io/81-market-demo`. Do not initialize git, create/push a repository, or deploy from this handoff. [VERIFIED — explicit user direction]
- Build-time prerender both routes and run automated assertions against final raw HTML. [VERIFIED — explicit user technical direction]
- Use only the verified content above; no untagged business claims may enter the demo. [VERIFIED — evidence discipline]
- All external links use `target="_blank"` where appropriate and `rel="noopener noreferrer"`. [VERIFIED — explicit user safety requirement]
- Use local responsive image derivatives; never hotlink. Maintain `assets/SOURCES.md`. [VERIFIED — explicit user asset requirement]
- **HARD CAP: 1–2 build hours.** Past 2 hours, stop — the scope is wrong (Sales & Discovery Playbook §2). [VERIFIED — DEMO-mode process]
- **Mobile-first is the whole game: this demo will be shown to the owner on a phone.** QA at 360px. Hero, directions, phone, reviews, and thumb-zone visit action are the demo. [VERIFIED — DEMO-mode process + user QA requirement]
- User scope override adds `/reviews`, static metadata/schema, `robots.txt`, sitemap, and raw-HTML assertions. [VERIFIED — explicit user override]
- Descope analytics, wired forms, ecommerce, service pages, legal pages, live inventory, booking, and all external writes. [VERIFIED — explicit user scope]
- Keep the page-level `noindex, nofollow, noarchive, nosnippet` directive on both public-demo routes. `robots.txt` must allow `/` and list the exact mode sitemap; it must never use `Disallow`. Treat the Pages project-subpath robots file as informational, not origin enforcement, and use private or authenticated hosting whenever stronger nonpublic protection is required. [VERIFIED — explicit user SEO policy]
- Use the discreet footer disclosure `Local concept preview by Vaelro.` linking to `https://vaelro.co/?utm_source=client_site&utm_medium=footer_credit&utm_campaign=eight-one-market`. [VERIFIED — explicit overseer disclosure direction and implementation]
- Palette: verified black/white mark plus one photo-derived amber accent. Vaelro’s own brand system does not apply. [VERIFIED — official logo] [INFERRED — accent]
- If this demo converts, any real build starts only after Stage 0 gates clear and content is confirmed. [VERIFIED — DEMO-mode process]
