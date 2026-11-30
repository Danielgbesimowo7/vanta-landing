import { motion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'
import { CountUp } from '../components/CountUp'
import { Hover } from '../components/Hover'
import { ScaleStage } from '../components/ScaleStage'
import { EASE, SPRING, SPRING_POP } from '../lib/motion'

import iconMoneyAdd from '../assets/features/icon-money-add.svg'
import iconStrongbox from '../assets/features/icon-strongbox.svg'
import iconCart from '../assets/features/icon-cart.svg'
import iconBank from '../assets/features/icon-bank.svg'
import mIconMoneyAdd from '../assets/mobile/icon-money-add.svg'
import mIconStrongbox from '../assets/mobile/icon-strongbox.svg'
import mIconCart from '../assets/mobile/icon-cart.svg'
import networkLines from '../assets/features/network-lines.svg'
import mNetworkLines from '../assets/mobile/network-lines.svg'
import netCenter from '../assets/features/net-center.png'
import net1 from '../assets/features/net-1.png'
import net2 from '../assets/features/net-2.png'
import net3 from '../assets/features/net-3.png'
import net4 from '../assets/features/net-4.png'
import net5 from '../assets/features/net-5.png'
import mNetCenter from '../assets/mobile/net-center.png'
import mNet1 from '../assets/mobile/net-1.png'
import mNet2 from '../assets/mobile/net-2.png'
import mNet3 from '../assets/mobile/net-3.png'
import mNet4 from '../assets/mobile/net-4.png'
import orbitInner from '../assets/features/orbit-inner.png'
import orbitOuter from '../assets/features/orbit-outer.png'
import glyphInverse from '../assets/features/glyph-inverse.svg'
import oUsd from '../assets/features/orbit-flag-usd.svg'
import oGbp from '../assets/features/orbit-flag-gbp.svg'
import oEur from '../assets/features/orbit-flag-eur.svg'
import oNgn from '../assets/features/orbit-flag-ngn.svg'
import iphonePin from '../assets/features/iphone-pin.webp'
import check from '../assets/features/check.svg'
import lockInverse from '../assets/features/icon-lock-inverse.svg'

const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.4 } } as const

const rise: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: (d: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE, delay: d } }),
}
const pop: Variants = {
  hidden: { opacity: 0, scale: 0.3 },
  show: (d: number = 0) => ({ opacity: 1, scale: 1, transition: { ...SPRING_POP, delay: d, opacity: { duration: 0.25, delay: d } } }),
}
const fill: Variants = {
  hidden: { scaleX: 0 },
  show: (d: number = 0) => ({ scaleX: 1, transition: { duration: 1.3, ease: EASE, delay: d } }),
}

/* ================================================================== */
/* Shared copy                                                         */
/* ================================================================== */

function CardCopy({ title, body, width, mobile }: { title: string; body: string; width?: number; mobile?: boolean }) {
  return (
    <motion.div variants={rise} custom={0} className={`flex flex-col items-start ${mobile ? 'gap-[16px]' : 'gap-[10px]'}`}>
      <h3 className={mobile ? 'text-[20px] leading-[26px] font-semibold tracking-[-0.2px] text-ink' : 'text-[24px] leading-[30px] font-semibold tracking-[-0.36px] whitespace-nowrap text-ink'}>{title}</h3>
      <p className={mobile ? 'text-[14px] leading-[20px] tracking-[-0.028px] text-ink-2' : 'text-[16px] leading-[24px] tracking-[-0.048px] text-ink-2'} style={width ? { width } : undefined}>
        {body}
      </p>
    </motion.div>
  )
}

/* ================================================================== */
/* Smart Split                                                         */
/* ================================================================== */

type Plan = { name: string; pct: number; meta: string; color: number; icon: string; bar: number }

const PLANS: (Plan & { left: number; top: number; w: number; h: number; rotate: number; from: [number, number] })[] = [
  { name: 'Essentials', pct: 29, meta: '$1,280.00 · $377.50 left', color: 1, icon: iconMoneyAdd, bar: 58, left: 556.79, top: 70, w: 299.03, h: 102.274, rotate: 2, from: [120, 110] },
  { name: 'Savings', pct: 100, meta: '$800.00 · Untouched', color: 2, icon: iconStrongbox, bar: 200, left: 820, top: 139.67, w: 299.03, h: 102.274, rotate: -2, from: [-150, 46] },
  { name: 'Spending', pct: 65, meta: '$640.00 · $412.80 left', color: 3, icon: iconCart, bar: 130, left: 520, top: 234.83, w: 297.561, h: 97.152, rotate: -1, from: [150, -48] },
  { name: 'Taxes', pct: 100, meta: '$480.00 · Set aside', color: 5, icon: iconBank, bar: 200, left: 796.79, top: 300, w: 299.03, h: 102.274, rotate: 2, from: [-124, -112] },
]

