import { motion, useScroll, useTransform, type Variants } from 'motion/react'
import { useRef } from 'react'
import { ScaleStage } from '../components/ScaleStage'
import { SkyFill } from '../components/Sky'
import { Hover } from '../components/Hover'
import { Words } from '../components/Reveal'
import { EASE } from '../lib/motion'

import handWallets from '../assets/cta/hand-wallets.webp'
import iconTick from '../assets/cta/icon-tick.svg'
import appStore from '../assets/cta/app-store.svg'
import googlePlay from '../assets/cta/google-play.svg'
import iconSwap from '../assets/cta/icon-swap.svg'
import iconPercent from '../assets/cta/icon-percent.svg'
import iconReceive from '../assets/cta/icon-receive.svg'
import mIconTick from '../assets/mobile/icon-tick.svg'
import mAppStore from '../assets/mobile/app-store.svg'
import mGooglePlay from '../assets/mobile/google-play.svg'
import mIconSwap from '../assets/mobile/icon-swap.svg'
import mIconPercent from '../assets/mobile/icon-percent.svg'
import mIconReceive from '../assets/mobile/icon-receive.svg'

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (d: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE, delay: d } }),
}

/** Phone slides in as if someone gave it a gentle wiggle, then settles. */
const wiggle: Variants = {
  hidden: { opacity: 0, x: 240, y: 90, rotate: 9 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: [9, -4.5, 2.6, -1.4, 0.6, 0],
    transition: {
      x: { duration: 1.6, ease: EASE },
      y: { duration: 1.6, ease: EASE },
      opacity: { duration: 0.6, ease: EASE },
      rotate: { duration: 2, ease: 'easeInOut', times: [0, 0.32, 0.52, 0.7, 0.86, 1] },
      delay: 0.15,
    },
  },
}

/** Notifications fade in one after another, top to bottom. */
const notif: Variants = {
  // no `filter` here: it would clash with the cards' backdrop blur / drop shadow
  hidden: { opacity: 0, y: -16, scale: 0.96 },
  show: (d: number) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: EASE, delay: d } }),
}

type N = { icon: string; title: string; time: string; body: string }

function Notification({ n, k, className, style, d }: { n: N; k: number; className?: string; style: React.CSSProperties; d: number }) {
  // k = Figma scale factor of this card (1, 0.96, 0.92) — values are multiplied from the base card.
  const px = (v: number) => v * k
  return (
    <motion.div variants={notif} custom={d} className={`absolute hover:z-10 ${className ?? ''}`} style={style}>
    <Hover
      lift={6}
      scale={1.03}
      className="flex w-full cursor-default items-center overflow-clip bg-white/97"
      style={{
        gap: px(14),
        padding: `${px(16)}px ${px(20)}px ${px(16)}px ${px(16)}px`,
        borderRadius: px(24),
        backdropFilter: `blur(${px(12)}px)`,
        WebkitBackdropFilter: `blur(${px(12)}px)`,
        boxShadow: `0px ${px(16)}px ${px(40)}px ${-px(8)}px rgba(13,26,13,0.12)`,
      }}
    >
      <div className="flex shrink-0 items-center justify-center bg-brand-subtle" style={{ width: px(44), height: px(44), borderRadius: px(14) }}>
        <img src={n.icon} alt="" width={px(22)} height={px(22)} />
      </div>
      <div className="flex min-w-px flex-1 flex-col items-start" style={{ gap: px(2) }}>
        <div className="flex w-full items-center justify-between whitespace-nowrap">
          <p className="font-medium text-ink" style={{ fontSize: px(14), lineHeight: `${px(20)}px`, letterSpacing: -0.028 * k }}>
            {n.title}
          </p>
          <p className="text-ink-3" style={{ fontSize: px(12), lineHeight: `${px(16)}px` }}>
            {n.time}
          </p>
        </div>
        <p className="w-full text-ink-2" style={{ fontSize: px(12), lineHeight: `${px(16)}px` }}>
          {n.body}
        </p>
      </div>
    </Hover>
    </motion.div>
  )
}

