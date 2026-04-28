'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import DrawLine from '@/components/ui/DrawLine'

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const paragraphsRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced || !paragraphsRef.current) return

    let ctx: { revert: () => void } | null = null
    let destroyed = false

    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      if (destroyed) return
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        const paras = paragraphsRef.current?.querySelectorAll('[data-animate]')
        if (!paras) return

        gsap.fromTo(
          paras,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: {
              trigger: paragraphsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        )

        // Hero→About wipe-up transition
        if (sectionRef.current) {
          gsap.fromTo(
            sectionRef.current,
            { clipPath: 'inset(0 0 100% 0)' },
            {
              clipPath: 'inset(0 0 0% 0)',
              duration: 0.6,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }
      }, sectionRef)
    }

    init()
    return () => {
      destroyed = true
      ctx?.revert()
    }
  }, [prefersReduced])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
      style={{ zIndex: 2 }}
    >
      <div
        className="mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start"
        style={{ maxWidth: 'var(--content-max-width)' }}
      >
        {/* Pull-quote — controlled imperfection: bleeds left on desktop */}
        <div className="md:col-span-5 md:-ml-[8.33%]">
          <blockquote className="text-heading font-display italic leading-tight mb-6">
            &ldquo;I don&apos;t build features. I build systems that scale.&rdquo;
          </blockquote>
          <DrawLine className="w-full" />
        </div>

        {/* Prose */}
        <div ref={paragraphsRef} className="md:col-span-7 space-y-5">
          <p data-animate className="text-body opacity-80">
            I like building things that actually solve real problems. Not ideas that look good on paper but fall apart in production.
          </p>
          <p data-animate className="text-body opacity-80">
            I think in systems. How something starts, how it scales, how it delivers value. Whether that&apos;s a product, a business, or a line of code, the architecture matters as much as the feature.
          </p>
          <p data-animate className="text-body opacity-80">
            What drives me is the gap between how things are and how much better they could be with the right execution. I care about simplicity, speed, and impact. Doing fewer things, but doing them really well.
          </p>
          <p data-animate className="text-body opacity-80">
            At the core, I&apos;m focused on creating work that lasts and genuinely helps people.
          </p>
        </div>
      </div>
    </section>
  )
}
