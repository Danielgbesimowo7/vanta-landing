import type { Transition, Variants } from 'motion/react'

/** Fluid, water-like out-curve used across the page. */
export const EASE = [0.22, 1, 0.36, 1] as const
/** Gentle in-out for continuous / ambient moves. */
export const EASE_SOFT = [0.65, 0, 0.35, 1] as const

/** Soft spring — no visible overshoot, settles like liquid. */
export const SPRING: Transition = { type: 'spring', stiffness: 70, damping: 20, mass: 1 }
/** Bubbly spring for "pop" moments (cards, chips). */
export const SPRING_POP: Transition = { type: 'spring', stiffness: 260, damping: 16, mass: 0.9 }
/** Snappy but smooth spring for UI (tabs, toggles). */
export const SPRING_UI: Transition = { type: 'spring', stiffness: 380, damping: 34, mass: 0.8 }

/** Hover response — quick to react, soft to settle. */
export const SPRING_HOVER: Transition = { type: 'spring', stiffness: 320, damping: 22, mass: 0.8 }

export const VIEWPORT = { once: true, amount: 0.35 } as const

/** Rise reveal used for copy blocks. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE, delay },
  }),
}

/** Bubble pop — scales from nothing with a soft overshoot. */
export const bubble: Variants = {
  hidden: { opacity: 0, scale: 0.4 },
  show: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { ...SPRING_POP, delay, opacity: { duration: 0.25, delay } },
  }),
}
