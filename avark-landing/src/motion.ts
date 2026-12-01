import { useReducedMotion, type Transition, type Variants } from "motion/react";

/** Base deceleration curve for layout, reveal, and navigation transitions. */
export const EASE_BASE = [0.22, 1, 0.36, 1] as const;

/** Snappy ease-out curve for direct UI controls. */
export const EASE_UI = [0.23, 1, 0.32, 1] as const;

/** Critically damped Apple-style spring (no overshoot) for interactive controls. */
export const SPRING_CRITICALLY_DAMPED: Transition = {
  type: "spring",
  bounce: 0,
  duration: 0.36,
};

/** Scroll reveal transition: 650ms on the base curve. */
export const REVEAL_TRANSITION: Transition = {
  duration: 0.65,
  ease: EASE_BASE,
};

/** Reveal once when 15% of the section enters the viewport. */
export const VIEWPORT_ONCE = { once: true, amount: 0.15 } as const;

/** Short stagger (50ms) so lists arrive cleanly without dragging. */
export const STAGGER_CHILDREN = 0.05;

/**
 * Container + item variants for scroll-triggered section reveals.
 * Rises 32px (Spacing-400) on the base curve; falls back to opacity-only
 * when the user prefers reduced motion.
 */
export function useRevealStagger(): { container: Variants; item: Variants } {
  const reduceMotion = useReducedMotion();

  const container: Variants = reduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: {},
        visible: { transition: { staggerChildren: STAGGER_CHILDREN } },
      };

  const item: Variants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
      }
    : {
        hidden: { opacity: 0, transform: "translateY(32px)" },
        visible: {
          opacity: 1,
          transform: "translateY(0px)",
          transition: REVEAL_TRANSITION,
        },
      };

  return { container, item };
}
