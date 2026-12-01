import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { TAGLINE_REVEAL } from "../copy";

const WORDS = TAGLINE_REVEAL.statement.split(" ");

/**
 * Mandatory mid-page tagline reveal section.
 * Words start in a muted 28% opacity tone and activate individually in reading
 * order as the section scrolls through the viewport, using a single
 * requestAnimationFrame-throttled listener. Under prefers-reduced-motion, all
 * words render immediately at full opacity.
 */
export function TaglineReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [revealedCount, setRevealedCount] = useState<number>(() =>
    reduceMotion ? WORDS.length : 0,
  );

  useEffect(() => {
    if (reduceMotion) {
      setRevealedCount(WORDS.length);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Begin revealing when the section enters the lower 80% of the viewport
      // and finish by the time its midpoint reaches the upper 35%.
      const start = vh * 0.82;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end);
      const progress = Math.max(0, Math.min(1, raw));
      const count = Math.round(progress * WORDS.length);
      setRevealedCount(count);
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label={TAGLINE_REVEAL.eyebrow}
      className="border-b border-border-default bg-surface-warm"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <p className="caption-3 font-mono uppercase tracking-[0.14em] text-brand-text">
          {TAGLINE_REVEAL.eyebrow}
        </p>

        <p className="heading-2 mt-6 max-w-[680px] text-text">
          {WORDS.map((word, idx) => {
            const active = reduceMotion || idx < revealedCount;
            return (
              <span
                key={`${word}-${idx}`}
                className="inline-block pr-[0.26em] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ opacity: active ? 1 : 0.26 }}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