function MobileNotification({ n, style, d }: { n: N; style: React.CSSProperties; d: number }) {
  return (
    <motion.div variants={notif} custom={d} className="absolute" style={style}>
    <Hover
      lift={4}
      scale={1.02}
      className="flex w-full items-center gap-[12px] rounded-[20px] bg-white/97 py-[12px] pr-[14px] pl-[12px] backdrop-blur-[10px]"
      style={{ boxShadow: '0px 12px 15px rgba(13,26,13,0.1)' }}
    >
      <div className="flex size-[38px] shrink-0 items-center justify-center rounded-[12px] bg-brand-subtle">
        <img src={n.icon} alt="" width={18} height={18} />
      </div>
      <div className="flex min-w-px flex-1 flex-col items-start gap-[2px]">
        <div className="flex w-full items-center justify-between whitespace-nowrap">
          <p className="text-[14px] leading-[20px] font-medium tracking-[-0.028px] text-ink">{n.title}</p>
          <p className="text-[12px] leading-[16px] text-ink-3">{n.time}</p>
        </div>
        <p className="w-full text-[12px] leading-[16px] text-ink-2">{n.body}</p>
      </div>
    </Hover>
    </motion.div>
  )
}

function StoreBadges({ mobile }: { mobile?: boolean }) {
  const w = mobile ? 160 : 194
  const h = mobile ? 46 : 56
  return (
    <motion.div variants={rise} custom={0.55} className={`flex items-start overflow-clip ${mobile ? 'gap-[10px]' : 'gap-[12px] pt-[8px]'}`}>
      <a href="#get-the-app" aria-label="Download on the App Store" className="block shrink-0 overflow-clip transition-transform duration-500 ease-[var(--ease-fluid)] hover:-translate-y-[2px]" style={{ width: w, height: h }}>
        <img src={mobile ? mAppStore : appStore} alt="" className="block size-full" />
      </a>
      <a href="#get-the-app" aria-label="Get it on Google Play" className="block shrink-0 overflow-clip transition-transform duration-500 ease-[var(--ease-fluid)] hover:-translate-y-[2px]" style={{ width: w, height: h }}>
        {/* the Figma badge instance is flipped (rotate 180° + mirror X) */}
        <img src={mobile ? mGooglePlay : googlePlay} alt="" className="block size-full -scale-x-100 rotate-180" />
      </a>
    </motion.div>
  )
}

const NOTES = (m: boolean): [N, N, N] => [
  { icon: m ? mIconReceive : iconReceive, title: 'Payment received', time: 'now', body: 'Acme Inc. paid you $3,200.00 to your USD wallet.' },
  { icon: m ? mIconPercent : iconPercent, title: 'Smart Split', time: 'now', body: '$3,200.00 allocated across 4 categories.' },
  { icon: m ? mIconSwap : iconSwap, title: 'Exchange complete', time: '2h ago', body: '₦745,772.40 added to your NGN wallet.' },
]

