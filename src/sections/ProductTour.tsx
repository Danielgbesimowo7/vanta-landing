import { AnimatePresence, motion, useInView, type Variants } from 'motion/react'
import { useRef, useState } from 'react'
import { ScaleStage } from '../components/ScaleStage'
import { Words } from '../components/Reveal'
import { Hover } from '../components/Hover'
import { EASE, SPRING, SPRING_HOVER, SPRING_POP, SPRING_UI } from '../lib/motion'

import backdrop from '../assets/tour/backdrop.svg'
import mBackdrop from '../assets/mobile/tour-backdrop.svg'
import dot from '../assets/tour/dot.svg'
import phExchange from '../assets/tour/iphone-exchange.webp'
import phWallets from '../assets/tour/iphone-wallets.webp'
import phSplit from '../assets/tour/iphone-split.webp'
import eL1 from '../assets/tour/leader-1.svg'
import eL2 from '../assets/tour/leader-2.svg'
import eL3 from '../assets/tour/leader-3.svg'
import eL4 from '../assets/tour/leader-4.svg'
import wL1 from '../assets/tour/w-leader-1.svg'
import wL2 from '../assets/tour/w-leader-2.svg'
import wL3 from '../assets/tour/w-leader-3.svg'
import wL4 from '../assets/tour/w-leader-4.svg'
import sL1 from '../assets/tour/s-leader-1.svg'
import sL2 from '../assets/tour/s-leader-2.svg'
import sL3 from '../assets/tour/s-leader-3.svg'
import sL4 from '../assets/tour/s-leader-4.svg'

/* ================================================================== */
/* Data — positions are the exact Figma coordinates                    */
/* ================================================================== */

type Callout = { title: string; body: string; mobileBody?: string }
type Leader = { src: string; left: number; top: number; w: number; h: number; dot: [number, number] }
type Variant = {
  key: 'wallets' | 'exchange' | 'split'
  label: string
  subtitle: string
  mobileSubtitle?: string
  phone: string
  phoneAlt: string
  phoneLeft: number
  phoneShadow: string
  /** Callouts numbered 1–4 (1 & 3 on the left, 2 & 4 on the right). */
  callouts: [Callout, Callout, Callout, Callout]
  /** Leaders for callouts 1, 2, 3, 4. */
  leaders: [Leader, Leader, Leader, Leader]
}

// Figma box-shadows translated to alpha-following drop-shadows (the device PNGs have transparent corners)
const SHADOW_A = 'drop-shadow(0px 30px 40px rgba(13,26,13,0.15))'
const SHADOW_B = 'drop-shadow(0px 26px 34px rgba(13,46,20,0.13))'

