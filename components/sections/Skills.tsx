'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { skills } from '@/data/skills'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import Tag from '@/components/ui/Tag'
import DrawLine from '@/components/ui/DrawLine'

export default function Skills() {
  const prefersReduced = useReducedMotion()

  return (
    <section
      id="skills"
      className="section-padding relative"
      style={{ zIndex: 2 }}
    >
      <div className="mx-auto" style={{ maxWidth: 'var(--content-max-width)' }}>
        <p className="text-caption opacity-40 mb-12">Capabilities</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {skills.map((group, gi) => (
            <div key={group.label}>
              {/* Signature brand element */}
              <DrawLine className="w-full mb-4" delay={gi * 0.1} />

              <h3 className="text-caption opacity-60 mb-6">{group.label}</h3>

              <motion.div
                className="flex flex-wrap gap-2"
                variants={prefersReduced ? undefined : staggerContainer}
                initial={prefersReduced ? undefined : 'hidden'}
                whileInView={prefersReduced ? undefined : 'visible'}
                viewport={{ once: true, margin: '-10% 0px' }}
              >
                {group.items.map((skill) => (
                  <motion.div
                    key={skill}
                    variants={prefersReduced ? undefined : fadeInUp}
                  >
                    <Tag>{skill}</Tag>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
