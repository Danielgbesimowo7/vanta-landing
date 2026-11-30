import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef, useState, type ReactNode } from 'react'
import { ArrowButton } from '../components/ArrowButton'
import { Flag, Logo } from '../components/Brand'
import { Hover } from '../components/Hover'
import { Words } from '../components/Reveal'
import { ScaleStage } from '../components/ScaleStage'
import { EASE, SPRING_POP } from '../lib/motion'
import { scrollToId } from '../lib/lenis'

import { SkyFill } from '../components/Sky'
import hand from '../assets/hero/hand.webp'
import phoneShadow from '../assets/hero/phone-shadow.webp'
import phone from '../assets/hero/phone.webp'
import cloudMask from '../assets/hero/cloud-mask.svg'
import cloudMaskMobile from '../assets/mobile/cloud-mask.svg'
import arrow2 from '../assets/hero/arrow-right-2.svg'
import iconReceive from '../assets/hero/icon-receive.svg'
import iconTrend from '../assets/hero/icon-trend-up.svg'
import avatar1 from '../assets/hero/avatar-1.png'
import avatar2 from '../assets/hero/avatar-2.png'
import avatar3 from '../assets/hero/avatar-3.png'
import iconMore from '../assets/mobile/icon-more.svg'

const NAV = [
  { label: 'Product', id: 'features' },
  { label: 'Smart Split', id: 'the-app' },
  { label: 'How it works', id: 'how-it-works' },
  { label: 'Security', id: 'security' },
  { label: 'FAQ', id: 'faq' },
]

/* ---------------------------------------------------------------- */
/* Sky + clouds                                                      */
/* ---------------------------------------------------------------- */

function Clouds({ scale, mask, front }: { scale?: MotionValue<number>; mask?: string; front?: boolean }) {
  if (!front) {
    return (
      <motion.div className="absolute inset-y-0 right-[calc(var(--bleed)*-1)] left-[calc(var(--bleed)*-1)]" style={{ scale, transformOrigin: '50% 100%' }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.6, ease: EASE }}
        >
          <SkyFill drift="a" />
        </motion.div>
      </motion.div>
    )
  }
  return (
    // Grows upward from the bottom edge on scroll (never translates, so no seam can open up)
    <motion.div
      className="pointer-events-none absolute top-0 -bottom-[8px] right-[calc(var(--bleed)*-1)] left-[calc(var(--bleed)*-1)]"
      style={{ scale, transformOrigin: '50% 100%' }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ maskImage: `url("${mask}")`, maskSize: '100% 100%', maskRepeat: 'no-repeat', WebkitMaskImage: `url("${mask}")`, WebkitMaskSize: '100% 100%' }}
        initial={{ opacity: 0, y: 70 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: EASE }}
      >
        <SkyFill drift="b" />
      </motion.div>
    </motion.div>
  )
}

/* ---------------------------------------------------------------- */
/* Hand + phone                                                      */
/* ---------------------------------------------------------------- */

type Box = { left: number; top: number; width: number; height: number }

function Mockup({ group, handBox, shadowBox, phoneBox, y, scale }: { group: Box; handBox: Box; shadowBox: Box; phoneBox: Box; y: MotionValue<number>; scale: MotionValue<number> }) {
  const rel = (b: Box) => ({ left: b.left - group.left, top: b.top - group.top, width: b.width, height: b.height })
  return (
    <motion.div className="absolute" style={{ ...group, y, scale, transformOrigin: '50% 40%' }}>
      <motion.div
        className="absolute inset-0"
        initial={{ y: 420, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ y: { type: 'spring', stiffness: 38, damping: 15, mass: 1.15, delay: 0.75 }, opacity: { duration: 0.8, delay: 0.75 } }}
      >
        <img src={hand} alt="" className="pointer-events-none absolute max-w-none object-cover" style={rel(handBox)} />
        <img src={phoneShadow} alt="" className="pointer-events-none absolute max-w-none object-cover" style={rel(shadowBox)} />
        <img
          src={phone}
          alt="Vanta app home screen showing a $12,840.34 total balance, wallets and Smart Split"
          className="pointer-events-none absolute max-w-none object-cover"
          style={rel(phoneBox)}
        />
      </motion.div>
    </motion.div>
  )
}

/* ---------------------------------------------------------------- */
/* Floating cards                                                    */
/* ---------------------------------------------------------------- */

