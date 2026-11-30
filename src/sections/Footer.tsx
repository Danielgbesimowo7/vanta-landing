import { motion, useScroll, useTransform, type MotionValue, type Variants } from 'motion/react'
import { useRef } from 'react'
import { ArrowButton } from '../components/ArrowButton'
import { Flag, Logo, type Currency } from '../components/Brand'
import { Hover } from '../components/Hover'
import { Words } from '../components/Reveal'
import { ScaleStage } from '../components/ScaleStage'
import { EASE, SPRING_POP } from '../lib/motion'
import { scrollToId } from '../lib/lenis'

import iconMessage from '../assets/footer/icon-message.svg'
import streams from '../assets/footer/streams.svg'
import mStreams from '../assets/mobile/streams.svg'
import glyphInverse from '../assets/footer/glyph-inverse.svg'
import mGlyphInverse from '../assets/mobile/glyph-inverse.svg'
import socialX from '../assets/footer/social-x.svg'
import socialIg from '../assets/footer/social-ig.svg'
import socialIn from '../assets/footer/social-in.svg'

const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: (d: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay: d } }),
}
const reveal = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.25 } } as const

const COLS: { title: string; links: string[] }[] = [
  { title: 'Product', links: ['Wallets', 'Receive', 'Send', 'Exchange', 'Smart Split', 'Insights'] },
  { title: 'Company', links: ['About', 'Careers', 'Press', 'Blog'] },
  { title: 'Help', links: ['Help centre', 'FAQs', 'Security', 'Status'] },
]
const CURRENCIES: { c: Currency; name: string }[] = [
  { c: 'USD', name: 'US Dollar' },
  { c: 'GBP', name: 'British Pound' },
  { c: 'EUR', name: 'Euro' },
  { c: 'NGN', name: 'Nigerian Naira' },
]
const ANCHORS: Record<string, string> = { 'Smart Split': 'the-app', Exchange: 'the-app', Wallets: 'the-app', FAQs: 'faq', Security: 'security', Send: 'features' }

/* ------------------------------------------------------------------ */

function FooterLink({ label }: { label: string }) {
  const anchor = ANCHORS[label]
  return (
    <a
      href={anchor ? `#${anchor}` : '#'}
      onClick={(e) => {
        if (!anchor) return
        e.preventDefault()
        scrollToId(anchor)
      }}
      className="group relative inline-block text-[14px] leading-[20px] tracking-[-0.028px] whitespace-nowrap text-ink"
    >
      <span className="inline-block transition-transform duration-500 ease-[var(--ease-fluid)] group-hover:translate-x-[3px]">{label}</span>
      <span className="absolute -bottom-[2px] left-0 h-px w-full origin-right scale-x-0 bg-brand transition-transform duration-500 ease-[var(--ease-fluid)] group-hover:origin-left group-hover:scale-x-100" />
    </a>
  )
}

