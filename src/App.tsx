import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { destroyLenis, initLenis } from './lib/lenis'
import { Hero } from './sections/Hero'
import { Statement } from './sections/Statement'
import { Features } from './sections/Features'
import { HowItWorks } from './sections/HowItWorks'
import { ProductTour } from './sections/ProductTour'
import { Faq } from './sections/Faq'
import { FinalCta } from './sections/FinalCta'
import { Footer } from './sections/Footer'

export default function App() {
  useEffect(() => {
    initLenis()
    return () => destroyLenis()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <main>
        <Statement />
        <Features />
        <HowItWorks />
        <ProductTour />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </MotionConfig>
  )
}