const cardShadow =
  'shadow-[0px_24px_56px_-10px_rgba(0,0,0,0.1)] transition-shadow duration-500 ease-[var(--ease-fluid)] group-hover:shadow-[0px_34px_70px_-14px_rgba(13,26,13,0.18)]'

function Bubble({ delay, y, bobDelay, children, style, tilt = 0 }: { delay: number; y: MotionValue<number>; bobDelay: string; children: ReactNode; style: React.CSSProperties; tilt?: number }) {
  return (
    <motion.div className="absolute hover:z-20" style={{ ...style, y }}>
      <motion.div
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ ...SPRING_POP, delay, opacity: { duration: 0.3, delay } }}
      >
        <div className="animate-bob" data-ambient style={{ animationDelay: bobDelay }}>
          {/* hover: the card straightens out, lifts and comes forward */}
          <Hover className="group cursor-default" lift={8} scale={1.06} rotate={-tilt}>
            {children}
          </Hover>
        </div>
      </motion.div>
    </motion.div>
  )
}

function ReceivedCard() {
  return (
    <div className="flex h-[82.72px] w-[193.782px] items-center justify-center">
      <div className="flex-none rotate-[-4.53deg]">
        <div className={`flex items-center gap-[12px] rounded-[24px] bg-surface py-[14px] pr-[20px] pl-[14px] ${cardShadow}`}>
          <div className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-brand-subtle">
            <img src={iconReceive} alt="" width={20} height={20} />
          </div>
          <div className="flex flex-col items-start whitespace-nowrap">
            <p className="text-[12px] leading-[16px] text-ink-2">Acme Inc. paid you</p>
            <p className="text-[17px] leading-[22px] font-semibold tracking-[-0.085px] text-ink">+$3,200.00</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function RateCard() {
  return (
    <div className="flex h-[159.093px] w-[259.296px] items-center justify-center">
      <div className="flex-none rotate-4">
        <div className={`flex w-[250px] flex-col items-start gap-[12px] rounded-[24px] bg-surface p-[20px] ${cardShadow}`}>
          <div className="flex items-center gap-[8px]">
            <div className="relative h-[28px] w-[44px]">
              <Flag currency="USD" size={28} className="absolute top-0 left-0" />
              <Flag currency="NGN" size={28} className="absolute top-0 left-[16px]" />
            </div>
            <p className="text-[14px] leading-[20px] font-medium tracking-[-0.028px] whitespace-nowrap text-ink">USD → NGN</p>
          </div>
          <p className="text-[28px] leading-[34px] font-semibold tracking-[-0.56px] whitespace-nowrap text-ink">₦1,388.00</p>
          <div className="flex items-center gap-[4px]">
            <img src={iconTrend} alt="" width={14} height={14} />
            <p className="text-[12px] leading-[16px] whitespace-nowrap text-ink-2">Locked for 30s · fee shown upfront</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function AvatarsCard() {
  return (
    <div className={`flex items-center gap-[12px] rounded-[24px] bg-surface px-[20px] py-[14px] ${cardShadow}`}>
      <div className="relative h-[36px] w-[88px]">
        {[avatar1, avatar2, avatar3].map((a, i) => (
          <div
            key={i}
            className={`absolute top-0 size-[36px] transition-transform duration-500 ease-[var(--ease-fluid)] ${
              ['group-hover:-translate-x-[6px]', 'group-hover:-translate-y-[4px]', 'group-hover:translate-x-[6px]'][i]
            }`}
            style={{ left: i * 26, zIndex: i }}
          >
            <img src={a} alt="" width={40} height={40} className="absolute inset-[-5.56%] block size-[calc(100%+4px)] max-w-none" />
          </div>
        ))}
      </div>
      <div className="flex flex-col items-start whitespace-nowrap">
        <p className="text-[14px] leading-[20px] font-medium tracking-[-0.028px] text-ink">Pay anyone</p>
        <p className="text-[12px] leading-[16px] text-ink-2">Bank or Vanta user</p>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Copy                                                              */
/* ---------------------------------------------------------------- */

function NewPill({ mobile }: { mobile?: boolean }) {
  return (
    <motion.a
      href="#the-app"
      onClick={(e) => {
        e.preventDefault()
        scrollToId('the-app')
      }}
      className={`group flex items-center gap-[8px] rounded-full bg-surface ${
        mobile ? 'py-[5px] pr-[12px] pl-[5px] shadow-[0px_4px_12px_-8px_rgba(0,0,0,0.05)]' : 'py-[6px] pr-[14px] pl-[6px] shadow-[0px_4px_12px_-10px_rgba(0,0,0,0.05)]'
      }`}
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
    >
      <span className={`rounded-full bg-ink text-[12px] leading-[16px] font-medium text-white ${mobile ? 'px-[8px] py-[2px]' : 'px-[10px] py-[3px]'}`}>New</span>
      <span className="text-[12px] leading-[16px] font-medium whitespace-nowrap text-ink-2">Smart Split is here</span>
      {!mobile && (
        <img
          src={arrow2}
          alt=""
          width={14}
          height={14}
          className="transition-transform duration-500 ease-[var(--ease-fluid)] group-hover:translate-x-[3px]"
        />
      )}
    </motion.a>
  )
}

function SecondaryButton() {
  return (
    <a
      href="#how-it-works"
      onClick={(e) => {
        e.preventDefault()
        scrollToId('how-it-works')
      }}
      className="flex items-center rounded-full bg-surface px-[24.2px] py-[17.6px] text-[15.4px] leading-[22px] font-medium tracking-[-0.0308px] whitespace-nowrap text-ink transition-[background-color,box-shadow] duration-500 ease-[var(--ease-fluid)] hover:shadow-[0_10px_30px_-12px_rgba(13,26,13,0.18)]"
    >
      See how it works
    </a>
  )
}

const fadeIn = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
})

/* ---------------------------------------------------------------- */
/* Nav                                                               */
/* ---------------------------------------------------------------- */

function DesktopNav() {
  return (
    <motion.nav
      className="absolute top-[28px] left-[136px] flex h-[64px] w-[1120px] items-center justify-between overflow-clip rounded-full bg-surface py-[10px] pr-[10px] pl-[24px] shadow-[0px_8px_24px_-10px_rgba(0,0,0,0.06)]"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE }}
    >
      <a href="#" aria-label="Vanta home">
        <Logo />
      </a>
      <div className="flex items-center gap-[36px] text-[14px] leading-[20px] font-medium tracking-[-0.028px] whitespace-nowrap text-ink-2">
        {NAV.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            onClick={(e) => {
              e.preventDefault()
              scrollToId(n.id)
            }}
            className="relative transition-colors duration-300 hover:text-ink after:absolute after:-bottom-[4px] after:left-0 after:h-[1.5px] after:w-full after:origin-right after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform after:duration-500 after:ease-[var(--ease-fluid)] hover:after:origin-left hover:after:scale-x-100"
          >
            {n.label}
          </a>
        ))}
      </div>
      <ArrowButton />
    </motion.nav>
  )
}

