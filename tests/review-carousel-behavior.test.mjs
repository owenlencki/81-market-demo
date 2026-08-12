import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = await readFile(
  new URL("../src/components/ReviewCarousel.tsx", import.meta.url),
  "utf8",
);

function functionBody(name) {
  const match = source.match(
    new RegExp(`const ${name} = \\([^\\n]*\\) => \\{([\\s\\S]*?)\\n  \\};`),
  );
  assert.ok(match, `Expected to find ${name}`);
  return match[1];
}

test("carousel separates a persistent user stop from transient eligibility gates", () => {
  assert.match(
    source,
    /const \[autoplayStopped, setAutoplayStopped\] = useState\(false\)/,
  );
  assert.match(source, /const temporarilyPaused = hoverPaused \|\| focusPaused \|\| dragging/);
  assert.match(
    source,
    /!autoplayStopped &&[\s\S]*?!temporarilyPaused &&[\s\S]*?carouselInteractive &&[\s\S]*?reviewSectionVisible &&[\s\S]*?documentVisible/,
  );

  const rotationEffectStart = source.indexOf("useEffect(() => {\n    if (!isRotating)");
  const rotationEffectEnd = source.indexOf("  }, [isRotating]);", rotationEffectStart);
  assert.ok(rotationEffectStart >= 0 && rotationEffectEnd > rotationEffectStart);
  const rotationEffect = source.slice(rotationEffectStart, rotationEffectEnd);
  assert.match(rotationEffect, /setActive\(\(current\) =>/);
  assert.doesNotMatch(rotationEffect, /setManualAnnouncement/);
});

test("rotation requires 55% review-section visibility and a visible document", () => {
  assert.match(source, /carouselRef\.current\?\.closest\("section"\)/);
  assert.match(source, /new IntersectionObserver/);
  assert.match(
    source,
    /setReviewSectionVisible\(entry\.isIntersecting && entry\.intersectionRatio >= 0\.55\)/,
  );
  assert.match(source, /\{ threshold: 0\.55 \}/);
  assert.match(source, /observer\.observe\(reviewSection\)/);
  assert.match(source, /return \(\) => observer\.disconnect\(\)/);
  assert.match(source, /setDocumentVisible\(!document\.hidden\)/);
  assert.match(source, /document\.addEventListener\("visibilitychange", updateDocumentVisibility\)/);
  assert.match(source, /document\.removeEventListener\("visibilitychange", updateDocumentVisibility\)/);
});

test("focus and deliberate navigation persistently stop automatic movement", () => {
  assert.match(source, /onFocusCapture=\{carouselInteractive \? onCarouselFocus : undefined\}/);
  assert.match(source, /onBlurCapture=\{carouselInteractive \? onFocusLeave : undefined\}/);
  assert.match(functionBody("onCarouselFocus"), /setFocusPaused\(true\)/);
  assert.match(functionBody("onCarouselFocus"), /setAutoplayStopped\(true\)/);
  assert.match(
    functionBody("onFocusLeave"),
    /!event\.currentTarget\.contains\(nextTarget\)[\s\S]*?setFocusPaused\(false\)/,
  );
  assert.doesNotMatch(functionBody("onFocusLeave"), /setAutoplayStopped\(false\)/);

  const userNavigationBody = functionBody("goToFromUser");
  assert.match(userNavigationBody, /setAutoplayStopped\(true\)/);
  assert.match(userNavigationBody, /setActive\(normalized\)/);
  assert.match(userNavigationBody, /setManualAnnouncement\(`/);
  assert.match(source, /goToFromUser\(active - 1\)/);
  assert.match(source, /goToFromUser\(active \+ 1\)/);
  assert.match(source, /goToFromUser\(horizontal < 0 \? active \+ 1 : active - 1\)/);
  assert.match(functionBody("onPointerDown"), /setAutoplayStopped\(true\)/);
});

test("hover is transient and the removed rotation control cannot return", () => {
  const rootStart = source.indexOf("<div\n      ref={carouselRef}");
  const viewportStart = source.indexOf('<div\n        className={`review-viewport', rootStart);
  assert.ok(rootStart >= 0 && viewportStart > rootStart);
  const rootOpeningTag = source.slice(rootStart, viewportStart);

  assert.match(
    rootOpeningTag,
    /onMouseEnter=\{carouselInteractive \? \(\) => setHoverPaused\(true\) : undefined\}/,
  );
  assert.match(
    rootOpeningTag,
    /onMouseLeave=\{carouselInteractive \? \(\) => setHoverPaused\(false\) : undefined\}/,
  );
  assert.doesNotMatch(rootOpeningTag, /setAutoplayStopped/);
  const controls = source.slice(
    source.indexOf('<div className="carousel-controls">'),
    source.indexOf('<span className="sr-only" aria-live="polite"'),
  );
  assert.match(controls, /aria-label="Previous review"/);
  assert.match(controls, /Review \{active \+ 1\} of \{reviews\.length\}/);
  assert.match(controls, /aria-label="Next review"/);
  assert.equal((controls.match(/<button/g) ?? []).length, 2);
});

test("SSR and reduced motion retain the stable static-grid contract", () => {
  assert.match(source, /const \[carouselInteractive, setCarouselInteractive\] = useState\(false\)/);
  assert.match(source, /window\.matchMedia\("\(prefers-reduced-motion: reduce\)"\)/);
  assert.match(source, /setCarouselInteractive\(!query\.matches\)/);
  assert.match(
    source,
    /className=\{`review-carousel review-carousel--\$\{carouselInteractive \? "interactive" : "static"\}`\}/,
  );
  assert.match(source, /role=\{carouselInteractive \? "region" : undefined\}/);
  assert.match(source, /tabIndex=\{carouselInteractive \? 0 : undefined\}/);
  assert.match(source, /aria-hidden=\{carouselInteractive \? index !== active : undefined\}/);
  assert.match(source, /carouselInteractive\s*\? \{ transform:[\s\S]*?\}\s*: undefined/);

  const enhancementGate = source.indexOf("{carouselInteractive && (");
  assert.ok(enhancementGate >= 0);
  assert.ok(source.indexOf('className="carousel-controls"') > enhancementGate);
  assert.ok(source.indexOf('aria-live="polite"') > enhancementGate);
  assert.ok(source.indexOf('className="carousel-hint"') > enhancementGate);
});