const VARIANTS: Variant[] = [
  {
    key: 'wallets',
    label: 'Wallets',
    subtitle: 'Available, pending and allocated money — always shown separately, never blurred together.',
    phone: phWallets,
    phoneAlt: 'Vanta Wallets screen showing available, pending and allocated USD balances',
    phoneLeft: 543,
    phoneShadow: SHADOW_B,
    callouts: [
      { title: 'Available to spend', body: 'What you can use right now. Pending money is never counted in.' },
      { title: 'Allocated by Smart Split', body: 'Money already labelled for your categories, still in the same wallet.' },
      { title: 'Pending, kept apart', body: 'Incoming payments show as pending until they clear — never styled as done.' },
      { title: 'Account details', body: 'Local ACH & wire details to share with clients in seconds.' },
    ],
    leaders: [
      { src: wL1, left: 420, top: 486, w: 160, h: 105, dot: [574, 581] },
      { src: wL2, left: 809, top: 556, w: 163, h: 92, dot: [803, 638] },
      { src: wL3, left: 420, top: 640, w: 163, h: 104, dot: [577, 638] },
      { src: wL4, left: 809, top: 743, w: 163, h: 41, dot: [803, 741] },
    ],
  },
  {
    key: 'exchange',
    label: 'Exchange',
    subtitle: 'See what you’ll pay, what arrives and where your money sits — before you tap confirm.',
    mobileSubtitle: 'See what you’ll pay, what arrives and where your money sits — before you confirm.',
    phone: phExchange,
    phoneAlt: 'Vanta Review exchange screen converting $540.00 to ₦745,772.40',
    phoneLeft: 544,
    phoneShadow: SHADOW_A,
    callouts: [
      { title: 'Rate locked', body: 'The rate holds for 30 seconds. If it runs out, you get a fresh quote — never a surprise.', mobileBody: 'The rate holds for 30 seconds. If it runs out, you get a fresh quote.' },
      { title: 'Fees, upfront', body: 'A flat 0.5% fee, shown in dollars before anything moves.' },
      { title: 'Exactly what arrives', body: 'The amount that lands in your NGN wallet, shown before you confirm.', mobileBody: 'The amount that lands in your NGN wallet, before you confirm.' },
      { title: 'Balances after', body: 'See both wallets as they’ll look once the exchange completes.', mobileBody: 'Both wallets as they’ll look once the exchange completes.' },
    ],
    leaders: [
      { src: eL1, left: 420, top: 496, w: 153, h: 58, dot: [567, 544] },
      { src: eL2, left: 821, top: 556, w: 151, h: 81, dot: [815, 627] },
      { src: eL3, left: 420, top: 694, w: 153, h: 50, dot: [567, 692] },
      { src: eL4, left: 821, top: 753, w: 151, h: 31, dot: [815, 751] },
    ],
  },
  {
    key: 'split',
    label: 'Smart Split',
    subtitle: 'Every confirmed payment is divided by your rules — labels on one balance, not separate accounts.',
    phone: phSplit,
    phoneAlt: 'Vanta Split payment screen allocating $3,200.00 across four categories',
    phoneLeft: 543,
    phoneShadow: SHADOW_B,
    callouts: [
      { title: 'Confirmed first', body: 'Only confirmed payments are split. Pending money waits until it clears.' },
      { title: 'Your rules, applied', body: 'Each category gets its share automatically — 40% to Essentials here.' },
      { title: 'Always adds up', body: 'Allocations total 100%, so every dollar of the payment has a place.' },
      { title: 'No money moves', body: 'Categories are labels on your USD wallet. Spend from any of them, any time.' },
    ],
    leaders: [
      { src: sL1, left: 420, top: 446, w: 160, h: 48, dot: [574, 444] },
      { src: sL2, left: 806, top: 500, w: 166, h: 64, dot: [800, 498] },
      { src: sL3, left: 420, top: 664, w: 160, h: 80, dot: [574, 662] },
      { src: sL4, left: 806, top: 738, w: 166, h: 56, dot: [800, 736] },
    ],
  },
]

/** Callout card slots: number → position. */
const SLOTS: Record<number, { left: number; top: number; side: 'l' | 'r' }> = {
  1: { left: 120, top: 437, side: 'l' },
  2: { left: 972, top: 507, side: 'r' },
  3: { left: 120, top: 687, side: 'l' },
  4: { left: 972, top: 727, side: 'r' },
}

/* Mobile phone sits at (64, 235) at 278/306 of the desktop size. */
const M_SCALE = 278 / 306
function mobileMarker(v: Variant, i: number) {
  const [dx, dy] = v.leaders[i].dot
  const left = dx < 700
  return { left: left ? 61 : 323, top: 235 + (dy + 6 - 327) * M_SCALE - 11 }
}

/* ================================================================== */
/* Motion                                                              */
/* ================================================================== */

const phoneV: Variants = {
  hidden: { opacity: 0, y: 70, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { ...SPRING, opacity: { duration: 0.6 } } },
  exit: { opacity: 0, y: -24, scale: 0.97, transition: { duration: 0.45, ease: EASE } },
}

const calloutV: Variants = {
  hidden: (c: { side: 'l' | 'r' }) => ({ opacity: 0, x: c.side === 'l' ? -36 : 36 }),
  show: (c: { d: number }) => ({ opacity: 1, x: 0, transition: { duration: 0.85, ease: EASE, delay: c.d } }),
  exit: (c: { side: 'l' | 'r' }) => ({ opacity: 0, x: c.side === 'l' ? 18 : -18, transition: { duration: 0.35, ease: EASE } }),
}

const leaderV: Variants = {
  hidden: (c: { side: 'l' | 'r' }) => ({ clipPath: c.side === 'l' ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)' }),
  show: (c: { d: number }) => ({ clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.9, ease: EASE, delay: c.d } }),
  exit: { opacity: 0, transition: { duration: 0.25 } },
}

const dotV: Variants = {
  hidden: { scale: 0, opacity: 0 },
  show: (d: number) => ({ scale: 1, opacity: 1, transition: { ...SPRING_POP, delay: d } }),
  exit: { scale: 0, opacity: 0, transition: { duration: 0.25 } },
}

/* ================================================================== */
/* Pieces                                                              */
/* ================================================================== */

