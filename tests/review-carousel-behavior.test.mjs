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

test("carousel separates autoplay intent, interaction stops, and actual rotation", () => {
  assert.match(
    source,
    /const \[autoplayIntent, setAutoplayIntent\] = useState<AutoplayIntent>\("playing"\)/,
  );
  assert.match(
    source,
    /const temporarilyPaused = hoverPaused \|\| focusPaused \|\| dragging/,
  );
  assert.match(
    source,
    /autoplayIntent === "playing" &&[\s\S]*?!temporarilyPaused &&[\s\S]*?carouselInteractive &&[\s\S]*?reviewSectionVisible &&[\s\S]*?documentVisible/,
  );

  const rotationEffectStart = source.indexOf("useEffect(() => {\n    if (!isRotating)");
  const rotationEffectEnd = source.indexOf("  }, [isRotating]);", rotationEffectStart);
  assert.ok(rotationEffectStart >= 0 && rotationEffectEnd > rotationEffectStart);
  const rotationEffect = source.slice(rotationEffectStart, rotationEffectEnd);
  assert.match(rotationEffect, /setActive\(\(current\) =>/);
  assert.doesNotMatch(rotationEffect, /setManualAnnouncement/);
});

test("rotation is gated by review-section intersection and document visibility", () => {
  assert.match(
    source,
    /const \[reviewSectionVisible, setReviewSectionVisible\] = useState\(false\)/,
  );
  assert.match(source, /const carouselRef = useRef<HTMLDivElement>\(null\)/);
  assert.match(source, /ref=\{carouselRef\}/);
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
  assert.match(
    source,
    /document\.addEventListener\("visibilitychange", updateDocumentVisibility\)/,
  );
  assert.match(
    source,
    /document\.removeEventListener\("visibilitychange", updateDocumentVisibility\)/,
  );
});

test("focus persistently stops autoplay until deliberate Play", () => {
  assert.match(
    source,
    /onFocusCapture=\{carouselInteractive \? onCarouselFocus : undefined\}/,
  );
  assert.match(source, /onBlurCapture=\{carouselInteractive \? onFocusLeave : undefined\}/);
  const focusBody = functionBody("onCarouselFocus");
  assert.match(focusBody, /setFocusPaused\(true\)/);
  assert.match(
    focusBody,
    /const focusTarget = event\.target as EventTarget[\s\S]*?autoplayPointerDown\.current && focusTarget === autoplayControlRef\.current/,
  );
  assert.match(
    focusBody,
    /setAutoplayIntent\(\(current\) =>[\s\S]*?intentAfterCarouselFocus\(current, rotationControlPointerFocus\)/,
  );
  assert.match(
    functionBody("onFocusLeave"),
    /!event\.currentTarget\.contains\(nextTarget\)[\s\S]*?setFocusPaused\(false\)/,
  );
  assert.doesNotMatch(functionBody("onFocusLeave"), /setAutoplayIntent\("playing"\)/);

  assert.match(source, /onClick=\{toggleAutoplay\}/);
  assert.match(
    source,
    /autoplayIntent === "playing"[\s\S]*?"Pause review carousel"[\s\S]*?: "Play review carousel"/,
  );
  assert.match(source, /aria-pressed=\{autoplayIntent === "paused"\}/);
  assert.match(source, /data-autoplay-intent=\{autoplayIntent\}/);
  assert.match(source, /data-rotation-state=\{rotationState\}/);
  assert.match(source, /autoplayIntent === "playing" \? \(/);
});

test("hover remains a transient gate and deliberate Play does not erase it", () => {
  const rootStart = source.indexOf("<div\n      ref={carouselRef}");
  const viewportStart = source.indexOf(
    '<div\n        className={`review-viewport',
    rootStart,
  );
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
  assert.doesNotMatch(functionBody("toggleAutoplay"), /setHoverPaused\(false\)/);
  assert.match(source, /const temporarilyPaused = hoverPaused \|\| focusPaused \|\| dragging/);
});

test("focus-before-click cannot reinterpret visible Pause as Play", () => {
  const toggleBody = functionBody("toggleAutoplay");
  assert.match(
    toggleBody,
    /setAutoplayIntent\(toggledAutoplayIntent\)/,
  );
  assert.doesNotMatch(toggleBody, /isRotating|temporarilyPaused|focusPaused|hoverPaused/);
  assert.match(toggleBody, /autoplayPointerDown\.current = false/);
  assert.match(source, /const autoplayControlRef = useRef<HTMLButtonElement>\(null\)/);
  assert.match(source, /const autoplayPointerDown = useRef\(false\)/);
  assert.match(source, /ref=\{autoplayControlRef\}/);
  assert.match(source, /onPointerDown=\{onAutoplayPointerDown\}/);
  assert.match(source, /onPointerCancel=\{onAutoplayPointerCancel\}/);
  assert.match(source, /onKeyDown=\{onAutoplayKeyDown\}/);
  assert.match(source, /onKeyUp=\{onAutoplayKeyUp\}/);
  assert.match(source, /onClick=\{toggleAutoplay\}/);
  assert.match(source, /data-autoplay-intent=\{carouselInteractive \? autoplayIntent : "static"\}/);
  assert.match(source, /data-rotation-state=\{rotationState\}/);
  assert.match(source, /id="review-carousel-autoplay-status"/);
  assert.match(source, /aria-describedby="review-carousel-autoplay-status"/);
  assert.match(functionBody("onAutoplayKeyDown"), /event\.key === "Enter"[\s\S]*?event\.preventDefault\(\)[\s\S]*?toggleAutoplay\(\)/);
  assert.match(functionBody("onAutoplayKeyUp"), /event\.key !== " "[\s\S]*?event\.preventDefault\(\)[\s\S]*?toggleAutoplay\(\)/);
});

test("only user navigation writes a spoken slide announcement", () => {
  const userNavigationBody = functionBody("goToFromUser");
  assert.match(userNavigationBody, /setAutoplayIntent\("paused"\)/);
  assert.match(userNavigationBody, /setActive\(normalized\)/);
  assert.match(userNavigationBody, /setManualAnnouncement\(`/);

  assert.match(source, /goToFromUser\(active - 1\)/);
  assert.match(source, /goToFromUser\(active \+ 1\)/);
  assert.match(source, /goToFromUser\(horizontal < 0 \? active \+ 1 : active - 1\)/);
  assert.match(functionBody("onPointerDown"), /setAutoplayIntent\("paused"\)/);
});

test("SSR and reduced motion use the stable static-grid contract", () => {
  assert.match(
    source,
    /const \[carouselInteractive, setCarouselInteractive\] = useState\(false\)/,
  );
  assert.match(source, /window\.matchMedia\("\(prefers-reduced-motion: reduce\)"\)/);
  assert.match(source, /setCarouselInteractive\(!query\.matches\)/);
  assert.match(
    source,
    /className=\{`review-carousel review-carousel--\$\{carouselInteractive \? "interactive" : "static"\}`\}/,
  );
  assert.match(source, /role=\{carouselInteractive \? "region" : undefined\}/);
  assert.match(
    source,
    /aria-roledescription=\{carouselInteractive \? "carousel" : undefined\}/,
  );
  assert.match(
    source,
    /aria-label=\{carouselInteractive \? "Google customer reviews" : undefined\}/,
  );
  assert.match(source, /tabIndex=\{carouselInteractive \? 0 : undefined\}/);
  assert.match(source, /onKeyDown=\{carouselInteractive \? onKeyDown : undefined\}/);
  assert.match(source, /onPointerDown=\{carouselInteractive \? onPointerDown : undefined\}/);
  assert.match(source, /role=\{carouselInteractive \? "group" : undefined\}/);
  assert.match(
    source,
    /aria-roledescription=\{carouselInteractive \? "slide" : undefined\}/,
  );
  assert.match(source, /aria-hidden=\{carouselInteractive \? index !== active : undefined\}/);
  assert.match(
    source,
    /carouselInteractive\s*\? \{ transform:[\s\S]*?\}\s*: undefined/,
  );
  assert.match(source, /\{reviews\.map\(\(review, index\) => \(/);

  const enhancementGate = source.indexOf("{carouselInteractive && (");
  assert.ok(enhancementGate >= 0);
  assert.ok(source.indexOf('className="carousel-controls"') > enhancementGate);
  assert.ok(source.indexOf('aria-live="polite"') > enhancementGate);
  assert.ok(source.indexOf('className="carousel-hint"') > enhancementGate);
});