function PlanCard({ p, delay }: { p: Plan; delay: number }) {
  return (
    <div className="flex items-center gap-[14px] overflow-clip rounded-[22px] border border-black/5 bg-surface py-[16px] pr-[20px] pl-[16px] shadow-[0px_16px_40px_-8px_rgba(0,0,0,0.08)] transition-shadow duration-500 ease-[var(--ease-fluid)] group-hover:shadow-[0px_26px_50px_-12px_rgba(13,26,13,0.16)]">
      <div className="flex size-[44px] shrink-0 items-center justify-center rounded-[14px]" style={{ background: `var(--color-cat-${p.color})` }}>
        <img src={p.icon} alt="" width={22} height={22} />
      </div>
      <div className="flex flex-col items-start gap-[8px]">
        <div className="flex h-[20px] w-[200px] items-start justify-between font-medium whitespace-nowrap">
          <p className="text-[16px] leading-[22px] tracking-[-0.08px] text-ink">{p.name}</p>
          <CountUp to={p.pct} suffix="%" delay={delay + 0.2} className="text-[12px] leading-[16px] text-ink-2" />
        </div>
        <div className="relative h-[6px] w-[200px] overflow-clip rounded-[3px] bg-tile">
          <motion.div variants={fill} custom={delay + 0.25} className="absolute top-0 left-0 h-[6px] origin-left rounded-[3px]" style={{ width: p.bar, background: `var(--color-cat-${p.color})` }} />
        </div>
        <p className="text-[12px] leading-[16px] whitespace-nowrap text-ink-2">{p.meta}</p>
      </div>
    </div>
  )
}

function SmartSplitDesktop() {
  return (
    <motion.div {...inView} className="relative h-[440px] w-[1200px] shrink-0 overflow-clip rounded-[32px] bg-surface">
      <div className="absolute top-[40px] left-[40px]">
        <CardCopy title="Smart Split" width={360} body="Set your categories once. Every confirmed payment is allocated automatically — and you can spend from any category without undoing a thing." />
      </div>
      <motion.div variants={rise} custom={0.15} className="absolute top-[320px] left-[40px] flex flex-col items-start gap-[6px]">
        <p className="w-[340px] text-[14px] leading-[20px] tracking-[-0.028px] text-ink-2">“Allocations are labels on your wallet — no money moves between accounts.”</p>
        <a href="#the-app" className="group inline-flex items-center gap-[4px] text-[12px] leading-[16px] font-medium whitespace-nowrap text-ink">
          How Smart Split works
          <span className="inline-block transition-transform duration-500 ease-[var(--ease-fluid)] group-hover:translate-x-[3px]">→</span>
        </a>
      </motion.div>

      {PLANS.map((p, i) => {
        const d = 0.25 + i * 0.14
        return (
          <div key={p.name} className="absolute flex items-center justify-center hover:z-10" style={{ left: p.left, top: p.top, width: p.w, height: p.h }}>
            <motion.div
              className="flex-none"
              variants={{
                hidden: { opacity: 0, x: p.from[0], y: p.from[1], rotate: 0, scale: 0.86 },
                show: { opacity: 1, x: 0, y: 0, rotate: p.rotate, scale: 1, transition: { type: 'spring', stiffness: 60, damping: 15, mass: 1, delay: d, opacity: { duration: 0.5, delay: d } } },
              }}
            >
              <Hover className="group cursor-default" lift={8} scale={1.05} rotate={-p.rotate}>
                <PlanCard p={p} delay={d} />
              </Hover>
            </motion.div>
          </div>
        )
      })}
    </motion.div>
  )
}

