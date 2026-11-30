import { motion, useScroll, useTransform, type MotionValue, type Variants } from 'motion/react'
import { Fragment, useRef, type ReactNode } from 'react'
import { Hover } from '../components/Hover'
import { ScaleStage } from '../components/ScaleStage'
import { EASE, SPRING_POP } from '../lib/motion'

import avatar from '../assets/statement/avatar.png'
import avatarMobile from '../assets/mobile/statement-avatar.png'
import fUsd from '../assets/statement/flag-usd.svg'
import fGbp from '../assets/statement/flag-gbp.svg'
import fEur from '../assets/statement/flag-eur.svg'
import fNgn from '../assets/statement/flag-ngn.svg'
import mUsd from '../assets/shared/flag-usd.svg'
import mGbp from '../assets/shared/flag-gbp.svg'
import mEur from '../assets/shared/flag-eur.svg'
import mNgn from '../assets/shared/flag-ngn.svg'
import iconWallet from '../assets/statement/icon-wallet.svg'
import iconLock from '../assets/statement/icon-lock.svg'
import iconPercent from '../assets/statement/icon-percent.svg'

/* --------------------------- motion helpers --------------------------- */

const word: Variants = {
  hidden: { opacity: 0, y: '0.45em' },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 1.05, ease: EASE, delay: d } }),
}

function Line({ text, delay, className }: { text: string; delay: number; className: string }) {
  const words = text.split(' ')
  return (
    <p className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <motion.span className="inline-block" variants={word} custom={delay + i * 0.06}>
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </p>
  )
}

/** Chip that pops like a bubble and settles at its design rotation. */
function Pop({ delay, rotate, from = -10, children, y }: { delay: number; rotate: number; from?: number; children: ReactNode; y?: MotionValue<number> }) {
  return (
    <motion.div style={{ y }} className="flex shrink-0 items-center justify-center">
      <motion.div
        variants={{
          hidden: { opacity: 0, scale: 0.3, rotate: from },
          show: { opacity: 1, scale: 1, rotate, transition: { ...SPRING_POP, delay, opacity: { duration: 0.3, delay } } },
        }}
      >
        <Hover className="group cursor-default" lift={6} scale={1.06} rotate={-rotate}>
          {children}
        </Hover>
      </motion.div>
    </motion.div>
  )
}

const grow: Variants = {
  hidden: { scaleX: 0 },
  show: (d: number) => ({ scaleX: 1, transition: { duration: 0.9, ease: EASE, delay: d } }),
}
const slideFlag: Variants = {
  hidden: { opacity: 0, x: -26, scale: 0.6 },
  show: (d: number) => ({ opacity: 1, x: 0, scale: 1, transition: { ...SPRING_POP, delay: d, opacity: { duration: 0.25, delay: d } } }),
}
const pill: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay: d } }),
}

/** "in sync." — brand-green words with a one-time liquid sheen. */
function InSync({ className, delay }: { className: string; delay: number }) {
  return (
    <motion.p
      className={`${className} bg-clip-text text-transparent`}
      style={{
        backgroundImage: 'linear-gradient(100deg, #1e8a2b 0%, #1e8a2b 42%, #7be087 50%, #1e8a2b 58%, #1e8a2b 100%)',
        backgroundSize: '260% 100%',
      }}
      variants={{
        hidden: { opacity: 0, y: '0.45em', backgroundPosition: '100% 0%' },
        show: {
          opacity: 1,
          y: 0,
          backgroundPosition: '0% 0%',
          transition: { duration: 1.05, ease: EASE, delay, backgroundPosition: { duration: 2.2, ease: EASE, delay: delay + 0.5 } },
        },
      }}
    >
      in sync.
    </motion.p>
  )
}

/* ------------------------------ pieces ------------------------------ */

const chipShadow = { boxShadow: '0px 14px 18px rgba(13,26,13,0.1)' }

