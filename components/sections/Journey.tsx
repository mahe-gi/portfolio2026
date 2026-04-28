'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { experience } from '@/data/experience'
import DrawLine from '@/components/ui/DrawLine'

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) return

    let ctx: { revert: () => void } | null = null
    let destroyed = false

    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      if (destroyed) return
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        const leftCards = sectionRef.current?.querySelectorAll('[data-side="left"]')
        const rightCards = sectionRef.current?.querySelectorAll('[data-side="right"]')

        if (leftCards?.length) {
          gsap.fromTo(leftCards, { opacity: 0, x: -40 }, {
            opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', stagger: 0.15,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' }
          })
        }
        if (rightCards?.length) {
          gsap.fromTo(rightCards, { opacity: 0, x: 40 }, {
            opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', stagger: 0.15,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' }
          })
        }

        // About→Journey slide-up transition
        if (sectionRef.current) {
          gsap.fromTo(
            sectionRef.current,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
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
      id="journey"
      ref={sectionRef}
      className="section-padding relative"
      style={{ zIndex: 2 }}
    >
      <div className="mx-auto" style={{ maxWidth: 'var(--content-max-width)' }}>
        {/* Section label */}
        <p className="text-caption opacity-40 mb-12">Experience</p>

        {/* Desktop timeline / Mobile stack */}
        <div className="relative">
          {/* Central vertical line — desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px">
            <DrawLine orientation="vertical" className="h-full" />
          </div>

          <div className="space-y-12 md:space-y-0">
            {experience.map((exp, i) => {
              const isLeft = i % 2 === 0
              return (
                <div
                  key={exp.company}
                  data-side={isLeft ? 'left' : 'right'}
                  className={`md:grid md:grid-cols-2 md:gap-16 items-center ${
                    isLeft ? '' : 'md:direction-rtl'
                  }`}
                >
                  {/* Card */}
                  <div
                    className={`p-6 border border-current/10 rounded-sm ${
                      isLeft ? 'md:col-start-1' : 'md:col-start-2'
                    }`}
                    style={{ background: 'rgba(255,255,255,0.02)' }}
                  >
                    <div className="flex items-baseline justify-between mb-1">
                      <h3 className="text-heading" style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)' }}>
                        {exp.company}
                      </h3>
                      <span className="text-caption opacity-40 ml-4 shrink-0">
                        {exp.start}–{exp.end}
                      </span>
                    </div>
                    <p className="text-body opacity-60 mb-4">{exp.role}</p>
                    <ul className="space-y-2">
                      {exp.impact.map((point, j) => (
                        <li key={j} className="text-body opacity-70 flex gap-3">
                          <span className="opacity-40 shrink-0 mt-1">—</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Spacer for opposite column on desktop */}
                  <div className={`hidden md:block ${isLeft ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1'}`} />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
