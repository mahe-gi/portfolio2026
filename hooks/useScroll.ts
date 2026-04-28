'use client'
import { useEffect, useRef, useState } from 'react'

export function useScroll() {
  const [scrollY, setScrollY] = useState(0)
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('down')
  const prevScrollY = useRef(0)

  useEffect(() => {
    let rafId: number
    const update = () => {
      const current = window.scrollY
      setScrollY(current)
      setScrollDirection(current > prevScrollY.current ? 'down' : 'up')
      prevScrollY.current = current
      rafId = requestAnimationFrame(update)
    }
    rafId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return { scrollY, scrollDirection }
}