function PaymentChip({ mobile }: { mobile?: boolean }) {
  return (
    <div
      className={`flex items-center rounded-full bg-surface ${mobile ? 'gap-[10px] py-[6px] pr-[18px] pl-[6px]' : 'gap-[12px] py-[8px] pr-[22px] pl-[8px]'}`}
      style={mobile ? { boxShadow: '0px 12px 15px rgba(13,26,13,0.1)' } : chipShadow}
    >
      <img src={mobile ? avatarMobile : avatar} alt="" width={mobile ? 40 : 48} height={mobile ? 40 : 48} className="block shrink-0" />
      <div className="flex flex-col items-start whitespace-nowrap">
        <p className="text-[12px] leading-[16px] text-ink-2">Acme Inc. paid you</p>
        <p className={mobile ? 'text-[16px] leading-[22px] font-medium tracking-[-0.08px] text-brand-ink' : 'text-[17px] leading-[22px] font-semibold tracking-[-0.085px] text-brand-ink'}>
          +$3,200.00
        </p>
      </div>
    </div>
  )
}

function SplitChip({ mobile, delay }: { mobile?: boolean; delay: number }) {
  const bars = mobile ? [44, 28, 22, 16] : [56, 36, 28, 22]
  return (
    <div
      className={`flex items-center rounded-full bg-surface ${mobile ? 'gap-[12px] py-[14px] pr-[18px] pl-[16px]' : 'gap-[14px] py-[18px] pr-[24px] pl-[20px]'}`}
      style={mobile ? { boxShadow: '0px 12px 15px rgba(13,26,13,0.1)' } : chipShadow}
    >
      <div className="flex items-center gap-[4px] transition-[gap] duration-500 ease-[var(--ease-fluid)] group-hover:gap-[8px]">
        {bars.map((w, i) => (
          <motion.div
            key={i}
            variants={grow}
            custom={delay + 0.25 + i * 0.09}
            className={mobile ? 'h-[8px] origin-left rounded-[4px]' : 'h-[10px] origin-left rounded-[5px]'}
            style={{ width: w, background: `var(--color-cat-${i + 1})` }}
          />
        ))}
      </div>
      <p className={`whitespace-nowrap text-ink ${mobile ? 'text-[14px] leading-[20px] font-medium tracking-[-0.028px]' : 'text-[16px] leading-[22px] font-medium tracking-[-0.08px]'}`}>Split 4 ways</p>
    </div>
  )
}