function SmartSplitMobile() {
  const rows = [
    { name: 'Essentials', meta: '$1,280 · $377.50 left', color: 1, icon: mIconMoneyAdd, bar: 67 },
    { name: 'Savings', meta: '$800 · untouched', color: 2, icon: mIconStrongbox, bar: 230 },
    { name: 'Spending', meta: '$640 · $412.80 left', color: 3, icon: mIconCart, bar: 150 },
  ]
  return (
    <motion.div {...inView} className="flex w-full flex-col items-start gap-[16px] overflow-clip rounded-[28px] bg-surface p-[24px]">
      <CardCopy mobile title="Smart Split" body="Every confirmed payment allocated automatically. Spend from any category." />
      {rows.map((r, i) => (
        <motion.div
          key={r.name}
          variants={{
            hidden: { opacity: 0, y: 30, scale: 0.94 },
            show: { opacity: 1, y: 0, scale: 1, transition: { ...SPRING, delay: 0.15 + i * 0.12 } },
          }}
          className="flex w-full items-center gap-[12px] overflow-clip rounded-[20px] border border-black/5 bg-surface py-[14px] pr-[16px] pl-[14px] shadow-[0px_10px_24px_-8px_rgba(0,0,0,0.08)]"
        >
          <div className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px]" style={{ background: `var(--color-cat-${r.color})` }}>
            <img src={r.icon} alt="" width={20} height={20} />
          </div>
          <div className="flex min-w-px flex-1 flex-col items-start gap-[6px]">
            <p className="text-[16px] leading-[22px] font-medium tracking-[-0.08px] whitespace-nowrap text-ink">{r.name}</p>
            <div className="relative h-[6px] w-[230px] max-w-full overflow-clip rounded-[3px] bg-tile">
              <motion.div variants={fill} custom={0.4 + i * 0.12} className="absolute top-0 left-0 h-[6px] origin-left rounded-[3px]" style={{ width: `${(r.bar / 230) * 100}%`, background: `var(--color-cat-${r.color})` }} />
            </div>
            <p className="text-[12px] leading-[16px] whitespace-nowrap text-ink-2">{r.meta}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}

/* ================================================================== */
/* Pay anyone — network                                                */
/* ================================================================== */

type Node = { src: string; left: number; top: number; size: number; img: number; d: number }

function Avatar({ n, shadowTop }: { n: Node; shadowTop: number }) {
  return (
    <motion.div variants={pop} custom={n.d} className="absolute" style={{ left: n.left, top: n.top, width: n.size, height: n.size }}>
      <Hover className="absolute inset-0 cursor-default" lift={5} scale={1.14}>
        <img src={n.src} alt="" width={n.img} height={n.img} className="absolute block max-w-none" style={{ left: -(n.img - n.size) / 2, top: -shadowTop }} />
      </Hover>
    </motion.div>
  )
}

function Network({ mobile }: { mobile?: boolean }) {
  const lines = mobile
    ? { src: mNetworkLines, left: 53.7, top: 35.3, w: 230.598, h: 105.366 }
    : { src: networkLines, left: 110, top: 20, w: 370.497, h: 170.746 }
  const center: Node = mobile
    ? { src: mNetCenter, left: 139, top: 62, size: 56, img: 78, d: 0.1 }
    : { src: netCenter, left: 262, top: 88, size: 64, img: 94, d: 0.1 }
  const outer: Node[] = mobile
    ? [
        { src: mNet1, left: 38, top: 18, size: 44, img: 66, d: 0.75 },
        { src: mNet2, left: 258, top: 14, size: 44, img: 66, d: 0.85 },
        { src: mNet3, left: 34, top: 120, size: 40, img: 62, d: 0.95 },
        { src: mNet4, left: 264, top: 120, size: 40, img: 62, d: 1.05 },
      ]
    : [
        { src: net5, left: 278, top: -2, size: 44, img: 74, d: 0.7 },
        { src: net1, left: 104, top: 34, size: 52, img: 82, d: 0.78 },
        { src: net2, left: 444, top: 24, size: 52, img: 82, d: 0.86 },
        { src: net3, left: 86, top: 166, size: 48, img: 78, d: 0.94 },
        { src: net4, left: 456, top: 156, size: 48, img: 78, d: 1.02 },
      ]
  const amounts = mobile
    ? []
    : [
        { t: '₦582,960', left: 196, top: 72 },
        { t: '£120.00', left: 372, top: 68 },
        { t: '€85.00', left: 182, top: 150 },
        { t: '$420.00', left: 372, top: 150 },
      ]
  const shadowTop = mobile ? 5 : 7
  const cx = center.left + center.size / 2
  const cy = center.top + center.size / 2

  return (
    <>
      {/* connection lines draw outward from the sender */}
      <motion.img
        src={lines.src}
        alt=""
        width={lines.w}
        height={lines.h}
        className="absolute block max-w-none"
        style={{ left: lines.left, top: lines.top }}
        variants={{
          hidden: { clipPath: 'inset(0% 50% 0% 50%)', opacity: 0 },
          show: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, transition: { duration: 1.3, ease: EASE, delay: 0.35 } },
        }}
      />
      {/* one-time "sent" ripple from the centre avatar */}
      {[0, 1].map((k) => (
        <motion.span
          key={k}
          aria-hidden
          className="absolute rounded-full border-[1.5px] border-brand"
          style={{ left: cx - center.size / 2, top: cy - center.size / 2, width: center.size, height: center.size }}
          variants={{
            hidden: { opacity: 0, scale: 1 },
            show: { opacity: [0, 0.5, 0], scale: [1, 2.4], transition: { duration: 1.6, ease: EASE, delay: 0.45 + k * 0.35 } },
          }}
        />
      ))}
      <Avatar n={center} shadowTop={shadowTop} />
      {outer.map((n, i) => (
        <Avatar key={i} n={n} shadowTop={shadowTop} />
      ))}
      {amounts.map((a, i) => (
        <motion.div
          key={a.t}
          className="absolute hover:z-10"
          style={{ left: a.left, top: a.top }}
          variants={{
            hidden: { opacity: 0, scale: 0.7, x: (a.left < 300 ? 1 : -1) * 22 },
            show: { opacity: 1, scale: 1, x: 0, transition: { ...SPRING_POP, delay: 1.2 + i * 0.09, opacity: { duration: 0.3, delay: 1.2 + i * 0.09 } } },
          }}
        >
          <Hover
            lift={3}
            scale={1.1}
            className="flex cursor-default items-start overflow-clip rounded-full bg-surface px-[10px] py-[4px] shadow-[0px_4px_12px_-8px_rgba(0,0,0,0.1)] transition-shadow duration-500 hover:shadow-[0px_10px_20px_-8px_rgba(13,26,13,0.18)]"
          >
            <p className="text-[12px] leading-[16px] font-medium whitespace-nowrap text-ink">{a.t}</p>
          </Hover>
        </motion.div>
      ))}
    </>
  )
}

function SendDesktop() {
  return (
    <motion.div {...inView} className="relative h-[420px] w-[588px] shrink-0 overflow-clip rounded-[32px] bg-surface">
      <div className="absolute top-[40px] left-[40px]">
        <CardCopy title="Pay anyone, anywhere" width={440} body="Send to bank accounts in four currencies or to other Vanta users — with the recipient’s name confirmed first." />
      </div>
      <div className="absolute top-[180px] left-0 h-[240px] w-[588px] overflow-clip">
        <Network />
      </div>
    </motion.div>
  )
}

function SendMobile() {
  return (
    <motion.div {...inView} className="flex w-full flex-col items-start gap-[16px] overflow-clip rounded-[28px] bg-surface p-[24px]">
      <CardCopy mobile title="Pay anyone, anywhere" body="Bank accounts in four currencies or other Vanta users — name confirmed first." />
      <ScaleStage width={334} height={170} maxScale={1.5} className="w-full">
        <div className="relative size-full overflow-clip">
          <Network mobile />
        </div>
      </ScaleStage>
    </motion.div>
  )
}

/* ================================================================== */
/* Four currencies — orbit                                             */
/* ================================================================== */

const ORBIT_CENTER = '294px 200px'

function OrbitFlag({ src, left, top, size, img, arc, d }: { src: string; left: number; top: number; size: number; img: number; arc: number; d: number }) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{ transformOrigin: ORBIT_CENTER }}
      variants={{
        hidden: { rotate: arc, opacity: 0 },
        show: { rotate: 0, opacity: 1, transition: { duration: 1.8, ease: EASE, delay: d, opacity: { duration: 0.5, delay: d } } },
      }}
    >
      <motion.div
        className="pointer-events-auto absolute"
        style={{ left, top, width: size, height: size }}
        variants={{
          hidden: { rotate: -arc, scale: 0.5 },
          show: { rotate: 0, scale: 1, transition: { duration: 1.8, ease: EASE, delay: d } },
        }}
      >
        <Hover className="absolute inset-0 cursor-default" lift={5} scale={1.14} rotate={12}>
          <img src={src} alt="" width={img} height={img} className="absolute block max-w-none" style={{ left: -(img - size) / 2, top: -size * (img === 80 ? 0.0714 : img === 76 ? 0.0769 : 0.0833) }} />
        </Hover>
      </motion.div>
    </motion.div>
  )
}