export function FinalCta() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const handY = useTransform(p, [0, 1], [50, -50])
  const reveal = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.35 } } as const
  const [pay, split, ex] = NOTES(false)
  const [mPay, mSplit, mEx] = NOTES(true)

  return (
    <section ref={ref} id="get-the-app" aria-label="Get the app" className="scroll-mt-[24px] px-[12px] lg:px-[24px]">
      {/* Desktop */}
      <ScaleStage width={1392} height={680} className="hidden overflow-clip rounded-[40px] lg:block" style={{ isolation: 'isolate' }}>
        <motion.div {...reveal} className="relative size-full">
          <div aria-hidden className="absolute inset-y-0 right-[calc(var(--bleed)*-1)] left-[calc(var(--bleed)*-1)]">
            <SkyFill drift="b" />
          </div>

          <div className="absolute top-[160px] left-[96px] flex w-[580px] flex-col items-start gap-[24px]">
            <motion.div variants={rise} custom={0} className="flex items-center gap-[8px] rounded-full bg-surface py-[6px] pr-[14px] pl-[6px]">
              <div className="flex size-[22px] items-center justify-center rounded-full bg-brand">
                <img src={iconTick} alt="" width={12} height={12} />
              </div>
              <p className="text-[12px] leading-[16px] font-medium whitespace-nowrap text-ink">Open an account in minutes</p>
            </motion.div>
            <Words as="h2" delay={0.08} lines={['Take full control of', 'your global income.']} className="text-[60px] font-semibold tracking-[-1.8px] text-ink" lineClassName="leading-[66px] whitespace-nowrap" />
            <motion.p variants={rise} custom={0.4} className="w-full text-[18px] leading-[28px] tracking-[-0.054px] text-ink-2">
              Get paid in four currencies, split every payment automatically and always know what things cost.
            </motion.p>
            <StoreBadges />
          </div>

          <motion.div className="absolute top-[-120px] left-[424px] h-[984px] w-[1312px]" style={{ y: handY }}>
            <motion.img
              src={handWallets}
              alt="A hand holding a phone showing the Vanta Wallets screen"
              variants={wiggle}
              className="pointer-events-none block size-full max-w-none object-cover"
              style={{ transformOrigin: '42% 100%' }}
            />
          </motion.div>

          <Notification n={ex} k={0.92} d={1.75} style={{ left: 858, top: 464, width: 404.8 }} />
          <Notification n={split} k={0.96} d={1.5} style={{ left: 849, top: 384, width: 422.4 }} />
          <Notification n={pay} k={1} d={1.25} style={{ left: 840, top: 300, width: 440 }} />
        </motion.div>
      </ScaleStage>

      {/* Mobile */}
      <ScaleStage width={406} height={744} maxScale={1.4} className="overflow-clip rounded-[32px] lg:hidden" style={{ isolation: 'isolate' }}>
        <motion.div {...reveal} className="relative flex size-full flex-col items-start gap-[22px] px-[20px] pt-[40px]">
          <div aria-hidden className="absolute inset-y-0 right-[calc(var(--bleed)*-1)] left-[calc(var(--bleed)*-1)]">
            <SkyFill drift="b" />
          </div>
          <motion.div variants={rise} custom={0} className="relative flex items-center gap-[8px] rounded-full bg-surface py-[5px] pr-[12px] pl-[5px]">
            <div className="flex size-[20px] items-center justify-center rounded-full bg-brand">
              <img src={mIconTick} alt="" width={11} height={11} />
            </div>
            <p className="text-[12px] leading-[16px] font-medium whitespace-nowrap text-ink">Open an account in minutes</p>
          </motion.div>
          <motion.h2 variants={rise} custom={0.1} className="relative w-full text-[34px] leading-[40px] font-semibold tracking-[-1.02px] text-ink">
            Take full control of your global income.
          </motion.h2>
          <motion.p variants={rise} custom={0.25} className="relative w-full text-[14px] leading-[20px] tracking-[-0.028px] text-ink-2">
            Get paid in four currencies, split every payment automatically and always know what things cost.
          </motion.p>
          <div className="relative">
            <StoreBadges mobile />
          </div>
          <div className="relative h-[420px] w-full shrink-0 overflow-clip">
            <motion.img
              src={handWallets}
              alt="A hand holding a phone showing the Vanta Wallets screen"
              variants={wiggle}
              className="pointer-events-none absolute top-[-90px] left-[-189px] h-[558px] w-[744px] max-w-none object-cover"
              style={{ transformOrigin: '50% 100%' }}
            />
            <MobileNotification n={mEx} d={1.7} style={{ left: 16, top: 320, width: 334 }} />
            <MobileNotification n={mSplit} d={1.45} style={{ left: 8, top: 250, width: 350 }} />
            <MobileNotification n={mPay} d={1.2} style={{ left: 0, top: 176, width: 366 }} />
          </div>
        </motion.div>
      </ScaleStage>
    </section>
  )
}
