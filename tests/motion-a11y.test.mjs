import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("production CSS ships a complete reduced-motion composition", async () => {
  const assetsDir = path.join(projectRoot, "dist", "assets");
  const cssFile = (await readdir(assetsDir)).find((file) => file.endsWith(".css"));
  assert.ok(cssFile, "Expected a production CSS bundle.");

  const css = await readFile(path.join(assetsDir, cssFile), "utf8");
  const heroSettleRule = css.match(
    /\.motion-page\.is-reveal-ready:not\(\.is-reveal-reduced\) \.hero-media\.is-revealed img\{([^}]*)\}/,
  );
  assert.ok(heroSettleRule, "Expected the hero settle to be gated behind the enhanced motion state.");
  assert.match(heroSettleRule[1], /animation:[^;}]*1\.8s[^;}]*80ms[^;}]*forwards[^;}]*hero-image-settle/);
  assert.doesNotMatch(css, /hero-image-(?:drift|settle)[^}]*infinite/);
  assert.doesNotMatch(css, /@keyframes hero-image-drift/);
  const marker = "@media (prefers-reduced-motion:reduce)";
  const markerIndex = css.indexOf(marker);
  assert.notEqual(markerIndex, -1, "Expected a prefers-reduced-motion production rule.");

  const reducedMotionCss = css.slice(markerIndex);
  assert.match(reducedMotionCss, /\.hero-media img\{animation:none;transform:none\}/);
  assert.match(reducedMotionCss, /\.hero-copy\{clip-path:none;animation:none\}/);
  assert.match(reducedMotionCss, /\.frame-line-top,.frame-line-bottom\{animation:none;transform:scaleX\(1\)\}/);
  assert.match(reducedMotionCss, /\.review-track\{gap:16px;display:grid;transform:none!important\}/);
  assert.match(reducedMotionCss, /\.carousel-controls,.carousel-hint\{display:none\}/);
});
