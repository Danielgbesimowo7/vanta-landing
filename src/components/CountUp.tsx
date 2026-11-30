import { animate, useInView, useMotionValue, useTransform, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { EASE } from '../lib/motion'

/** Counts from 0 to `to` once the element scrolls into view. */
export function CountUp({ to, suffix = '', delay = 0, duration = 1.4, className }: { to: number; suffix?: string; delay?: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const mv = useMotionValue(0)
  const text = useTransform(mv, (v) => `${Math.round(v)}${suffix}`)

  useEffect(() => {
    if (!inView) return
    const c = animate(mv, to, { duration, delay, ease: EASE })
    return () => c.stop()
  }, [inView, mv, to, delay, duration])

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  )
}