function Columns({ mobile }: { mobile?: boolean }) {
  return (
    <div className={mobile ? 'flex w-full flex-wrap content-start items-start gap-[28px]' : 'flex items-start gap-[56px]'}>
      {COLS.map((col, ci) => (
        <div key={col.title} className="flex flex-col items-start gap-[12px]">
          <motion.p variants={rise} custom={0.2 + ci * 0.08} className="text-[12px] leading-[16px] font-medium whitespace-nowrap text-ink-3">
            {col.title}
          </motion.p>
          {col.links.map((l, li) => (
            <motion.div key={l} variants={rise} custom={0.26 + ci * 0.08 + li * 0.04}>
              <FooterLink label={l} />
            </motion.div>
          ))}
        </div>
      ))}
      <div className={`flex flex-col items-start gap-[12px] ${mobile ? 'basis-full' : ''}`}>
        <motion.p variants={rise} custom={0.44} className="text-[12px] leading-[16px] font-medium whitespace-nowrap text-ink-3">
          Currencies
        </motion.p>
        {CURRENCIES.map((c, i) => (
          <motion.div key={c.c} variants={rise} custom={0.5 + i * 0.05} className="flex items-center gap-[8px]">
            <motion.span
              variants={{ hidden: { scale: 0, rotate: -90 }, show: { scale: 1, rotate: 0, transition: { ...SPRING_POP, delay: 0.55 + i * 0.06 } } }}
              className="inline-flex"
            >
              <Flag currency={c.c} size={18} />
            </motion.span>
            <p className="text-[14px] leading-[20px] tracking-[-0.028px] whitespace-nowrap text-ink">{c.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function Intro({ mobile }: { mobile?: boolean }) {
  return (
    <div className={`flex flex-col items-start gap-[20px] ${mobile ? 'w-full' : 'w-[440px]'}`}>
      <motion.div variants={{ hidden: { opacity: 0, scale: 0.6, rotate: -8 }, show: { opacity: 1, scale: 1, rotate: 0, transition: SPRING_POP } }} style={{ transformOrigin: 'left center' }}>
        <Logo size={mobile ? 28 : 32} />
      </motion.div>
      <Words
        as="p"
        delay={0.08}
        lines={['Earn anywhere.', 'Stay in sync.']}
        className={mobile ? 'text-[32px] font-semibold tracking-[-0.96px] whitespace-nowrap text-ink' : 'text-[44px] font-semibold tracking-[-1.32px] whitespace-nowrap text-ink'}
        lineClassName={mobile ? 'leading-[38px]' : 'leading-[50px]'}
      />
      <motion.p variants={rise} custom={0.25} className="w-full text-[16px] leading-[24px] tracking-[-0.048px] text-ink-2">
        One account for income in USD, GBP, EUR and NGN — organised the moment it lands.
      </motion.p>
      <motion.div variants={rise} custom={0.35} className="flex items-center gap-[16px]">
        <ArrowButton />
        <a href="mailto:support@vanta.app" className="group flex items-center gap-[6px]">
          <img src={iconMessage} alt="" width={18} height={18} className="transition-transform duration-500 ease-[var(--ease-fluid)] group-hover:-rotate-12" />
          <span className="text-[14px] leading-[20px] font-medium tracking-[-0.028px] whitespace-nowrap text-brand-ink">Contact support</span>
        </a>
      </motion.div>
    </div>
  )
}

/* ------------------------------ wordmark ------------------------------ */

/**
 * Giant "vanta" wordmark. Kept as a single text run so the font's kerning
 * stays intact. It rises up out of its own baseline (a clean clip reveal)
 * and drifts with a gentle scroll parallax. Spacing is fixed at the design
 * value — no re-layout while scrolling, so the letters stay perfectly still.
 */
function Wordmark({ mobile, progress }: { mobile?: boolean; progress: MotionValue<number> }) {
  const y = useTransform(progress, [0.25, 1], mobile ? [14, 0] : [60, 0])
  return (
    <motion.div className="absolute inset-0" style={{ y }}>
      <motion.p
        className={`absolute bg-gradient-to-b from-[#d9dbde] to-[rgba(242,247,244,0)] to-92% bg-clip-text font-semibold whitespace-nowrap text-transparent ${
          mobile ? 'top-[-15px] left-px text-[148px] leading-none tracking-[-8.88px]' : 'top-[-51px] left-0 text-[514px] leading-none tracking-[-30.84px]'
        }`}
        variants={{
          hidden: { opacity: 0, y: '30%', clipPath: 'inset(100% 0% 0% 0%)' },
          show: {
            opacity: 1,
            y: '0%',
            clipPath: 'inset(0% 0% 0% 0%)',
            transition: { duration: 1.6, ease: EASE, clipPath: { duration: 1.4, ease: EASE } },
          },
        }}
      >
        vanta
      </motion.p>
    </motion.div>
  )
}

/* ------------------------------ money streams ------------------------------ */

type Chip = { c: Currency; amount: string; left: number; top: number }

function Streams({ mobile }: { mobile?: boolean }) {
  const cfg = mobile
    ? {
        w: 366,
        h: 150,
        src: mStreams,
        tile: { left: 280, top: 61, size: 64, radius: 18, border: 1, inset: 'calc(15.63% - 0.69px)', glyph: mGlyphInverse },
        chips: [
          { c: 'USD', amount: '+$3,200.00', left: 22, top: -5 },
          { c: 'GBP', amount: '£1,250.30', left: 66, top: 100 },
        ] as Chip[],
        caption: null,
      }
    : {
        w: 1264,
        h: 250,
        src: streams,
        tile: { left: 1086, top: 99, size: 112, radius: 31.5, border: 1.75, inset: 'calc(15.63% - 1.2px)', glyph: glyphInverse },
        chips: [
          { c: 'USD', amount: '+$3,200.00', left: 152, top: 4 },
          { c: 'EUR', amount: '€980.00', left: 531, top: 46 },
          { c: 'GBP', amount: '£1,250.30', left: 278, top: 191 },
          { c: 'NGN', amount: '₦745,772.40', left: 632, top: 151 },
        ] as Chip[],
        caption: { left: 1100, top: 225 },
      }

  return (
    <div className="relative" style={{ width: cfg.w, height: cfg.h }}>
      {/* streams draw in, flowing toward the balance */}
      <motion.div
        className="absolute inset-0"
        variants={{
          hidden: { clipPath: 'inset(0% 100% 0% 0%)' },
          show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.8, ease: EASE, delay: 0.15 } },
        }}
      >
        <img src={cfg.src} alt="" width={cfg.w} height={cfg.h} className="absolute inset-0 block" />
        {/* light pulses travelling along the streams */}
        <img src={cfg.src} alt="" aria-hidden width={cfg.w} height={cfg.h} className="stream-flow absolute inset-0 block brightness-[1.45] saturate-[1.15]" data-ambient />
      </motion.div>

      {/* app-icon tile */}
      <motion.div
        className="absolute"
        style={{ left: cfg.tile.left, top: cfg.tile.top, width: cfg.tile.size, height: cfg.tile.size }}
        variants={{ hidden: { scale: 0, rotate: -25, opacity: 0 }, show: { scale: 1, rotate: 0, opacity: 1, transition: { ...SPRING_POP, delay: 1.05 } } }}
      >
        <Hover lift={6} scale={1.06} rotate={-6} className="group absolute inset-0 cursor-default">
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#333333] to-[#161616]"
          data-ambient
          style={{
            borderRadius: cfg.tile.radius,
            border: `${cfg.tile.border}px solid rgba(255,255,255,0.08)`,
            boxShadow: '0px 18px 18px rgba(13,26,13,0.22)',
            animation: 'glow 3.6s cubic-bezier(0.65,0,0.35,1) 1.8s infinite',
          }}
        >
          <img
            src={cfg.tile.glyph}
            alt=""
            className="absolute block size-auto transition-transform duration-500 ease-[var(--ease-fluid)] group-hover:scale-110"
            style={{ inset: cfg.tile.inset }}
          />
        </div>
        </Hover>
      </motion.div>

      {/* currency chips riding the streams */}
      {cfg.chips.map((ch, i) => (
        <motion.div
          key={ch.c}
          className="absolute hover:z-10"
          style={{ left: ch.left, top: ch.top }}
          variants={{
            hidden: { opacity: 0, x: -70, scale: 0.85 },
            show: { opacity: 1, x: 0, scale: 1, transition: { duration: 1.2, ease: EASE, delay: 0.55 + i * 0.14 } },
          }}
        >
          <div className="animate-bob" data-ambient style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${5 + i * 0.6}s` }}>
            <Hover
              lift={5}
              scale={1.07}
              className="group flex cursor-default items-center gap-[8px] rounded-full bg-surface py-[6px] pr-[14px] pl-[6px]"
              style={{ boxShadow: '0px 8px 11px rgba(13,26,13,0.12)' }}
            >
              <span className="inline-flex transition-transform duration-500 ease-[var(--ease-fluid)] group-hover:rotate-[20deg]">
                <Flag currency={ch.c} size={24} />
              </span>
              <p className="text-[14px] leading-[20px] font-medium tracking-[-0.028px] whitespace-nowrap text-ink">{ch.amount}</p>
            </Hover>
          </div>
        </motion.div>
      ))}

      {cfg.caption && (
        <motion.div variants={rise} custom={1.35} className="absolute flex flex-col items-center gap-[2px] text-center text-[12px] leading-[16px] whitespace-nowrap" style={cfg.caption}>
          <p className="text-ink-3">Every payment,</p>
          <p className="font-medium text-ink">one balance.</p>
        </motion.div>
      )}
    </div>
  )
}

/* ------------------------------ bottom bar ------------------------------ */

function BottomBar({ mobile }: { mobile?: boolean }) {
  const socials = [
    { src: socialX, label: 'X' },
    { src: socialIg, label: 'Instagram' },
    { src: socialIn, label: 'LinkedIn' },
  ]
  return (
    <motion.div
      variants={rise}
      custom={0.2}
      className={`w-full border-t border-line pt-[24px] ${mobile ? 'flex flex-col items-start gap-[16px]' : 'flex items-center justify-between'}`}
    >
      <div className={`flex text-[12px] leading-[16px] whitespace-nowrap ${mobile ? 'flex-col items-start gap-[8px]' : 'items-center gap-[20px]'}`}>
        <p className="text-ink-3">© 2026 Vanta — a financial technology company, not a bank.</p>
        <div className="flex items-start gap-[16px] text-ink-2">
          {['Terms', 'Privacy', 'Cookies'].map((t) => (
            <a key={t} href="#" className="transition-colors duration-300 hover:text-ink">
              {t}
            </a>
          ))}
        </div>
      </div>
      <div className="flex items-start gap-[8px]">
        {socials.map((s, i) => (
          <motion.a
            key={s.label}
            href="#"
            aria-label={s.label}
            className="block"
            variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { ...SPRING_POP, delay: 0.4 + i * 0.08 } } }}
          >
            <Hover lift={3} scale={1.08} className="flex size-[36px] items-center justify-center rounded-full bg-tile transition-colors duration-300 hover:bg-[#e6e6ea]">
              <img src={s.src} alt="" width={16} height={16} />
            </Hover>
          </motion.a>
        ))}
      </div>
    </motion.div>
  )
}

/* ------------------------------ section ------------------------------ */

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end end'] })

  return (
    <footer ref={ref} className="px-[12px] pb-[12px] lg:px-[24px] lg:pb-[24px]">
      {/* Desktop — artboard 1392 × 1230 */}
      <ScaleStage width={1392} height={1230} className="hidden overflow-clip rounded-[40px] bg-white lg:block">
        <div className="flex size-full flex-col items-start gap-[40px] px-[64px] pt-[64px] pb-[32px]">
          <motion.div {...reveal} className="flex w-full items-start justify-between">
            <Intro />
            <Columns />
          </motion.div>
          <motion.div {...reveal} className="relative h-[411px] w-full shrink-0 overflow-clip">
            <Wordmark progress={p} />
          </motion.div>
          <motion.div {...reveal}>
            <Streams />
          </motion.div>
          <motion.div {...reveal} className="w-full">
            <BottomBar />
          </motion.div>
        </div>
      </ScaleStage>

      {/* Mobile */}
      <div className="overflow-clip rounded-[32px] bg-white lg:hidden">
      <div className="mx-auto flex max-w-[560px] flex-col items-start gap-[32px] px-[20px] pt-[36px] pb-[24px]">
        <motion.div {...reveal} className="flex w-full flex-col items-start gap-[36px]">
          <Intro mobile />
          <Columns mobile />
        </motion.div>
        <motion.div {...reveal} className="w-full">
          <ScaleStage width={366} height={118} maxScale={1.4} className="w-full">
            <div className="relative size-full overflow-clip">
              <Wordmark mobile progress={p} />
            </div>
          </ScaleStage>
        </motion.div>
        <motion.div {...reveal} className="w-full">
          <ScaleStage width={366} height={150} maxScale={1.4} className="w-full" innerClassName="overflow-visible">
            <Streams mobile />
          </ScaleStage>
        </motion.div>
        <motion.div {...reveal} className="w-full">
          <BottomBar mobile />
        </motion.div>
      </div>
      </div>
    </footer>
  )
}
