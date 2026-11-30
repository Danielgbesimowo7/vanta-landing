import Lenis from 'lenis'

let instance: Lenis | null = null

export function initLenis() {
  if (instance || typeof window === 'undefined') return instance
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null
  instance = new Lenis({
    autoRaf: true,
    lerp: 0.085, // fluid, slightly "liquid" inertia
    wheelMultiplier: 0.95,
    smoothWheel: true,
  })
  return instance
}

export function destroyLenis() {
  instance?.destroy()
  instance = null
}

/** Smoothly scroll to an in-page anchor (falls back to native when Lenis is off). */
export function scrollToId(id: string) {
  // Prefer the visible match (desktop and mobile compositions both exist in the DOM).
  const candidates = [document.getElementById(id), ...document.querySelectorAll<HTMLElement>(`[data-anchor="${id}"]`)]
  const el = candidates.find((c): c is HTMLElement => !!c && c.getClientRects().length > 0)
  if (!el) return
  if (instance) instance.scrollTo(el, { offset: -16, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
