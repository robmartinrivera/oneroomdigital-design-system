/**
 * @ord/ds — framer-motion variant presets.
 *
 * Reduced-motion aware: `prefersReducedMotion()` reads the media query at call
 * time (SSR-safe — returns false when `window` is undefined). Components can
 * use the static variants below for the common cases, or branch on the helper
 * for one-off motion. framer-motion is a peer dependency — apps install it.
 */

/** True when the user has asked the OS to reduce motion. SSR-safe. */
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Standard entrance: fade + rise. */
export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } },
};

/** Plain fade, no translate. */
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
};

/** Stagger container — children animate in sequence. */
export const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

/**
 * Score-ring reveal for the gauge. `delay` in seconds; honors reduced motion
 * (jumps straight to the final offset).
 *
 * @param {number} circumference full dash length
 * @param {number} offset        final stroke-dashoffset (the drawn arc)
 * @param {number} [delay=0]     seconds before the draw starts
 */
export function scoreReveal(circumference, offset, delay = 0) {
  const reduced = prefersReducedMotion();
  return {
    initial: { strokeDashoffset: reduced ? offset : circumference },
    animate: { strokeDashoffset: offset },
    transition: reduced
      ? { duration: 0 }
      : { duration: 1.4, ease: [0.4, 0, 0.2, 1], delay: delay + 0.3 },
  };
}
