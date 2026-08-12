import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const headerSource = await readFile(
  new URL("../src/components/SiteHeader.tsx", import.meta.url),
  "utf8",
);

test("mobile menu restores or deliberately transfers focus", () => {
  assert.match(headerSource, /ref=\{menuToggleRef\}/);
  assert.match(
    headerSource,
    /event\.key !== "Escape"[\s\S]*menuToggleRef\.current\?\.focus\(\)/,
  );
  assert.match(headerSource, /target\.getAttribute\("aria-labelledby"\)/);
  assert.match(headerSource, /focusTarget\.focus\(\{ preventScroll: true \}\)/);
  assert.match(headerSource, /target\.scrollIntoView\(\{/);
  assert.doesNotMatch(headerSource, /document\.body\.focus/);
});