/** Continuous water-ripple rings emanating from the phone. */
function Ripples({ cx, cy, size, rings = 4, period = 8, pulseKey }: { cx: number; cy: number; size: number; rings?: number; period?: number; pulseKey: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {Array.from({ length: rings }).map((_, i) => (
        <span
          key={i}
          data-ambient
          className="absolute rounded-full border border-[rgba(39,169,54,0.16)]"
          style={{
            left: cx,
            top: cy,
            width: size,
            height: size,
            boxShadow: 'inset 0 0 40px rgba(39,169,54,0.035)',
            animation: `ripple ${period}s cubic-bezier(0.22, 0.61, 0.36, 1) ${(-period / rings) * i}s infinite`,
          }}
        />
      ))}
      {/* a brighter wave every time the view changes */}
      <AnimatePresence>
        <motion.span
          key={pulseKey}
          className="absolute rounded-full border-[1.5px] border-[rgba(39,169,54,0.28)]"
          style={{ left: cx, top: cy, width: size * 0.7, height: size * 0.7, x: '-50%', y: '-50%' }}
          initial={{ scale: 0.2, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: 2.4, ease: [0.22, 0.61, 0.36, 1] }}
        />
      </AnimatePresence>
    </div>
  )
}

function Tabs({ active, onChange, mobile }: { active: number; onChange: (i: number) => void; mobile?: boolean }) {
  return (
    <div role="tablist" aria-label="App screens" className={`flex items-center rounded-full bg-tile p-[4px] ${mobile ? 'gap-[2px]' : 'gap-[4px]'}`}>
      {VARIANTS.map((v, i) => {
        const on = i === active
        return (
          <button
            key={v.key}
            role="tab"
            aria-selected={on}
            aria-controls={`tour-panel-${mobile ? 'm' : 'd'}`}
            onClick={() => onChange(i)}
            className={`relative rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand ${mobile ? 'px-[14px] py-[8px]' : 'px-[20px] py-[10px]'}`}
          >
            {on && (
              <motion.span
                layoutId={`tab-pill-${mobile ? 'm' : 'd'}`}
                className={`absolute inset-0 rounded-full bg-surface ${mobile ? 'shadow-[0px_4px_6px_rgba(13,26,13,0.08)]' : 'shadow-[0px_4px_12px_-8px_rgba(13,26,13,0.08)]'}`}
                transition={SPRING_UI}
              />
            )}
            <span
              className={`relative block font-medium whitespace-nowrap transition-colors duration-500 ease-[var(--ease-fluid)] ${on ? 'text-ink' : 'text-ink-2 hover:text-ink'} ${
                mobile ? 'text-[12px] leading-[16px]' : 'text-[14px] leading-[20px] tracking-[-0.028px]'
              }`}
            >
              {v.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function Subtitle({ text, className }: { text: string; className: string }) {
  return (
    <div className="relative grid place-items-center">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.p
          key={text}
          className={className}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          {text}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

function Marker({ n, size = 24, ring }: { n: number; size?: number; ring?: boolean }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-brand ${ring ? 'border-[5px] border-[rgba(39,169,54,0.25)] bg-clip-padding' : ''}`}
      style={{ width: size, height: size }}
    >
      <p className="text-[12px] leading-[16px] font-medium text-white">{n}</p>
    </div>
  )
}

/** Pulsing leader-end dot (uses the Figma ellipse asset). */
function Dot({ left, top, d, active }: { left: number; top: number; d: number; active?: boolean }) {
  return (
    <motion.div variants={dotV} custom={d} className="absolute size-[12px]" style={{ left, top }}>
      <motion.div className="absolute inset-0" animate={{ scale: active ? 1.6 : 1 }} transition={SPRING_HOVER}>
      <span
        aria-hidden
        data-ambient
        className="absolute inset-0 rounded-full bg-brand"
        style={{ animation: `dot-pulse 2.4s cubic-bezier(0.22,1,0.36,1) ${d}s infinite` }}
      />
      <img src={dot} alt="" width={24} height={24} className="absolute inset-[-50%] block max-w-none" />
      </motion.div>
    </motion.div>
  )
}

/* ================================================================== */
/* Desktop                                                             */
/* ================================================================== */

function DesktopTour({ active, setActive, shown }: { active: number; setActive: (i: number) => void; shown: boolean }) {
  const v = VARIANTS[active]
  const state = shown ? 'show' : 'hidden'
  const [hovered, setHovered] = useState<number | null>(null)
  return (
    <div className="relative size-full">
      <div className="absolute top-[-160px] left-[-104px] size-[1600px]" aria-hidden>
        <img src={backdrop} alt="" width={1600} height={1600} className="animate-breathe block size-full" data-ambient />
      </div>
      <Ripples cx={696} cy={640} size={1600} pulseKey={v.key} />

      <div className="absolute inset-x-0 top-[72px] flex flex-col items-center gap-[14px]">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={shown ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: EASE }}>
          THE APP
        </motion.p>
        <Words as="h2" delay={0.05} lines={['Every number, explained.']} className="text-[52px] leading-[58px] font-semibold tracking-[-1.56px] whitespace-nowrap text-ink" />
        <motion.div initial={{ opacity: 0 }} animate={shown ? { opacity: 1 } : {}} transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}>
          <Subtitle text={v.subtitle} className="text-center text-[18px] leading-[28px] tracking-[-0.054px] whitespace-nowrap text-ink-2" />
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-x-0 top-[256px] flex justify-center"
        initial={{ opacity: 0, y: 16 }}
        animate={shown ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
      >
        <Tabs active={active} onChange={setActive} />
      </motion.div>

      <div id="tour-panel-d" role="tabpanel" aria-label={v.label}>
        <AnimatePresence initial={false}>
          <motion.div key={v.key} className="pointer-events-none absolute inset-0" initial="hidden" animate={state} exit="exit">
            {/* callouts */}
            {v.callouts.map((c, i) => {
              const slot = SLOTS[i + 1]
              return (
                <motion.div
                  key={c.title}
                  custom={{ side: slot.side, d: 0.35 + (i % 2) * 0.08 + Math.floor(i / 2) * 0.14 }}
                  variants={calloutV}
                  className="pointer-events-auto absolute w-[300px]"
                  style={{ left: slot.left, top: slot.top }}
                >
                  <Hover
                    lift={6}
                    scale={1.03}
                    onHoverStart={() => setHovered(i)}
                    onHoverEnd={() => setHovered(null)}
                    className="flex w-full cursor-default flex-col items-start gap-[6px] overflow-clip rounded-[20px] bg-surface px-[20px] py-[18px] shadow-[0px_12px_30px_-8px_rgba(13,26,13,0.08)] transition-shadow duration-500 ease-[var(--ease-fluid)] hover:shadow-[0px_24px_44px_-12px_rgba(13,26,13,0.16)]"
                  >
                    <div className="flex items-center gap-[10px]">
                      <motion.div animate={{ scale: hovered === i ? 1.15 : 1 }} transition={SPRING_HOVER}>
                        <Marker n={i + 1} />
                      </motion.div>
                      <p className="text-[16px] leading-[22px] font-medium tracking-[-0.08px] whitespace-nowrap text-ink">{c.title}</p>
                    </div>
                    <p className="w-full text-[14px] leading-[20px] tracking-[-0.028px] text-ink-2">{c.body}</p>
                  </Hover>
                </motion.div>
              )
            })}

            {/* phone */}
            <div className="absolute top-[327px] h-[633px] w-[306px]" style={{ left: v.phoneLeft, filter: v.phoneShadow }}>
              <motion.img src={v.phone} alt={v.phoneAlt} variants={phoneV} className="block size-full max-w-none object-cover" />
            </div>

            {/* bottom fade */}
            <div className="absolute top-[800px] right-[calc(var(--bleed)*-1)] left-[calc(var(--bleed)*-1)] h-[140px] bg-gradient-to-b from-[rgba(237,249,238,0)] to-brand-subtle" />

            {/* leaders + dots */}
            {v.leaders.map((l, i) => {
              const side = SLOTS[i + 1].side
              const d = 0.75 + (i % 2) * 0.08 + Math.floor(i / 2) * 0.14
              return (
                <div key={i}>
                  <motion.img
                    src={l.src}
                    alt=""
                    width={l.w}
                    height={l.h}
                    custom={{ side, d }}
                    variants={leaderV}
                    className="absolute block max-w-none"
                    style={{ left: l.left, top: l.top }}
                  />
                  <Dot left={l.dot[0]} top={l.dot[1]} d={d + 0.75} active={hovered === i} />
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ================================================================== */
/* Mobile                                                              */
/* ================================================================== */

function MobileTour({ active, setActive, shown }: { active: number; setActive: (i: number) => void; shown: boolean }) {
  const v = VARIANTS[active]
  const state = shown ? 'show' : 'hidden'
  return (
    <div className="relative overflow-clip rounded-[32px] bg-gradient-to-b from-white via-[#f9fdf9] via-55% to-brand-subtle">
      <ScaleStage width={406} height={828} maxScale={1.4}>
        <div className="relative size-full">
          <div className="absolute top-[105px] left-[-291px] h-[720px] w-[824px]" aria-hidden>
            <img src={mBackdrop} alt="" width={824} height={720} className="animate-breathe block size-full" data-ambient />
          </div>
          <Ripples cx={203} cy={495} size={700} rings={3} period={7} pulseKey={v.key} />

          <div className="absolute top-[40px] left-[20px] flex w-[366px] flex-col items-center gap-[10px]">
            <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={shown ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: EASE }}>
              THE APP
            </motion.p>
            <Words as="h2" delay={0.05} lines={['Every number, explained.']} className="text-center text-[30px] leading-[36px] font-semibold tracking-[-0.6px] whitespace-nowrap text-ink" />
            <Subtitle text={v.mobileSubtitle ?? v.subtitle} className="w-[366px] text-center text-[14px] leading-[20px] tracking-[-0.028px] text-ink-2" />
          </div>

          <motion.div
            className="absolute inset-x-0 top-[170px] flex justify-center"
            initial={{ opacity: 0, y: 12 }}
            animate={shown ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
          >
            <Tabs active={active} onChange={setActive} mobile />
          </motion.div>

          <AnimatePresence initial={false}>
            <motion.div key={v.key} className="pointer-events-none absolute inset-0" initial="hidden" animate={state} exit="exit">
              <div className="absolute top-[235px] left-[64px] h-[575px] w-[278px]" style={{ filter: 'drop-shadow(0px 20px 26px rgba(13,26,13,0.13))' }}>
                <motion.img src={v.phone} alt={v.phoneAlt} variants={phoneV} className="block size-full max-w-none object-cover" />
              </div>
              {v.leaders.map((_, i) => {
                const m = mobileMarker(v, i)
                return (
                  <motion.div key={i} variants={dotV} custom={0.6 + i * 0.1} className="absolute" style={{ left: m.left, top: m.top }}>
                    <span
                      aria-hidden
                      data-ambient
                      className="absolute inset-0 rounded-full bg-brand"
                      style={{ animation: `dot-pulse 2.4s cubic-bezier(0.22,1,0.36,1) ${i * 0.3}s infinite` }}
                    />
                    <Marker n={i + 1} size={22} ring />
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </ScaleStage>

      <div id="tour-panel-m" role="tabpanel" aria-label={v.label} className="relative mx-auto grid w-full max-w-[560px] px-[20px] pb-[28px]">
        <AnimatePresence initial={false}>
          <motion.div key={v.key} className="col-start-1 row-start-1 flex flex-col gap-[10px]" initial="hidden" animate={state} exit="exit">
            {v.callouts.map((c, i) => (
              <motion.div
                key={c.title}
                custom={{ side: i % 2 ? 'r' : 'l', d: 0.15 + i * 0.08 }}
                variants={calloutV}
              >
                <Hover
                  lift={4}
                  scale={1.02}
                  className="flex w-full items-start gap-[12px] rounded-[18px] bg-surface py-[14px] pr-[16px] pl-[14px]"
                  style={{ boxShadow: '0px 8px 10px rgba(13,26,13,0.06)' }}
                >
                  <Marker n={i + 1} />
                  <div className="flex min-w-px flex-1 flex-col items-start gap-[2px]">
                    <p className="text-[16px] leading-[22px] font-medium tracking-[-0.08px] whitespace-nowrap text-ink">{c.title}</p>
                    <p className="w-full text-[12px] leading-[16px] text-ink-2">{c.mobileBody ?? c.body}</p>
                  </div>
                </Hover>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ================================================================== */
/* Section                                                             */
/* ================================================================== */

export function ProductTour() {
  const [active, setActive] = useState(1) // "Exchange" is the default view
  const ref = useRef<HTMLElement>(null)
  const shown = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref} id="the-app" aria-label="The app" className="scroll-mt-[24px] px-[12px] lg:px-[24px]">
      <ScaleStage width={1392} height={940} className="hidden overflow-clip rounded-[40px] bg-gradient-to-b from-white via-[#f9fdf9] via-55% to-brand-subtle lg:block">
        <DesktopTour active={active} setActive={setActive} shown={shown} />
      </ScaleStage>
      <div className="lg:hidden">
        <MobileTour active={active} setActive={setActive} shown={shown} />
      </div>
    </section>
  )
}
