import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

type Props = {
  /** Artboard width in design pixels. */
  width: number
  /** Artboard height in design pixels. */
  height: number
  /** Upper bound for the scale factor (default 1 = never upscale). */
  maxScale?: number
  className?: string
  innerClassName?: string
  style?: CSSProperties
  children: ReactNode
}

/**
 * Renders an absolutely-composed Figma artboard at its exact design size and
 * scales it proportionally to the available width. Keeps compositions
 * pixel-faithful between breakpoints instead of approximating them.
 */
export function ScaleStage({ width, height, maxScale = 1, className, innerClassName, style, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [bleed, setBleed] = useState(0)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const s = Math.min(maxScale, el.clientWidth / width)
      setScale(s)
      // free space either side of the artboard, in artboard pixels
      setBleed(Math.max(0, (el.clientWidth / s - width) / 2))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [width, maxScale])

  return (
    <div ref={ref} className={className} style={{ ...style, height: height * scale, position: 'relative' }}>
      <div
        className={innerClassName}
        style={{
          // lets full-bleed layers (e.g. the hero sky) extend past the artboard
          ['--bleed' as string]: `${bleed}px`,
          width,
          height,
          position: 'absolute',
          left: '50%',
          top: 0,
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: 'top center',
        }}
      >
        {children}
      </div>
    </div>
  )
}
