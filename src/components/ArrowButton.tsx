import arrowSm from '../assets/hero/arrow-right.svg'
import arrowLg from '../assets/hero/arrow-right-lg.svg'

type Props = {
  label?: string
  size?: 'md' | 'lg'
  href?: string
  className?: string
}

/**
 * "CTA / Get the app" — dark pill with a white circular arrow chip.
 * On hover only the arrow reacts: it glides out to the right while a twin
 * arrow flows in from the left (the pill itself stays perfectly still).
 */
export function ArrowButton({ label = 'Get the app', size = 'md', href = '#get-the-app', className = '' }: Props) {
  const lg = size === 'lg'
  const icon = lg ? arrowLg : arrowSm
  const iconSize = lg ? 17.6 : 16

  return (
    <a
      href={href}
      className={`group inline-flex shrink-0 items-center overflow-clip rounded-full bg-ink outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
        lg ? 'gap-[11px] py-[8.8px] pr-[8.8px] pl-[24.2px]' : 'gap-[10px] py-[8px] pr-[8px] pl-[22px]'
      } ${className}`}
    >
      <span
        className={`whitespace-nowrap font-medium text-white ${
          lg ? 'text-[15.4px] leading-[22px] tracking-[-0.0308px]' : 'text-[14px] leading-[20px] tracking-[-0.028px]'
        }`}
      >
        {label}
      </span>
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface ${
          lg ? 'size-[39.6px]' : 'size-[36px]'
        }`}
      >
        <img
          src={icon}
          alt=""
          width={iconSize}
          height={iconSize}
          className="block transition-transform duration-[650ms] ease-[var(--ease-fluid)] group-hover:translate-x-[180%] group-focus-visible:translate-x-[180%]"
        />
        <img
          src={icon}
          alt=""
          aria-hidden
          width={iconSize}
          height={iconSize}
          className="absolute block -translate-x-[180%] transition-transform duration-[650ms] ease-[var(--ease-fluid)] group-hover:translate-x-0 group-focus-visible:translate-x-0"
        />
      </span>
    </a>
  )
}
