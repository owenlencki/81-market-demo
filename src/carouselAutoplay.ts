export type AutoplayIntent = "playing" | "paused";

export function intentAfterCarouselFocus(
  current: AutoplayIntent,
  rotationControlPointerFocus: boolean,
): AutoplayIntent {
  return rotationControlPointerFocus ? current : "paused";
}

export function toggledAutoplayIntent(current: AutoplayIntent): AutoplayIntent {
  return current === "playing" ? "paused" : "playing";
}

