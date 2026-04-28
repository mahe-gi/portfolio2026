'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import DrawLine from '@/components/ui/DrawLine'
import Button from '@/components/ui/Button'

export default function CTA() {
  const prefersReduced = useReducedMotion()

  return (
    <section
      id="cta"
      className="relative min-h-screen flex items-center justify-center"
      style={{
        background: 'var(--color-bg-dark)',
        color: 'var(--color-fg-dark)',
        zIndex: 2,
      }}
    >
      <div
        className="mx-auto px-6 text-center"
        style={{ maxWidth: '48rem' }}
      >
        <motion.div
          variants={prefersReduced ? undefined : staggerContainer}
          initial={prefersReduced ? undefined : 'hidden'}
          whileInView={prefersReduced ? undefined : 'visible'}
          viewport={{ once: true, margin: '-10% 0px' }}
          className="flex flex-col items-center gap-8"
        >
          {/* Signature brand element */}
          <motion.div
            variants={prefersReduced ? undefined : fadeInUp}
            className="w-16"
          >
            <DrawLine className="w-full" />
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={prefersReduced ? undefined : fadeInUp}
            className="text-heading"
          >
            I build high-performance systems.{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--color-accent)' }}>
              Let&apos;s ship yours.
            </span>
          </motion.h2>

          {/* Buttons */}
          <motion.div
            variants={prefersReduced ? undefined : fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button href="mailto:chmahesh.dev@gmail.com" variant="primary">
              Send a message
            </Button>
            <Button
              href="https://linkedin.com/in/chmahesh01"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
            >
              Connect on LinkedIn
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
