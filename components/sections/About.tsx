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
            I started writing code to solve problems that bothered me. Not to land a job — to make things work better than they did before.
          </p>
          <p data-animate className="text-body opacity-80">
            Over the past six years I&apos;ve shipped products used by millions, rebuilt systems that were quietly failing, and led teams through the kind of complexity that doesn&apos;t show up in job descriptions.
          </p>
          <p data-animate className="text-body opacity-80">
            My approach is simple: understand the constraint, design for the edge case, ship with confidence. I care about the gap between what a product promises and what it actually delivers.
          </p>
          <p data-animate className="text-body opacity-80">
            When I&apos;m not building, I&apos;m thinking about why things break — and how to make them not.
          </p>
        </div>
      </div>
    </section>
  )
}
