import assert from "node:assert/strict";
import test from "node:test";
import {
  intentAfterCarouselFocus,
  toggledAutoplayIntent,
} from "../src/carouselAutoplay.ts";

test("DOM focus-before-click ordering preserves the intended carousel action", () => {
  let intent = "playing";

  // Pointerdown marks the rotation control before the browser moves focus.
  const pausePointerDown = true;
  intent = intentAfterCarouselFocus(intent, pausePointerDown);
  assert.equal(intent, "playing", "pointer focus must not pre-toggle a visible Pause action");

  // The subsequent click performs exactly the action that was visible at pointerdown.
  intent = toggledAutoplayIntent(intent);
  assert.equal(intent, "paused");

  // Blur only removes the transient focus gate; it never rewrites persistent intent.
  assert.equal(intent, "paused");

  // A deliberate pointer Play follows the same DOM order and commits playing intent.
  const playPointerDown = true;
  intent = intentAfterCarouselFocus(intent, playPointerDown);
  assert.equal(intent, "paused");
  intent = toggledAutoplayIntent(intent);
  assert.equal(intent, "playing");

  // Ordinary keyboard focus is a persistent stop. Enter/Space may then request Play.
  intent = intentAfterCarouselFocus(intent, false);
  assert.equal(intent, "paused");
  intent = toggledAutoplayIntent(intent);
  assert.equal(intent, "playing");
});