function CurrenciesDesktop() {
  return (
    <motion.div {...inView} className="relative h-[420px] w-[588px] shrink-0 overflow-clip rounded-[32px] bg-surface">
      <div className="absolute top-[40px] left-[40px]">
        <CardCopy title="Four currencies, one view" width={440} body="Hold USD, GBP, EUR and NGN with available, pending and allocated amounts always clear." />
      </div>
      <div className="absolute top-[150px] left-0 h-[260px] w-[588px] overflow-clip">
        <motion.img
          src={orbitInner}
          alt=""
          width={240}
          height={240}
          className="absolute top-[80px] left-[174px] block size-[240px] max-w-none"
          variants={{ hidden: { opacity: 0, scale: 0.55 }, show: { opacity: 0.48, scale: 1, transition: { duration: 1.4, ease: EASE, delay: 0.15 } } }}
        />
        <motion.img
          src={orbitOuter}
          alt=""
          width={360}
          height={360}
          className="absolute top-[20px] left-[114px] block size-[360px] max-w-none"
          variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 0.32, scale: 1, transition: { duration: 1.6, ease: EASE, delay: 0.3 } } }}
        />
        <motion.div variants={pop} custom={0.2} className="absolute top-[152px] left-[246px] size-[96px]">
          <Hover lift={6} scale={1.06} rotate={-6} className="relative size-full cursor-default overflow-clip rounded-[28px] bg-ink shadow-[0px_16px_32px_-8px_rgba(0,0,0,0.2)]">
            <img src={glyphInverse} alt="" width={56} height={56} className="absolute top-[20px] left-[20px] block" />
          </Hover>
        </motion.div>
        <OrbitFlag src={oUsd} left={122} top={82} size={56} img={80} arc={-70} d={0.5} />
        <OrbitFlag src={oGbp} left={384} top={70} size={52} img={76} arc={60} d={0.62} />
        <OrbitFlag src={oEur} left={76} top={176} size={48} img={72} arc={-55} d={0.74} />
        <OrbitFlag src={oNgn} left={432} top={162} size={56} img={80} arc={50} d={0.86} />
      </div>
    </motion.div>
  )
}