function CurrencyChip({ mobile, delay }: { mobile?: boolean; delay: number }) {
  const flags = mobile ? [mUsd, mGbp, mEur, mNgn] : [fUsd, fGbp, fEur, fNgn]
  const box = mobile ? 38 : 52
  const inner = mobile ? 34 : 46
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1, transition: { ...SPRING_POP, delay } } }}
      className={`isolate flex shrink-0 items-center rounded-full bg-surface ${mobile ? 'py-[5px] pr-[6px] pl-[5px]' : 'py-[8px] pr-[10px] pl-[8px]'}`}
      style={mobile ? { boxShadow: '0px 12px 15px rgba(13,26,13,0.1)' } : chipShadow}
    >
      {flags.map((f, i) => (
        <motion.div
          key={i}
          variants={slideFlag}
          custom={delay + 0.12 + i * 0.1}
          className="relative shrink-0"
          style={{ width: box, height: box, marginRight: i < 3 ? (mobile ? -10 : -14) : 0, zIndex: 4 - i }}
        >
          <div
            className="absolute inset-0 overflow-clip rounded-full bg-surface transition-transform duration-500 ease-[var(--ease-fluid)] group-hover:-translate-y-[6px]"
            style={{ transitionDelay: `${i * 55}ms` }}
          >
            <img src={f} alt="" width={inner} height={inner} className="absolute block" style={{ left: (box - inner) / 2, top: (box - inner) / 2 }} />
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}

function Pills({ mobile, delay }: { mobile?: boolean; delay: number }) {
  const items = [
    { icon: iconWallet, text: 'Four currencies, one account' },
    { icon: iconLock, text: 'Rates and fees shown before you confirm' },
    { icon: iconPercent, text: 'Smart Split on every payment' },
  ]
  return (
    <div className={mobile ? 'flex flex-col items-center gap-[8px] pt-[18px]' : 'flex items-center gap-[12px] pt-[24px]'}>
      {items.map((it, i) => (
        <motion.div
          key={i}
          variants={pill}
          custom={delay + i * 0.1}
          className={`flex items-center rounded-full bg-surface ${mobile ? 'gap-[10px] py-[6px] pr-[16px] pl-[6px]' : 'gap-[10px] py-[8px] pr-[18px] pl-[8px]'}`}
        >
          <div className={`flex items-center justify-center rounded-full bg-brand-subtle ${mobile ? 'size-[28px]' : 'size-[32px]'}`}>
            <img src={it.icon} alt="" width={mobile ? 14 : 16} height={mobile ? 14 : 16} />
          </div>
          <p className={`whitespace-nowrap text-ink ${mobile ? 'text-[12px] leading-[16px] font-medium' : 'text-[14px] leading-[20px] font-medium tracking-[-0.028px]'}`}>{it.text}</p>
        </motion.div>
      ))}
    </div>
  )
}

/* ------------------------------ section ------------------------------ */

const H_DESK = 'text-[64px] leading-[72px] font-semibold tracking-[-1.92px] whitespace-nowrap text-ink shrink-0'
const H_MOB = 'text-[34px] leading-[40px] font-semibold tracking-[-1.02px] whitespace-nowrap text-ink shrink-0'

export function Statement() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yA = useTransform(p, [0, 1], [28, -28])
  const yB = useTransform(p, [0, 1], [-22, 22])

  const reveal = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.45 } } as const
  const overline = (
    <motion.p className="eyebrow" variants={pill} custom={0}>
      ONE ACCOUNT, EVERY CURRENCY
    </motion.p>
  )

  return (
    <section ref={ref} aria-label="One account, every currency" className="px-[12px] lg:px-[24px]">
      {/* Desktop */}
      <ScaleStage width={1392} height={650} className="mx-auto hidden max-w-[1392px] lg:block">
        <motion.div {...reveal} className="flex size-full flex-col items-center gap-[28px] pt-[140px] pb-[130px]">
          {overline}
          <div className="flex flex-col items-center gap-[10px]">
            <div className="flex items-center gap-[18px]">
              <Line text="From client payment" delay={0.1} className={H_DESK} />
              <div className="flex h-[74.013px] w-[196.085px] items-center justify-center">
                <Pop delay={0.45} rotate={3} from={-14} y={yA}>
                  <PaymentChip />
                </Pop>
              </div>
            </div>
            <div className="flex items-center gap-[18px]">
              <div className="flex h-[68.539px] w-[304.84px] items-center justify-center">
                <Pop delay={0.7} rotate={-2} from={10} y={yB}>
                  <SplitChip delay={0.7} />
                </Pop>
              </div>
              <Line text="to planned spending —" delay={0.35} className={H_DESK} />
            </div>
            <div className="flex items-center gap-[18px]">
              <Line text="every currency" delay={0.6} className={H_DESK} />
              <Hover className="group cursor-default" lift={4} scale={1.05}>
                <CurrencyChip delay={0.95} />
              </Hover>
              <InSync className={H_DESK} delay={0.85} />
            </div>
          </div>
          <Pills delay={1.25} />
        </motion.div>
      </ScaleStage>

      {/* Mobile */}
      <ScaleStage width={406} height={680} maxScale={1.35} className="mx-auto max-w-[560px] lg:hidden">
        <motion.div {...reveal} className="flex size-full flex-col items-center gap-[14px] pt-[64px] pb-[56px]">
          {overline}
          <Line text="From client payment" delay={0.1} className={H_MOB} />
          <div className="flex py-[2px]">
            <div className="flex h-[61.192px] w-[179.479px] items-center justify-center">
              <Pop delay={0.4} rotate={3} from={-14}>
                <PaymentChip mobile />
              </Pop>
            </div>
          </div>
          <Line text="to planned spending —" delay={0.3} className={H_MOB} />
          <div className="flex py-[2px]">
            <div className="flex h-[56.626px] w-[249.524px] items-center justify-center">
              <Pop delay={0.6} rotate={-2} from={10}>
                <SplitChip mobile delay={0.6} />
              </Pop>
            </div>
          </div>
          <Line text="every currency" delay={0.5} className={H_MOB} />
          <div className="flex items-center gap-[12px]">
            <Hover className="group cursor-default" lift={4} scale={1.05}>
              <CurrencyChip mobile delay={0.8} />
            </Hover>
            <InSync className={H_MOB} delay={0.75} />
          </div>
          <Pills mobile delay={1.05} />
        </motion.div>
      </ScaleStage>
    </section>
  )
}
