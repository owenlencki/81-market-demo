import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const css = await readFile(new URL("../src/styles.css", import.meta.url), "utf8");

test("fixed mobile actions reserve safe-area and focus-scroll clearance", () => {
  assert.match(css, /scroll-padding-block-end:\s*calc\(96px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(css, /scroll-margin-block-end:\s*calc\(96px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(css, /\.mobile-action-bar\s*\{[^}]*bottom:\s*max\(10px, env\(safe-area-inset-bottom\)\)/s);
  assert.match(css, /\.site-footer\s*\{[^}]*padding-bottom:\s*calc\(104px \+ env\(safe-area-inset-bottom\)\)/s);
});

test("compact portrait rules expose the homepage and review actions", () => {
  assert.ok(
    css.includes("@media (max-width: 420px) and (max-height: 680px) and (orientation: portrait)"),
  );
  assert.ok(
    css.includes("@media (max-width: 359px) and (max-height: 640px) and (orientation: portrait)"),
  );
  assert.match(css, /\.leave-review-button\s*\{[^}]*min-height:\s*46px/s);
  assert.match(css, /\.hero-copy\s*\{[^}]*padding-bottom:\s*calc\(92px \+ env\(safe-area-inset-bottom\)\)/s);
});

test("short landscape rules keep both routes usable", () => {
  assert.ok(
    css.includes("@media (max-width: 759px) and (max-height: 430px) and (orientation: landscape)"),
  );
  assert.ok(
    css.includes("@media (min-width: 760px) and (max-height: 500px) and (orientation: landscape)"),
  );
  assert.match(css, /grid-template-columns:\s*minmax\(0, 1fr\) minmax\(172px, 0\.62fr\)/);
  assert.match(css, /\.mobile-nav\.is-open\s*\{[^}]*max-height:\s*calc\(100svh - 72px - 82px - env\(safe-area-inset-bottom\)\)/s);
  assert.match(css, /\.hero-copy > p,\s*\.hero-trust,\s*\.hero-media figcaption\s*\{\s*display:\s*none/s);
  assert.match(
    css,
    /@media \(min-width: 760px\) and \(max-height: 500px\)[\s\S]*?\.mobile-action-bar\s*\{[^}]*display:\s*grid;/,
  );
  assert.match(
    css,
    /@media \(min-width: 760px\) and \(max-height: 500px\)[\s\S]*?scroll-padding-block-end:\s*calc\(86px \+ env\(safe-area-inset-bottom\)\)/,
  );
  assert.match(
    css,
    /@media \(min-width: 760px\) and \(max-height: 500px\)[\s\S]*?scroll-margin-block-end:\s*calc\(86px \+ env\(safe-area-inset-bottom\)\)/,
  );
  assert.match(
    css,
    /@media \(min-width: 760px\) and \(max-height: 500px\)[\s\S]*?\.site-footer\s*\{[^}]*padding-bottom:\s*calc\(104px \+ env\(safe-area-inset-bottom\)\)/,
  );
});
