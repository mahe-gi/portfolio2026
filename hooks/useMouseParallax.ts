'use client'
import { useEffect, useRef } from 'react'

export interface MousePosition {
  x: number  // -1 to 1
  y: number  // -1 to 1
}

export function useMouseParallax() {
  const mouse = useRef<MousePosition>({ x: 0, y: 0 })

  useEffect(() => {
    // Only enable on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    const handleMove = (e: MouseEvent) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      }
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return mouse
}
