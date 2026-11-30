import { AnimatePresence, motion, type Variants } from 'motion/react'
import { useId, useState } from 'react'
import { Words } from '../components/Reveal'
import { EASE } from '../lib/motion'

import iconMinus from '../assets/faq/icon-minus.svg'
import iconAdd from '../assets/faq/icon-add.svg'
import mIconMinus from '../assets/mobile/icon-minus.svg'
import mIconAdd from '../assets/mobile/icon-add.svg'

type QA = { q: string; mq?: string; a: string; ma?: string }

const FAQS: QA[] = [
  {
    q: 'Which currencies can I hold?',
    a: 'USD, GBP, EUR and NGN at launch. Each wallet shows exactly which actions it supports — receive, send or exchange.',
    ma: 'USD, GBP, EUR and NGN at launch.',
  },
  {
    q: 'Does Smart Split move my money into separate accounts?',
    mq: 'Does Smart Split move my money?',
    a: 'No. Allocations are labels on your wallet — no money moves between accounts. Spend from any category, any time, without undoing a thing.',
    ma: 'No. Allocations are labels on your wallet — no money moves between accounts.',
  },
  {
    q: 'How much does an exchange cost?',
    a: 'A flat 0.5% fee, shown in dollars before anything moves. The rate is locked for 30 seconds and you see exactly what arrives before you confirm.',
    ma: 'A flat 0.5% fee, shown in dollars before anything moves.',
  },
  {
    q: 'How do I receive money from clients?',
    a: 'Share your local account details in USD, GBP, EUR or NGN. ACH & wire details are ready to send to clients in seconds.',
  },
  {
    q: 'Is identity verification required?',
    a: 'Yes. Identity verification is required for every account, and every transfer is approved with your PIN or Face ID.',
  },
]

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (d: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay: d } }),
}
const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.3 } } as const

function Toggle({ open, mobile }: { open: boolean; mobile?: boolean }) {
  const size = mobile ? 28 : 32
  const icon = mobile ? 14 : 16
  return (
    <motion.span
      aria-hidden
      className="relative flex shrink-0 items-center justify-center overflow-clip rounded-full"
      style={{ width: size, height: size }}
      initial={false}
      animate={{ backgroundColor: open ? '#222222' : '#f1f1f3' }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <motion.img
        src={mobile ? mIconAdd : iconAdd}
        alt=""
        width={icon}
        height={icon}
        className="absolute block"
        initial={false}
        animate={{ rotate: open ? 90 : 0, opacity: open ? 0 : 1, scale: open ? 0.6 : 1 }}
        transition={{ duration: 0.5, ease: EASE }}
      />
      <motion.img
        src={mobile ? mIconMinus : iconMinus}
        alt=""
        width={icon}
        height={icon}
        className="absolute block"
        initial={false}
        animate={{ rotate: open ? 0 : -90, opacity: open ? 1 : 0, scale: open ? 1 : 0.6 }}
        transition={{ duration: 0.5, ease: EASE }}
      />
    </motion.span>
  )
}

function Item({ qa, open, onToggle, index, mobile }: { qa: QA; open: boolean; onToggle: () => void; index: number; mobile?: boolean }) {
  const id = useId()
  return (
    <motion.div
      variants={rise}
      custom={0.15 + index * 0.08}
      className={`w-full overflow-clip bg-surface ${mobile ? 'rounded-[20px] px-[20px] py-[18px]' : 'rounded-[24px] px-[28px] py-[24px]'}`}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className={`group flex w-full items-center text-left outline-none ${mobile ? 'gap-[12px]' : 'gap-[16px]'}`}
        >
          <span
            className={`min-w-px flex-1 text-ink transition-opacity duration-300 group-hover:opacity-75 ${
              mobile ? 'text-[16px] leading-[22px] font-medium tracking-[-0.08px]' : 'text-[17px] leading-[22px] font-semibold tracking-[-0.085px]'
            }`}
          >
            {mobile ? (qa.mq ?? qa.q) : qa.q}
          </span>
          <Toggle open={open} mobile={mobile} />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: { duration: 0.6, ease: EASE }, opacity: { duration: 0.4, ease: EASE } }}
            className="overflow-hidden"
          >
            <motion.p
              initial={{ y: -6 }}
              animate={{ y: 0 }}
              exit={{ y: -6 }}
              transition={{ duration: 0.5, ease: EASE }}
              className={`w-full text-ink-2 ${mobile ? 'pt-[8px] text-[14px] leading-[20px] tracking-[-0.028px]' : 'pt-[12px] text-[16px] leading-[24px] tracking-[-0.048px]'}`}
            >
              {mobile ? (qa.ma ?? qa.a) : qa.a}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0) // first question open by default
  const toggle = (i: number) => setOpen((cur) => (cur === i ? null : i))

  return (
    <section id="faq" aria-label="Frequently asked questions" className="scroll-mt-[24px] px-[12px] lg:mt-[120px] lg:px-[24px]">
      {/* Desktop */}
      <motion.div {...inView} className="mx-auto hidden max-w-[1200px] items-start justify-center gap-[80px] pb-[120px] lg:flex xl:gap-[80px]">
        <div className="flex w-[380px] shrink-0 flex-col items-start gap-[16px]">
          <motion.div variants={rise} custom={0} className="flex items-start rounded-full border border-brand px-[16px] py-[6px]">
            <p className="text-[12px] leading-[16px] font-medium whitespace-nowrap text-brand-ink">FAQ</p>
          </motion.div>
          <Words as="h2" delay={0.05} lines={['Questions,', 'answered.']} className="text-[48px] font-semibold tracking-[-1.2px] whitespace-nowrap text-ink" lineClassName="leading-[54px]" />
          <motion.p variants={rise} custom={0.2} className="w-full text-[16px] leading-[24px] tracking-[-0.048px] text-ink-2">
            Can’t find what you need? Our support team is here to help.
          </motion.p>
        </div>
        <div className="flex max-w-[740px] min-w-0 flex-1 flex-col items-start gap-[12px]">
          {FAQS.map((qa, i) => (
            <Item key={i} qa={qa} index={i} open={open === i} onToggle={() => toggle(i)} />
          ))}
        </div>
      </motion.div>

      {/* Mobile */}
      <motion.div {...inView} className="mx-auto flex max-w-[560px] flex-col items-start gap-[12px] px-[8px] pt-[56px] pb-[40px] lg:hidden">
        <motion.p variants={rise} custom={0} className="eyebrow">
          FAQ
        </motion.p>
        <motion.h2 variants={rise} custom={0.08} className="w-full text-[28px] leading-[34px] font-semibold tracking-[-0.56px] text-ink">
          Questions, answered.
        </motion.h2>
        {FAQS.slice(0, 3).map((qa, i) => (
          <Item key={i} qa={qa} index={i} mobile open={open === i} onToggle={() => toggle(i)} />
        ))}
      </motion.div>
    </section>
  )
}
