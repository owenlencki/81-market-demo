import { useEffect, type RefObject } from "react";

const readyClass = "is-reveal-ready";
const reducedClass = "is-reveal-reduced";
const revealedClass = "is-revealed";

function markRevealed(element: HTMLElement) {
  if (element.dataset.revealState === "revealed") return;
  element.dataset.revealState = "revealed";
  element.classList.add(revealedClass);
}

export function useRevealOrchestration<T extends HTMLElement>(rootRef: RefObject<T | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const revealItems = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (revealItems.length === 0) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;

    const revealEverything = () => {
      revealItems.forEach(markRevealed);
      observer?.disconnect();
    };

    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      root.classList.add(readyClass, reducedClass);
      revealEverything();
    } else {
      const groupRoots = new Map<string, HTMLElement>();
      root.querySelectorAll<HTMLElement>("[data-reveal-group-root]").forEach((element) => {
        const group = element.dataset.revealGroupRoot;
        if (group) groupRoots.set(group, element);
      });

      const revealBatches = new Map<Element, HTMLElement[]>();
      revealItems.forEach((item) => {
        if (item.dataset.revealPriority === "true") {
          markRevealed(item);
          return;
        }

        const group = item.dataset.revealGroup;
        const observationTarget = (group && groupRoots.get(group)) || item;
        const batch = revealBatches.get(observationTarget) ?? [];
        batch.push(item);
        revealBatches.set(observationTarget, batch);
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            (revealBatches.get(entry.target) ?? [entry.target as HTMLElement]).forEach(markRevealed);
            observer?.unobserve(entry.target);
          });
        },
        {
          root: null,
          rootMargin: "0px 0px -12% 0px",
          threshold: 0.12,
        },
      );

      revealBatches.forEach((_, observationTarget) => observer?.observe(observationTarget));
      root.classList.add(readyClass);
    }

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      root.classList.add(reducedClass);
      revealEverything();
    };

    motionPreference.addEventListener("change", onMotionPreferenceChange);

    return () => {
      observer?.disconnect();
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
      root.classList.remove(readyClass, reducedClass);
    };
  }, [rootRef]);
}
