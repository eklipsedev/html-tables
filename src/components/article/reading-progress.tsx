"use client";

import { useEffect, useRef } from "react";

export function ReadingProgress({ targetId }: { targetId: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const target = document.getElementById(targetId);
    if (!bar || !target) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    function update() {
      frame = 0;
      const article = document.getElementById(targetId);
      if (!article || !bar) return;
      const rect = article.getBoundingClientRect();
      const viewport = window.innerHeight;
      const scrolled = viewport - rect.top;
      const total = Math.max(article.offsetHeight, 1);
      const progress = Math.min(1, Math.max(0, scrolled / total));
      bar.style.transform = `scaleX(${progress})`;
    }

    function onScroll() {
      if (reduced) {
        update();
        return;
      }
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [targetId]);

  return (
    <div className="reading-progress" aria-hidden="true">
      <div ref={barRef} className="reading-progress__bar" />
    </div>
  );
}
