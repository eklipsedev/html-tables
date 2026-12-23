export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function getScrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? "auto" : "smooth";
}

export function scrollToGenerator(): void {
  document.getElementById("generator")?.scrollIntoView({
    behavior: getScrollBehavior(),
    block: "start",
  });
}