/* ================================================================== */
/* Security                                                            */
/* ================================================================== */

function LockChip({ mobile, d = 0.7 }: { mobile?: boolean; d?: number }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, scale: 0.5, y: 10 },
        show: { opacity: 1, scale: 1, y: 0, transition: { ...SPRING_POP, delay: d, opacity: { duration: 0.3, delay: d } } },
      }}
    >
      <Hover
        lift={5}
        scale={1.05}
        className={`group flex cursor-default items-center gap-[10px] overflow-clip bg-ink py-[12px] pr-[16px] pl-[12px] ${mobile ? 'rounded-[18px]' : 'rounded-[20px] shadow-[0px_16px_40px_-8px_rgba(0,0,0,0.2)]'}`}
      >
      <motion.div
        className="flex size-[36px] items-center justify-center rounded-full bg-inverse-strong"
        variants={{ hidden: { rotate: 0 }, show: { rotate: [0, -14, 10, -6, 0], transition: { duration: 0.8, ease: EASE, delay: d + 0.35 } } }}
      >
        <img src={lockInverse} alt="" width={18} height={18} className="transition-transform duration-500 ease-[var(--ease-fluid)] group-hover:scale-110 group-hover:-rotate-12" />
      </motion.div>
      <div className="flex flex-col items-start whitespace-nowrap">
        <p className="text-[12px] leading-[16px] text-inverse-2">Transfer approved</p>
        <p className="text-[14px] leading-[20px] font-medium tracking-[-0.028px] text-white">Face ID · 2:41 PM</p>
      </div>
      </Hover>
    </motion.div>
  )
}

