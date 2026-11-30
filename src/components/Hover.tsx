import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'
import { SPRING_HOVER } from '../lib/motion'

type Props = {
  children: ReactNode
  /** Upward lift in px. */
  lift?: number
  scale?: number
  /** Extra rotation on hover — pass the negative of a card's tilt to straighten it. */
  rotate?: number
} & Omit<HTMLMotionProps<'div'>, 'children'>

/**
 * Hover response for illustration pieces (cards, chips, avatars, flags).
 * Lives on its own element, separate from entrance variants, so the
 * return-to-rest is always an immediate soft spring (never delayed).
 */
export function Hover({ children, lift = 6, scale = 1.04, rotate = 0, className, ...rest }: Props) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -lift, scale, rotate }}
      whileTap={{ scale: scale * 0.98 }}
      transition={SPRING_HOVER}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
