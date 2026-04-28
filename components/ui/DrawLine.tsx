'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

interface DrawLineProps {
  orientation?: 'horizontal' | 'vertical'
  className?: string
  delay?: number
}

export default function DrawLine({
  orientation = 'horizontal',
  className,
  delay = 0,
}: DrawLineProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' })

  const isVertical = orientation === 'vertical'

  return (
    <div
      ref={ref}
      className={cn(
        'overflow-hidden',
        isVertical ? 'w-px' : 'h-px w-full',
        className
      )}
    >
      <motion.div
        className={cn(
          'bg-current opacity-20',
          isVertical ? 'w-full h-full' : 'h-full w-full'
        )}
        initial={isVertical ? { scaleY: 0, originY: 0 } : { scaleX: 0, originX: 0 }}
        animate={
          isInView
            ? isVertical
              ? { scaleY: 1, originY: 0 }
              : { scaleX: 1, originX: 0 }
            : {}
        }
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1],
          delay,
        }}
      />
    </div>
  )
}
