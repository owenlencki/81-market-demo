import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function read(relativePath) {
  return readFile(path.join(projectRoot, relativePath), "utf8");
}

function occurrences(value, phrase) {
  return value.split(phrase).length - 1;
}

test("Talk of the Lakes label is exact and route-specific", async () => {
  const [homeSource, reviewsSource, homeHtml, reviewsHtml] = await Promise.all([
    read("src/pages/HomePage.tsx"),
    read("src/pages/ReviewsPage.tsx"),
    read("dist/index.html"),
    read("dist/reviews/index.html"),
  ]);

  assert.equal(occurrences(homeSource, "03 / Talk of the Lakes"), 1);
  assert.equal(occurrences(reviewsSource, "03 / Talk of the Lakes"), 0);
  assert.equal(occurrences(homeHtml, "03 / Talk of the Lakes"), 1);
  assert.equal(occurrences(reviewsHtml, "03 / Talk of the Lakes"), 0);
  for (const content of [homeSource, reviewsSource, homeHtml, reviewsHtml]) {
    assert.doesNotMatch(content, /Word around the lakes/i);
  }
});

test("raw HTML remains a complete visible experience before JavaScript", async () => {
  const [homeHtml, reviewsHtml] = await Promise.all([
    read("dist/index.html"),
    read("dist/reviews/index.html"),
  ]);

  for (const html of [homeHtml, reviewsHtml]) {
    assert.doesNotMatch(html, /class="[^"]*is-reveal-ready/);
    assert.doesNotMatch(html, /class="[^"]*is-revealed/);
    assert.doesNotMatch(html, /data-reveal-state=/);
  }

  for (const label of ["01 / Shop", "02 / Sip", "03 / Talk of the Lakes", "04 / Visit", "05 / Good to know"]) {
    assert.match(homeHtml, new RegExp(label.replace("/", "\\/")));
  }
  for (const alt of [
    "A group gathered outside 81 Market beneath its white Chain O’Lakes mural",
    "An 81 Market gourmet gift basket with olive oil, pasta, dip, and sauce",
    "Candles, books, and home goods arranged inside 81 Market",
    "A playful home and dog décor display inside 81 Market",
    "Adult customers enjoying drinks together inside 81 Market",
  ]) {
    assert.ok(homeHtml.includes(`alt="${alt}"`), `Missing raw image alt: ${alt}`);
  }
  assert.match(homeHtml, /review-carousel review-carousel--static/);
  assert.equal(occurrences(homeHtml, 'class="review-slide"'), 6);
  assert.doesNotMatch(homeHtml, /class="carousel-controls"/);
  assert.match(reviewsHtml, /<h1[^>]*>The kind of place people tell friends about\.<\/h1>/);
  assert.equal(occurrences(reviewsHtml, "review-card"), 6);
  assert.ok(reviewsHtml.includes("Leave a Google review</a>"));
});

test("editorial reveals are gated, reduced-motion safe, and one-shot", async () => {
  const [hookSource, css, homeSource, reviewsSource] = await Promise.all([
    read("src/hooks/useRevealOrchestration.ts"),
    read("src/styles.css"),
    read("src/pages/HomePage.tsx"),
    read("src/pages/ReviewsPage.tsx"),
  ]);

  assert.match(hookSource, /new IntersectionObserver/);
  assert.match(hookSource, /threshold:\s*0\.12/);
  assert.match(hookSource, /const revealBatches = new Map/);
  assert.match(hookSource, /revealBatches\.get\(entry\.target\)[^;]*\.forEach\(markRevealed\);\s*observer\?\.unobserve\(entry\.target\);/s);
  assert.match(hookSource, /dataset\.revealState = "revealed"/);
  assert.doesNotMatch(hookSource, /revealState\s*=\s*["']pending["']/);
  assert.doesNotMatch(hookSource, /classList\.remove\(revealedClass\)/);

  const pendingSelectors = [...css.matchAll(/([^{}]+:not\(\.is-revealed\)[^{}]*)\{/g)].map(
    (match) => match[1],
  );
  assert.ok(pendingSelectors.length >= 12, "Expected a varied set of editorial pending states.");
  pendingSelectors.forEach((selector) => {
    assert.match(
      selector,
      /\.motion-page\.is-reveal-ready:not\(\.is-reveal-reduced\)/,
      `Ungated pending selector: ${selector.trim()}`,
    );
  });

  assert.match(css, /\.motion-page\.is-reveal-reduced \[data-reveal\]/);
  assert.match(css, /\.motion-page\s*\{\s*overflow-x:\s*clip;/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /@media \(max-height: 500px\) and \(orientation: landscape\)/);
  const shortLandscapeRule = css.slice(
    css.lastIndexOf("@media (max-height: 500px) and (orientation: landscape)"),
  );
  assert.match(shortLandscapeRule, /\[data-reveal\] \*:not\(\.review-track\)/);
  assert.doesNotMatch(shortLandscapeRule, /\[data-reveal\] \*,/);
  assert.doesNotMatch(css, /(?:hero-image-settle|edition-title-print|rating-window-settle)[^{}]*infinite/i);

  for (const token of [
    "window-traces",
    "shop-image-mask",
    "sip-copy-panel",
    "talk-rating",
    "talk-review-carousel",
    "reviews-intro-copy",
    "reviews-card-grid",
    "reviews-invitation-action",
  ]) {
    assert.ok(
      homeSource.includes(`data-reveal="${token}"`) ||
        homeSource.includes(`reveal="${token}"`) ||
        reviewsSource.includes(`data-reveal="${token}"`) ||
        reviewsSource.includes(`reveal="${token}"`),
      `Missing editorial reveal token: ${token}`,
    );
  }
});
