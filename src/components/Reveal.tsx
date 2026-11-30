import { motion, type HTMLMotionProps } from 'motion/react'
import { Fragment, type ElementType, type ReactNode } from 'react'
import { EASE, VIEWPORT, fadeUp } from '../lib/motion'

/** Fades a block up into place, either on mount or on scroll into view. */
export function Reveal({
  delay = 0,
  onMount = false,
  children,
  ...rest
}: { delay?: number; onMount?: boolean; children: ReactNode } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      custom={delay}
      {...(onMount ? { animate: 'show' } : { whileInView: 'show', viewport: VIEWPORT })}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

type WordsProps = {
  /** Lines of text — each rendered on its own line. */
  lines: ReactNode[][] | string[]
  as?: ElementType
  className?: string
  lineClassName?: string
  delay?: number
  stagger?: number
  onMount?: boolean
}

/**
 * Word-by-word rise. Each word lifts and fades in, staggered,
 * giving headlines a fluid, liquid entrance.
 */
export function Words({ lines, as: Tag = 'h2', className, lineClassName, delay = 0, stagger = 0.055, onMount = false }: WordsProps) {
  const normalised = (lines as (string | ReactNode[])[]).map((l) => (typeof l === 'string' ? l.split(' ') : l))
  // running word index across lines, so the stagger flows from line to line
  const starts = normalised.map((_, li) => normalised.slice(0, li).reduce((n, l) => n + l.length, 0))
  const trigger = onMount ? { animate: 'show' } : { whileInView: 'show', viewport: VIEWPORT }

  return (
    <motion.div initial="hidden" {...trigger} role="presentation">
      <Tag className={className}>
        {normalised.map((words, li) => (
          <span key={li} className={`block ${lineClassName ?? ''}`}>
            {words.map((w, wi) => {
              const d = delay + (starts[li] + wi) * stagger
              return (
                <Fragment key={wi}>
                  <motion.span
                    className="inline-block"
                    variants={{
                      hidden: { opacity: 0, y: '0.42em' },
                      show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE, delay: d } },
                    }}
                  >
                    {w}
                  </motion.span>
                  {wi < words.length - 1 ? ' ' : null}
                </Fragment>
              )
            })}
          </span>
        ))}
      </Tag>
    </motion.div>
  )
}
