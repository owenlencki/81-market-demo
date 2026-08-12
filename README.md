# 81 Market code-only demo

An ordinary React + Vite + TypeScript + Tailwind demo with a complete homepage,
a dedicated reviews page, locally stored first-party imagery, accessible review
controls, responsive motion, and build-time prerendered HTML. The same source
supports the default localhost root and a future GitHub Pages project subpath.

## Requirements

- Node.js 20.19 or newer
- npm 10 or newer

## Install

```bash
npm ci
```

If the lockfile is intentionally unavailable, use `npm install` once instead.

## Localhost workflow

```bash
npm run dev
```

Open:

- `http://localhost:4174/`
- `http://localhost:4174/reviews/`

The default mode keeps Vite base `/`, local canonicals, and strict port `4174`.

To build, verify, and preview that mode:

```bash
npm run check
npm run preview
```

## GitHub Pages project-site workflow

The prepared future target is repository `owenlencki/81-market-demo`:

- `https://owenlencki.github.io/81-market-demo/`
- `https://owenlencki.github.io/81-market-demo/reviews/`

Run the exact Pages-mode lint, build, prerender, and output assertions with:

```bash
npm run pages:check
```

Preview the resulting project-subpath build locally with:

```bash
npm run pages:preview
```

Then open `http://localhost:4174/81-market-demo/`. The reviews route supports a
direct hard refresh at `http://localhost:4174/81-market-demo/reviews/`.
All dev and preview scripts use strict port `4174`; stop the currently running
server before switching between them.

The Pages scripts set the following values exactly:

```text
SITE_BASE=/81-market-demo/
SITE_ORIGIN=https://owenlencki.github.io
SITE_URL=https://owenlencki.github.io/81-market-demo
```

`npm run pages:build` is also available when a Pages build is needed without
the separate lint step. Do not set Vite base to `./`.

## Build output and checks

Both modes generate real, refreshable route documents:

- `dist/index.html`
- `dist/reviews/index.html`

They include route-specific H1 copy, NAP, review content, titles, descriptions,
canonicals, Open Graph/Twitter metadata, `noindex` directives, and applicable
JSON-LD before JavaScript runs. The build also generates a mode-correct
`dist/sitemap.xml` with exactly two URLs and `dist/robots.txt`. It does not
create a catch-all `404.html`.

Generated `robots.txt` is intentionally informational: it emits
`User-agent: *`, `Allow: /`, and the mode-correct absolute sitemap URL, and it
never emits `Disallow`. On GitHub Pages, the file lives below the repository
subpath, so it is not the origin-root robots policy and cannot enforce crawler
behavior for `github.io`. The page-level
`noindex, nofollow, noarchive, nosnippet` meta directive is the public-demo
indexing instruction. Robots directives are not access control; private or
authenticated hosting is the only stronger protection for a nonpublic review.

Useful commands:

```bash
npm run lint
npm run test:html
npm run build
npm run check
npm run pages:build
npm run pages:check
```

`npm run test:html` expects an existing `dist/` and the same `SITE_*` values
that created it; normally use `npm run check` or `npm run pages:check` so that
contract is automatic. Automated checks cover raw
HTML, metadata/schema policy, exact sitemap routes, deployment-base integrity,
local files and anchors, responsive preloads, no-JS and reduced-motion behavior,
short-height geometry, menu focus recovery, and carousel lifecycle/state
semantics.

The included `.github/workflows/deploy-pages.yml` is a future Pages workflow. It
installs from the lockfile, runs `npm run pages:check`, and uploads only `dist/`.
No repository was created, no Git operation was performed, and nothing was
deployed while preparing this folder.

## Content and safeguards

- Homepage itinerary: `01 / Shop`, `02 / Sip`, `03 / Talk of the Lakes`,
  `04 / Visit`, and `05 / Good to know`.
- `/reviews/` contains the verified Google excerpts and exact Google review
  destination.
- Every page remains `noindex, nofollow, noarchive, nosnippet`.
- Review autoplay treats ordinary keyboard focus, Previous/Next/arrow/Home/End,
  and swipe as a persistent user Pause intent; leaving focus never changes that
  paused intent back to playing.
  A pointer-down marker keeps focus-before-click from reversing the visible
  Pause/Play action. Deliberate Play changes user intent to playing, while focus
  and hover remain transient rotation gates until the interaction leaves.
- There is no analytics, live-submission form, authentication, database, or
  hosting-specific application runtime.
- The exterior hero remains locally stored and fully documented in
  `assets/SOURCES.md`; identifiable adults are shown only as an unnamed group,
  and live reuse still requires client approval.