function MobileNav() {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      className="absolute top-[44px] left-[12px] z-20 w-[382px]"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE }}
    >
      <nav className="flex h-[56px] items-center justify-between overflow-clip rounded-full bg-surface py-[8px] pr-[8px] pl-[18px] shadow-[0px_6px_18px_-8px_rgba(0,0,0,0.06)]">
        <a href="#" aria-label="Vanta home">
          <Logo size={24} />
        </a>
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex size-[40px] items-center justify-center rounded-full bg-tile"
        >
          <motion.img src={iconMore} alt="" width={20} height={20} animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.5, ease: EASE }} />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mt-[8px] overflow-hidden rounded-[24px] bg-surface p-[8px] shadow-[0px_24px_56px_-10px_rgba(0,0,0,0.12)]"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
            style={{ transformOrigin: 'top right' }}
          >
            {NAV.map((n, i) => (
              <motion.a
                key={n.id}
                href={`#${n.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  setOpen(false)
                  scrollToId(n.id)
                }}
                className="block rounded-[16px] px-[14px] py-[12px] text-[16px] leading-[22px] font-medium tracking-[-0.08px] text-ink active:bg-tile"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: EASE, delay: 0.04 * i }}
              >
                {n.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ---------------------------------------------------------------- */
/* Section                                                           */
/* ---------------------------------------------------------------- */

function useHeroScroll(ref: React.RefObject<HTMLElement | null>) {
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  return {
    sky: useTransform(p, [0, 1], [1, 1.12]),
    // Clouds swell upward to swallow more of the hand as you scroll.
    front: useTransform(p, [0, 1], [1, 1.3]),
    // Travel is capped so the hand image's cut-off bottom edge always stays
    // under the fully opaque cloud band (desktop / mobile artboards differ).
    phone: useTransform(p, [0, 1], [0, -200]),
    phoneMobile: useTransform(p, [0, 1], [0, -105]),
    phoneScale: useTransform(p, [0, 1], [1, 1.06]),
    c1: useTransform(p, [0, 1], [0, -420]),
    c2: useTransform(p, [0, 1], [0, -320]),
    c3: useTransform(p, [0, 1], [0, -520]),
  }
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const s = useHeroScroll(ref)

  return (
    <header ref={ref} className="relative px-[12px] pt-[12px] lg:px-[24px] lg:pt-[24px]">
      {/* ---------- Desktop (artboard 1392 × 1336) ---------- */}
      <ScaleStage width={1392} height={1336} className="hidden overflow-clip rounded-[40px] lg:block" style={{ isolation: "isolate" }}>
        <div className="relative size-full">
          <Clouds scale={s.sky} />

          <div className="absolute inset-x-0 top-[150px] flex flex-col items-center gap-[24px]">
            <NewPill />
            <Words
              onMount
              as="h1"
              delay={0.25}
              stagger={0.07}
              lines={['Your money,', 'working in sync.']}
              className="text-center text-[80px] font-semibold tracking-[-3.2px] whitespace-nowrap text-ink"
              lineClassName="leading-[84px]"
            />
            <motion.p className="text-center text-[19px] leading-[29px] tracking-[-0.057px] whitespace-nowrap text-ink-2" {...fadeIn(0.6)}>
              Receive international payments, hold four currencies and organise every payout
              <br />
              with Smart Split — one calm workspace for people who earn across borders.
            </motion.p>
            <motion.div className="flex items-center gap-[12px]" {...fadeIn(0.75)}>
              <ArrowButton size="lg" />
              <SecondaryButton />
            </motion.div>
          </div>

          <Mockup
            y={s.phone}
            scale={s.phoneScale}
            group={{ left: 187, top: 649, width: 1000, height: 818.31 }}
            handBox={{ left: 187, top: 754.9, width: 1000, height: 712.409 }}
            shadowBox={{ left: 552.6, top: 649, width: 287.793, height: 591.35 }}
            phoneBox={{ left: 559.88, top: 655.87, width: 273.04, height: 576.395 }}
          />

          <Clouds scale={s.front} mask={cloudMask} front />

          <Bubble delay={1.45} y={s.c1} bobDelay="0s" tilt={-4.53} style={{ left: 247.61, top: 747.64 }}>
            <ReceivedCard />
          </Bubble>
          <Bubble delay={1.62} y={s.c2} bobDelay="-2.2s" tilt={4} style={{ left: 954, top: 865 }}>
            <RateCard />
          </Bubble>
          <Bubble delay={1.79} y={s.c3} bobDelay="-4.1s" style={{ left: 232, top: 1064 }}>
            <AvatarsCard />
          </Bubble>

          <DesktopNav />
        </div>
      </ScaleStage>

      {/* ---------- Mobile (artboard 406 × 1164) ---------- */}
      <ScaleStage width={406} height={1164} maxScale={1.5} className="overflow-clip rounded-[32px] lg:hidden" style={{ isolation: "isolate" }}>
        <div className="relative size-full">
          <Clouds scale={s.sky} />

          <div className="absolute top-[132px] left-[20px] flex w-[366px] flex-col items-center gap-[18px]">
            <NewPill mobile />
            <Words
              onMount
              as="h1"
              delay={0.25}
              stagger={0.07}
              lines={['Your money,', 'working in sync.']}
              className="text-center text-[44px] font-semibold tracking-[-1.32px] whitespace-nowrap text-ink"
              lineClassName="leading-[48px]"
            />
            <motion.p className="w-full text-center text-[16px] leading-[24px] tracking-[-0.048px] text-ink-2" {...fadeIn(0.6)}>
              Receive international payments, hold four currencies and organise every payout — in one calm workspace.
            </motion.p>
            <motion.div className="flex w-full flex-col items-center justify-center gap-[18px]" {...fadeIn(0.75)}>
              <ArrowButton size="lg" />
              <SecondaryButton />
            </motion.div>
          </div>

          <Mockup
            y={s.phoneMobile}
            scale={s.phoneScale}
            group={{ left: -184, top: 582, width: 760, height: 621.92 }}
            handBox={{ left: -184, top: 662.49, width: 760, height: 541.431 }}
            shadowBox={{ left: 93.86, top: 582, width: 218.723, height: 449.426 }}
            phoneBox={{ left: 99.39, top: 587.22, width: 207.51, height: 438.06 }}
          />

          <Clouds scale={s.front} mask={cloudMaskMobile} front />
          <MobileNav />
        </div>
      </ScaleStage>
    </header>
  )
}
