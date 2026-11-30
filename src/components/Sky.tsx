import sky from '../assets/hero/sky.webp'

/**
 * Tinted sky used by the Hero and Final CTA: cloud photo + brand-green hue
 * blend + 38% white wash (matches the Figma fill stack exactly). The photo
 * drifts continuously so the clouds feel alive.
 */
export function SkyFill({ drift = 'a' }: { drift?: 'a' | 'b' }) {
  return (
    <div aria-hidden className="absolute inset-0 isolate overflow-hidden">
      <img
        src={sky}
        alt=""
        data-ambient
        className={`absolute inset-0 size-full max-w-none object-cover ${drift === 'a' ? 'animate-cloud-a' : 'animate-cloud-b'}`}
      />
      <div className="absolute inset-0 bg-[#27a936] mix-blend-hue" />
      <div className="absolute inset-0 bg-white/38" />
    </div>
  )
}
