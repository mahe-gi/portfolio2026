'use client'

import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { projects } from '@/data/projects'
import Tag from '@/components/ui/Tag'
import Button from '@/components/ui/Button'

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const revealRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (!sectionRef.current) return

    let ctx: { revert: () => void } | null = null
    let destroyed = false

    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      if (destroyed) return
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        // Emotional Peak — clip-path circle expansion
        if (revealRef.current) {
          if (prefersReduced) {
            gsap.set(revealRef.current, { clipPath: 'circle(150% at 50% 50%)' })
          } else {
            gsap.fromTo(
              revealRef.current,
              { clipPath: 'circle(0% at 50% 50%)' },
              {
                clipPath: 'circle(150% at 50% 50%)',
                duration: 1.2,
                ease: 'power3.inOut',
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: 'top 80%',
                  toggleActions: 'play none none reverse',
                },
              }
            )
          }
        }

        // Stagger chapter entrances
        if (!prefersReduced) {
          const chapters = sectionRef.current?.querySelectorAll('[data-chapter]')
          chapters?.forEach((chapter) => {
            gsap.fromTo(
              chapter,
              { opacity: 0, y: 60 },
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: chapter,
                  start: 'top 80%',
                  toggleActions: 'play none none reverse',
                },
              }
            )
          })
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
      id="projects"
      ref={sectionRef}
      className="relative"
      style={{ zIndex: 2 }}
    >
      {/* Emotional Peak overlay */}
      <div
        ref={revealRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: projects[0].colorField,
          clipPath: 'circle(0% at 50% 50%)',
          zIndex: -1,
        }}
        aria-hidden="true"
      />

      {/* Section header */}
      <div
        className="mx-auto px-6 pt-[var(--section-padding-y)] pb-16"
        style={{ maxWidth: 'var(--content-max-width)' }}
      >
        <p className="text-caption opacity-40">Selected Work</p>
      </div>

      {/* Project chapters */}
      {projects.map((project, i) => (
        <motion.div
          key={project.id}
          data-chapter=""
          data-cursor-hover=""
          className="relative min-h-screen flex items-end overflow-hidden"
          style={{ background: project.colorField }}
          initial={false}
        >
          {/* Hover reveal layer */}
          <motion.div
            className="absolute inset-0"
            style={{ background: 'rgba(255,255,255,0.04)' }}
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            whileHover={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Content */}
          <div
            className="relative z-10 w-full mx-auto px-6 pb-16 pt-24"
            style={{ maxWidth: 'var(--content-max-width)' }}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
              {/* Left */}
              <div className="md:col-span-7">
                <p className="text-caption opacity-40 mb-4">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h2 className="text-heading text-white mb-4">{project.title}</h2>
                <p className="text-body max-w-lg mb-6" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {project.impact}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t) => (
                    <Tag key={t} className="border-white/20" style={{ color: 'rgba(255,255,255,0.6)' }}>
                      {t}
                    </Tag>
                  ))}
                </div>
                <div className="flex gap-4">
                  {project.liveUrl && (
                    <Button
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="ghost"
                    >
                      Live
                    </Button>
                  )}
                  {project.codeUrl && (
                    <Button
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="ghost"
                    >
                      Code
                    </Button>
                  )}
                </div>
              </div>

              {/* Right: metric */}
              <div className="md:col-span-5 text-right">
                <p
                  className="text-white leading-none"
                  style={{
                    fontFamily: 'var(--font-playfair)',
                    fontSize: 'clamp(3rem, 8vw, 6rem)',
                    letterSpacing: '-0.04em',
                  }}
                >
                  {project.metric}
                </p>
                <p className="text-caption mt-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {project.metricLabel}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </section>
  )
}
