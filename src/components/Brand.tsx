import glyph28 from '../assets/hero/glyph.svg'
import glyph24 from '../assets/mobile/glyph-24.svg'
import glyph32 from '../assets/footer/glyph.svg'
import flagUsd from '../assets/shared/flag-usd.svg'
import flagGbp from '../assets/shared/flag-gbp.svg'
import flagEur from '../assets/shared/flag-eur.svg'
import flagNgn from '../assets/shared/flag-ngn.svg'

/** Logo / Lockup — glyph + "vanta" wordmark. `size` is the glyph size in px. */
export function Logo({ size = 28 }: { size?: number }) {
  const k = size / 28
  const glyph = size === 24 ? glyph24 : size === 32 ? glyph32 : glyph28
  return (
    <span className="inline-flex shrink-0 items-center" style={{ gap: 5.6 * k }} aria-label="Vanta">
      <img src={glyph} alt="" width={size} height={size} className="block shrink-0" />
      <span
        className="font-semibold whitespace-nowrap text-ink"
        style={{ fontSize: 22.4 * k, lineHeight: `${25.2 * k}px`, letterSpacing: -0.896 * k }}
      >
        vanta
      </span>
    </span>
  )
}

export type Currency = 'USD' | 'GBP' | 'EUR' | 'NGN'
const FLAGS: Record<Currency, string> = { USD: flagUsd, GBP: flagGbp, EUR: flagEur, NGN: flagNgn }

/** Currency Flag component (circular). */
export function Flag({ currency, size, className = '' }: { currency: Currency; size: number; className?: string }) {
  return <img src={FLAGS[currency]} alt="" width={size} height={size} className={`block shrink-0 ${className}`} />
}
