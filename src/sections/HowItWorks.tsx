import { motion, useScroll, useTransform, type Variants } from 'motion/react'
import { useRef } from 'react'
import { Hover } from '../components/Hover'
import { Words } from '../components/Reveal'
import { ScaleStage } from '../components/ScaleStage'
import { EASE, SPRING, SPRING_POP } from '../lib/motion'

import iphoneSend from '../assets/how/iphone-send.webp'
import glow from '../assets/how/glow.svg'
import iconReceive from '../assets/how/icon-receive.svg'
import iconPercent from '../assets/how/icon-percent-inverse.svg'
import iconWallet from '../assets/how/icon-wallet.svg'
import iconChart from '../assets/how/icon-chart.svg'

const STEPS = [
  { n: '01', title: 'Receive', body: 'Local account details in USD, GBP, EUR and NGN.', short: 'Local details in four currencies.', icon: iconReceive, brand: false },
  { n: '02', title: 'Organise', body: 'Smart Split allocates each confirmed payment.', short: 'Smart Split allocates each payment.', icon: iconPercent, brand: true },
  { n: '03', title: 'Manage', body: 'Send, exchange and spend — fees shown first.', short: 'Send and exchange, fees first.', icon: iconWallet, brand: false },
  { n: '04', title: 'Understand', body: 'Insights across every currency, in one view.', short: 'Insights across every currency.', icon: iconChart, brand: false },
]

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (d: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE, delay: d } }),
}
const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.35 } } as const

