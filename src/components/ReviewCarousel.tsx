import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  intentAfterCarouselFocus,
  toggledAutoplayIntent,
  type AutoplayIntent,
} from "../carouselAutoplay";
import { reviews } from "../data";
import { ReviewCard } from "./ReviewCard";

export function ReviewCarousel() {
  const [active, setActive] = useState(0);
  const [autoplayIntent, setAutoplayIntent] = useState<AutoplayIntent>("playing");
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [carouselInteractive, setCarouselInteractive] = useState(false);
  const [reviewSectionVisible, setReviewSectionVisible] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(
    () => typeof document === "undefined" || !document.hidden,
  );
  const [manualAnnouncement, setManualAnnouncement] = useState("");
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const autoplayControlRef = useRef<HTMLButtonElement>(null);
  const autoplayPointerDown = useRef(false);
  const dragStart = useRef<{ x: number; y: number; pointerId: number } | null>(null);

  const temporarilyPaused = hoverPaused || focusPaused || dragging;
  const isRotating =
    autoplayIntent === "playing" &&
    !temporarilyPaused &&
    carouselInteractive &&
    reviewSectionVisible &&
    documentVisible;

  const goToFromUser = (next: number) => {
    const normalized = (next + reviews.length) % reviews.length;
    setAutoplayIntent("paused");
    setActive(normalized);
    setManualAnnouncement(`Review ${normalized + 1} of ${reviews.length}`);
  };

  const toggleAutoplay = () => {
    autoplayPointerDown.current = false;
    setAutoplayIntent(toggledAutoplayIntent);
  };

  const onCarouselFocus = (event: FocusEvent<HTMLDivElement>) => {
    setFocusPaused(true);
    const focusTarget = event.target as EventTarget;
    const rotationControlPointerFocus =
      autoplayPointerDown.current && focusTarget === autoplayControlRef.current;
    setAutoplayIntent((current) =>
      intentAfterCarouselFocus(current, rotationControlPointerFocus),
    );
  };

  const onFocusLeave = (event: FocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (!nextTarget || !event.currentTarget.contains(nextTarget)) {
      setFocusPaused(false);
      autoplayPointerDown.current = false;
    }
  };

  const onAutoplayPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    autoplayPointerDown.current = true;
  };

  const onAutoplayPointerCancel = () => {
    autoplayPointerDown.current = false;
    if (document.activeElement === autoplayControlRef.current) {
      setAutoplayIntent("paused");
    }
  };

  const onAutoplayKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.repeat) return;
    if (event.key === "Enter") {
      event.preventDefault();
      toggleAutoplay();
    }
    if (event.key === " ") event.preventDefault();
  };

  const onAutoplayKeyUp = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== " ") return;
    event.preventDefault();
    toggleAutoplay();
  };

  const rotationState = !carouselInteractive
    ? "static"
    : isRotating
      ? "playing"
      : autoplayIntent === "paused"
        ? "paused"
        : "waiting";

  const autoplayStatus =
    rotationState === "playing"
      ? "Autoplay is playing."
      : rotationState === "paused"
        ? "Autoplay is paused by you."
        : rotationState === "waiting"
          ? "Autoplay is ready and will resume when the carousel is in view and not being interacted with."
          : "Reviews are shown as a static list.";

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setCarouselInteractive(!query.matches);
      if (query.matches) {
        setHoverPaused(false);
        setFocusPaused(false);
        autoplayPointerDown.current = false;
        dragStart.current = null;
        setDragOffset(0);
        setDragging(false);
        setManualAnnouncement("");
      }
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const reviewSection = carouselRef.current?.closest("section");
    if (!reviewSection || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setReviewSectionVisible(entry.isIntersecting && entry.intersectionRatio >= 0.55);
      },
      { threshold: 0.55 },
    );
    observer.observe(reviewSection);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateDocumentVisibility = () => setDocumentVisible(!document.hidden);
    updateDocumentVisibility();
    document.addEventListener("visibilitychange", updateDocumentVisibility);
    return () => document.removeEventListener("visibilitychange", updateDocumentVisibility);
  }, []);

  useEffect(() => {
    if (!isRotating) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % reviews.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [isRotating]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToFromUser(active - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToFromUser(active + 1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      goToFromUser(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      goToFromUser(reviews.length - 1);
    }
  };

  const resetDrag = () => {
    dragStart.current = null;
    setDragOffset(0);
    setDragging(false);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!carouselInteractive || (event.pointerType === "mouse" && event.button !== 0)) return;
    setAutoplayIntent("paused");
    dragStart.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Some assistive/synthetic pointer sources do not expose an active pointer to capture.
    }
    setDragging(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    if (!start || start.pointerId !== event.pointerId) return;
    const horizontal = event.clientX - start.x;
    const vertical = event.clientY - start.y;
    if (Math.abs(vertical) > Math.abs(horizontal)) return;
    setDragOffset(Math.max(-140, Math.min(140, horizontal)));
  };

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    if (!start || start.pointerId !== event.pointerId) return;
    const horizontal = event.clientX - start.x;
    const vertical = event.clientY - start.y;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    resetDrag();
    if (Math.abs(horizontal) >= 48 && Math.abs(horizontal) > Math.abs(vertical)) {
      goToFromUser(horizontal < 0 ? active + 1 : active - 1);
    }
  };

  return (
    <div
      ref={carouselRef}
      className={`review-carousel review-carousel--${carouselInteractive ? "interactive" : "static"}`}
      role={carouselInteractive ? "region" : undefined}
      aria-roledescription={carouselInteractive ? "carousel" : undefined}
      aria-label={carouselInteractive ? "Google customer reviews" : undefined}
      tabIndex={carouselInteractive ? 0 : undefined}
      onKeyDown={carouselInteractive ? onKeyDown : undefined}
      onFocusCapture={carouselInteractive ? onCarouselFocus : undefined}
      onBlurCapture={carouselInteractive ? onFocusLeave : undefined}
      onMouseEnter={carouselInteractive ? () => setHoverPaused(true) : undefined}
      onMouseLeave={carouselInteractive ? () => setHoverPaused(false) : undefined}
      data-autoplay-intent={carouselInteractive ? autoplayIntent : "static"}
      data-rotation-state={rotationState}
    >
      <div
        className={`review-viewport${dragging ? " is-dragging" : ""}`}
        onPointerDown={carouselInteractive ? onPointerDown : undefined}
        onPointerMove={carouselInteractive ? onPointerMove : undefined}
        onPointerUp={carouselInteractive ? onPointerEnd : undefined}
        onPointerCancel={carouselInteractive ? resetDrag : undefined}
      >
        <div
          className={`review-track${dragging ? " is-dragging" : ""}`}
          style={
            carouselInteractive
              ? { transform: `translate3d(calc(${active * -100}% + ${dragOffset}px), 0, 0)` }
              : undefined
          }
        >
          {reviews.map((review, index) => (
            <div
              className="review-slide"
              key={review.author}
              role={carouselInteractive ? "group" : undefined}
              aria-roledescription={carouselInteractive ? "slide" : undefined}
              aria-label={carouselInteractive ? `${index + 1} of ${reviews.length}` : undefined}
              aria-hidden={carouselInteractive ? index !== active : undefined}
            >
              <ReviewCard review={review} featured />
            </div>
          ))}
        </div>
      </div>

      {carouselInteractive && (
        <>
          <div className="carousel-controls">
            <button
              type="button"
              onClick={() => goToFromUser(active - 1)}
              aria-label="Previous review"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              ref={autoplayControlRef}
              type="button"
              onPointerDown={onAutoplayPointerDown}
              onPointerCancel={onAutoplayPointerCancel}
              onKeyDown={onAutoplayKeyDown}
              onKeyUp={onAutoplayKeyUp}
              onClick={toggleAutoplay}
              aria-label={
                autoplayIntent === "playing"
                  ? "Pause review carousel"
                  : "Play review carousel"
              }
              aria-pressed={autoplayIntent === "paused"}
              aria-describedby="review-carousel-autoplay-status"
              data-autoplay-intent={autoplayIntent}
              data-rotation-state={rotationState}
            >
              {autoplayIntent === "playing" ? (
                <Pause aria-hidden="true" />
              ) : (
                <Play aria-hidden="true" />
              )}
            </button>
            <span>Review {active + 1} of {reviews.length}</span>
            <button
              type="button"
              onClick={() => goToFromUser(active + 1)}
              aria-label="Next review"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
          <span id="review-carousel-autoplay-status" className="sr-only">
            {autoplayStatus}
          </span>
          <span className="sr-only" aria-live="polite" aria-atomic="true">
            {manualAnnouncement}
          </span>
          <p className="carousel-hint">Use the arrow keys to browse reviews.</p>
        </>
      )}
    </div>
  );
}