function SecurityDesktop() {
  const items = ['Identity verification for every account', 'Encrypted by default', 'Session timeouts & new sign-in alerts']
  return (
    <motion.div {...inView} data-anchor="security" className="relative h-[440px] w-[1200px] shrink-0 overflow-clip rounded-[32px] bg-surface">
      <div className="absolute top-[40px] left-[40px]">
        <CardCopy title="Security you can feel" width={400} body="Approve every transfer with your PIN or Face ID. Fees, rates and recipients are always confirmed before money moves." />
      </div>
      <div className="absolute top-[250px] left-[40px] flex flex-col items-start gap-[12px]">
        {items.map((t, i) => (
          <motion.div key={t} variants={rise} custom={0.35 + i * 0.12} className="flex items-center gap-[10px]">
            <motion.div variants={pop} custom={0.45 + i * 0.12} className="flex size-[22px] items-center justify-center rounded-full bg-brand-subtle">
              <img src={check} alt="" width={12} height={12} />
            </motion.div>
            <p className="text-[14px] leading-[20px] tracking-[-0.028px] whitespace-nowrap text-ink">{t}</p>
          </motion.div>
        ))}
      </div>
      <motion.img
        src={iphonePin}
        alt="Vanta PIN entry screen authorising a $422.50 transfer"
        className="absolute top-[-266px] left-[680px] h-[699px] w-[338px] max-w-none object-cover"
        style={{ filter: 'drop-shadow(0px 26px 34px rgba(13,46,20,0.13))' }}
        variants={{ hidden: { y: -140, opacity: 0 }, show: { y: 0, opacity: 1, transition: { ...SPRING, delay: 0.1, opacity: { duration: 0.7, delay: 0.1 } } } }}
      />
      <div className="absolute top-[110px] left-[560px]">
        <LockChip />
      </div>
    </motion.div>
  )
}

function SecurityMobile() {
  return (
    <motion.div {...inView} className="flex w-full flex-col items-start gap-[16px] overflow-clip rounded-[28px] bg-surface p-[24px]">
      <CardCopy mobile title="Security you can feel" body="Approve every transfer with your PIN or Face ID. Fees and recipients confirmed before money moves." />
      <LockChip mobile d={0.5} />
      <ScaleStage width={358} height={300} maxScale={1.5} className="w-full">
        <div className="relative size-full overflow-clip">
          <motion.img
            src={iphonePin}
            alt="Vanta PIN entry screen"
            className="absolute top-[-208px] left-[59px] h-[496px] w-[240px] max-w-none object-cover"
            variants={{ hidden: { y: -90, opacity: 0 }, show: { y: 0, opacity: 1, transition: { ...SPRING, delay: 0.15 } } }}
          />
          <div className="absolute top-[220px] left-0 h-[80px] w-[358px] bg-gradient-to-b from-white/0 to-white" />
        </div>
      </ScaleStage>
    </motion.div>
  )
}

/* ================================================================== */
/* Section                                                             */
/* ================================================================== */

function Header({ mobile }: { mobile?: boolean }): ReactNode {
  return (
    <motion.div {...inView} className={`flex flex-col items-center ${mobile ? 'gap-[12px] px-[8px]' : 'gap-[16px]'}`}>
      <motion.div variants={rise} custom={0} className={`flex items-start rounded-full border border-brand ${mobile ? 'px-[15px] py-[5px]' : 'px-[16px] py-[6px]'}`}>
        <p className="text-[12px] leading-[16px] font-medium whitespace-nowrap text-brand-ink">Features</p>
      </motion.div>
      <motion.h2
        variants={rise}
        custom={0.1}
        className={mobile ? 'text-center text-[30px] leading-[36px] font-semibold tracking-[-0.6px] text-ink' : 'text-center text-[48px] leading-[54px] font-semibold tracking-[-1.2px] whitespace-nowrap text-ink'}
      >
        Built for people who earn across borders
      </motion.h2>
      {!mobile && (
        <motion.p variants={rise} custom={0.2} className="text-center text-[18px] leading-[28px] tracking-[-0.054px] whitespace-nowrap text-ink-2">
          Everything you need to receive, organise and move money — designed to stay out of your way.
        </motion.p>
      )}
    </motion.div>
  )
}

export function Features() {
  return (
    <section id="features" aria-label="Features" className="scroll-mt-[24px] px-[12px] lg:px-[24px]">
      {/* Desktop — artboard 1200 wide */}
      <ScaleStage width={1200} height={1748} className="mx-auto hidden max-w-[1200px] lg:block">
        <div className="flex size-full flex-col items-center gap-[48px] pt-[40px] pb-[120px]">
          <Header />
          <SmartSplitDesktop />
          <div className="flex items-start gap-[24px]">
            <SendDesktop />
            <CurrenciesDesktop />
          </div>
          <SecurityDesktop />
        </div>
      </ScaleStage>

      {/* Mobile */}
      <div className="mx-auto flex max-w-[560px] flex-col items-stretch gap-[12px] pb-[24px] lg:hidden">
        <div className="pb-[12px]">
          <Header mobile />
        </div>
        <SmartSplitMobile />
        <SendMobile />
        <div data-anchor="security">
          <SecurityMobile />
        </div>
      </div>
    </section>
  )
}