function GradientCard({ mobile }: { mobile?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const phoneY = useTransform(p, [0, 1], mobile ? [30, -30] : [60, -60])
  const r = mobile ? 28 : 40

  return (
    <motion.div
      ref={ref}
      className={`relative shrink-0 overflow-clip bg-gradient-to-b from-[#c7e3ff] to-[#e5f7e5] ${mobile ? 'h-[380px] w-[390px]' : 'h-[600px] w-[520px]'}`}
      style={{ borderRadius: r }}
      variants={{
        hidden: { clipPath: `inset(8% 8% 8% 8% round ${r}px)`, opacity: 0 },
        show: { clipPath: `inset(0% 0% 0% 0% round ${r}px)`, opacity: 1, transition: { duration: 1.3, ease: EASE } },
      }}
    >
      {!mobile && (
        <div className="absolute top-[230px] left-[-150px] size-[480px]" aria-hidden>
          <img src={glow} alt="" width={480} height={480} className="animate-breathe block" data-ambient />
        </div>
      )}
      <motion.div className="absolute" style={{ y: phoneY, filter: mobile ? 'drop-shadow(0px 16px 22px rgba(0,0,0,0.12))' : 'drop-shadow(0px 26px 32px rgba(0,0,0,0.1))', ...(mobile ? { left: 98, top: 38, width: 195, height: 403 } : { left: 117, top: 67, width: 287, height: 593 }) }}>
        <motion.img
          src={iphoneSend}
          alt="Vanta Send money screen with recent and saved recipients"
          className="block size-full max-w-none object-cover"
          variants={{ hidden: { y: 160, opacity: 0 }, show: { y: 0, opacity: 1, transition: { ...SPRING, delay: 0.25, opacity: { duration: 0.6, delay: 0.25 } } } }}
        />
      </motion.div>
    </motion.div>
  )
}

function StepCard({ s, i }: { s: (typeof STEPS)[number]; i: number }) {
  const d = 0.35 + i * 0.12
  return (
    <motion.div variants={rise} custom={d} className="w-[300px] shrink-0">
      <Hover
        lift={6}
        scale={1.02}
        className="group flex w-full cursor-default flex-col items-start gap-[14px] overflow-clip rounded-[24px] bg-surface p-[24px] transition-shadow duration-500 ease-[var(--ease-fluid)] hover:shadow-[0px_22px_44px_-18px_rgba(13,26,13,0.18)]"
      >
      <div className="flex w-full items-center justify-between">
        <motion.div
          variants={{ hidden: { scale: 0.4, rotate: -20, opacity: 0 }, show: { scale: 1, rotate: 0, opacity: 1, transition: { ...SPRING_POP, delay: d + 0.15 } } }}
          className={`flex size-[44px] items-center justify-center rounded-[14px] ${s.brand ? 'bg-brand' : 'bg-tile'}`}
        >
          <img src={s.icon} alt="" width={22} height={22} className="transition-transform duration-500 ease-[var(--ease-fluid)] group-hover:scale-110 group-hover:-rotate-6" />
        </motion.div>
        <p className="text-[14px] leading-[20px] font-medium tracking-[-0.028px] text-ink-3">{s.n}</p>
      </div>
      <p className="text-[17px] leading-[22px] font-semibold tracking-[-0.085px] whitespace-nowrap text-ink">{s.title}</p>
      <p className="w-full text-[14px] leading-[20px] tracking-[-0.028px] text-ink-2">{s.body}</p>
      </Hover>
    </motion.div>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-label="How it works" className="scroll-mt-[24px] px-[12px] lg:px-[24px]">
      {/* Desktop */}
      <ScaleStage width={1200} height={734} className="mx-auto hidden max-w-[1200px] lg:block">
        <motion.div {...inView} className="flex size-full items-center justify-center gap-[64px] pb-[120px]">
          <GradientCard />
          <div className="flex w-[616px] shrink-0 flex-col items-start gap-[32px]">
            <div className="flex w-full flex-col items-start gap-[14px]">
              <motion.p variants={rise} custom={0} className="eyebrow">
                HOW IT WORKS
              </motion.p>
              <Words
                as="h2"
                delay={0.05}
                lines={['Built for simplicity.', 'Designed for momentum.']}
                className="text-[44px] font-semibold tracking-[-1.1px] whitespace-nowrap text-ink"
                lineClassName="leading-[52px]"
              />
              <motion.p variants={rise} custom={0.25} className="w-full text-[18px] leading-[28px] tracking-[-0.054px] text-ink-2">
                Four steps from a client payment to money you understand — every fee, rate and status visible along the way.
              </motion.p>
            </div>
            <div className="flex w-full flex-wrap content-start items-start gap-[16px]">
              {STEPS.map((s, i) => (
                <StepCard key={s.n} s={s} i={i} />
              ))}
            </div>
          </div>
        </motion.div>
      </ScaleStage>

      {/* Mobile */}
      <motion.div {...inView} className="mx-auto flex max-w-[560px] flex-col items-start gap-[16px] px-[8px] py-[24px] lg:hidden">
        <motion.p variants={rise} custom={0} className="eyebrow">
          HOW IT WORKS
        </motion.p>
        <motion.h2 variants={rise} custom={0.08} className="w-full text-[28px] leading-[34px] font-semibold tracking-[-0.56px] text-ink">
          Built for simplicity.
        </motion.h2>
        <ScaleStage width={390} height={380} maxScale={1.4} className="w-full">
          <GradientCard mobile />
        </ScaleStage>
        {STEPS.map((s, i) => (
          <motion.div
            key={s.n}
            variants={rise}
            custom={0.3 + i * 0.1}
            className="flex w-full items-center gap-[14px] overflow-clip rounded-[20px] bg-surface p-[16px]"
          >
            <motion.div
              variants={{ hidden: { scale: 0.4, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { ...SPRING_POP, delay: 0.45 + i * 0.1 } } }}
              className={`flex size-[32px] shrink-0 items-center justify-center rounded-full ${s.brand ? 'bg-brand' : 'bg-tile'}`}
            >
              <p className={`text-[14px] leading-[20px] font-medium tracking-[-0.028px] ${s.brand ? 'text-white' : 'text-ink'}`}>{i + 1}</p>
            </motion.div>
            <div className="flex min-w-px flex-1 flex-col items-start gap-[2px]">
              <p className="text-[16px] leading-[22px] font-medium tracking-[-0.08px] whitespace-nowrap text-ink">{s.title}</p>
              <p className="w-full text-[12px] leading-[16px] text-ink-2">{s.short}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
