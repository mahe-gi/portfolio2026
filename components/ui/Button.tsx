'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ButtonProps {
  variant?: 'primary' | 'ghost'
  href?: string
  onClick?: () => void
  children: React.ReactNode
  className?: string
  target?: string
  rel?: string
}

export default function Button({
  variant = 'primary',
  href,
  onClick,
  children,
  className,
  target,
  rel,
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center px-7 py-3 text-sm font-medium tracking-wide transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2'

  const variants = {
    primary: 'bg-[var(--color-fg-dark)] text-[var(--color-bg-dark)] hover:bg-[var(--color-accent)] dark:bg-[var(--color-fg-dark)] dark:text-[var(--color-bg-dark)]',
    ghost: 'border border-current bg-transparent hover:bg-white/5',
  }

  const classes = cn(base, variants[variant], className)

  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.15, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    'data-cursor-hover': true,
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        {...motionProps}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      onClick={onClick}
      className={classes}
      {...motionProps}
    >
      {children}
    </motion.button>
  )
}
