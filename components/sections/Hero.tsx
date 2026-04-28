'use client'

import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useMouseParallax } from '@/hooks/useMouseParallax'
import { useScroll } from '@/hooks/useScroll'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import { lerp } from '@/lib/utils'
import DrawLine from '@/components/ui/DrawLine'

export default function Hero() {
  const mouse = useMouseParallax()
  const { scrollY } = useScroll()
  const prefersReduced = useReducedMotion()

  const layer1Ref = useRef<HTMLDivElement>(null)
  const layer2Ref = useRef<HTMLDivElement>(null)
  const layer3Ref = useRef<HTMLDivElement>(null)

  const pos1 = useRef({ x: 0, y: 0 })
  const pos2 = useRef({ x: 0, y: 0 })
  const pos3 = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (prefersReduced) return

    let tickerFn: (() => void) | null = null
    let gsapInstance: typeof import('gsap').gsap | null = null
    let destroyed = false

    const initTicker = async () => {
      const { gsap } = await import('gsap')
      if (destroyed) return
      gsapInstance = gsap

      tickerFn = () => {
        const mx = mouse.current.x
        const my = mouse.current.y

        pos1.current.x = lerp(pos1.current.x, mx * 20, 0.05)
        pos1.current.y = lerp(pos1.current.y, my * 20, 0.05)

        pos2.current.x = lerp(pos2.current.x, mx * 50, 0.04)
        pos2.current.y = lerp(pos2.current.y, my * 50, 0.04)

        pos3.current.x = lerp(pos3.current.x, mx * 10, 0.06)
        pos3.current.y = lerp(pos3.current.y, my * 10, 0.06)

        if (layer1Ref.current) gsap.set(layer1Ref.current, { x: pos1.current.x, y: pos1.current.y })
        if (layer2Ref.current) gsap.set(layer2Ref.current, { x: pos2.current.x, y: pos2.current.y })
        if (layer3Ref.current) gsap.set(layer3Ref.current, { x: pos3.current.x, y: pos3.current.y })
      }

      gsap.ticker.add(tickerFn)
    }

    initTicker()

    return () => {
      destroyed = true
      if (gsapInstance && tickerFn) {
        gsapInstance.ticker.remove(tickerFn)
      }
    }
  }, [mouse, prefersReduced])

  const headline = ['Mahesh', 'Ch']

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ zIndex: 2 }}
    >
      {/* Layer 1 — ghost initials */}
      <div
        ref={layer1Ref}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <span
          style={{
            fontSize: 'clamp(8rem, 20vw, 22rem)',
            fontFamily: 'var(--font-playfair)',
            opacity: 0.04,
            lineHeight: 1,
            letterSpacing: '-0.05em',
            color: 'currentColor',
          }}
        >
          MC
        </span>
      </div>

      {/* Layer 2 — dot grid */}
      <div
        ref={layer2Ref}
        className="absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          opacity: 0.04,
        }}
      />

      {/* Layer 3 — main content */}
      <div
        ref={layer3Ref}
        className="relative z-10 flex flex-col items-center text-center px-6"
        style={{ maxWidth: 'var(--content-max-width)' }}
      >
        {/* Headline */}
        <motion.h1
          className="text-display mb-6"
          variants={prefersReduced ? undefined : staggerContainer}
          initial={prefersReduced ? undefined : 'hidden'}
          animate={prefersReduced ? undefined : 'visible'}
        >
          {headline.map((word, i) => (
            <motion.span
              key={word}
              variants={prefersReduced ? undefined : fadeInUp}
              className="inline-block mr-[0.2em]"
              style={
                i === 1
                  ? { fontStyle: 'italic', color: 'var(--color-accent)' }
                  : undefined
              }
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          className="text-body opacity-60 max-w-xl mb-8"
          initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
          animate={prefersReduced ? undefined : { opacity: 0.6, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          I don&apos;t build features. I build systems that scale.
        </motion.p>

        {/* Signature brand element — draw line */}
        <DrawLine className="w-24 mx-auto mb-12" delay={1.2} />

        {/* Scroll indicator — fades out once user scrolls */}
        <div
          className="flex flex-col items-center gap-2 transition-opacity duration-300"
          style={{ opacity: scrollY > 50 ? 0 : 1 }}
        >
          <span className="text-caption opacity-40">scroll</span>
          <motion.div
            className="w-px h-8 bg-current opacity-30"
            animate={prefersReduced ? undefined : { scaleY: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </section>
  )
}
