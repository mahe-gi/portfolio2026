'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const isTouch = useRef(false)

  useEffect(() => {
    // Detect touch device — skip entirely
    if (window.matchMedia('(pointer: coarse)').matches) {
      isTouch.current = true
      return
    }

    document.body.style.cursor = 'none'

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = -200
    let mouseY = -200
    let ringX = -200
    let ringY = -200
    let isHover = false
    let tickerFn: (() => void) | null = null
    let gsapInstance: typeof import('gsap').gsap | null = null
    let destroyed = false

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const onOver = (e: MouseEvent) => {
      if ((e.target as Element).closest('[data-cursor-hover]')) isHover = true
    }
    const onOut = (e: MouseEvent) => {
      if ((e.target as Element).closest('[data-cursor-hover]')) isHover = false
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    const initGsap = async () => {
      const { gsap } = await import('gsap')
      if (destroyed) return
      gsapInstance = gsap

      // Show elements
      gsap.set([dot, ring], { opacity: 1 })

      tickerFn = () => {
        gsap.set(dot, {
          x: mouseX - 4,
          y: mouseY - 4,
          opacity: isHover ? 0 : 1,
        })

        ringX += (mouseX - ringX) * 0.12
        ringY += (mouseY - ringY) * 0.12

        const ringSize = isHover ? 48 : 32
        gsap.set(ring, {
          x: ringX - ringSize / 2,
          y: ringY - ringSize / 2,
          width: ringSize,
          height: ringSize,
          opacity: isHover ? 0.6 : 0.3,
        })
      }

      gsap.ticker.add(tickerFn)
    }

    initGsap()

    return () => {
      destroyed = true
      document.body.style.cursor = ''
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      if (gsapInstance && tickerFn) {
        gsapInstance.ticker.remove(tickerFn)
      }
    }
  }, [])

  // Don't render anything on touch — checked synchronously via ref after mount
  // Elements are hidden by default (opacity 0) until GSAP activates them
  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: 'currentColor',
          zIndex: 9999,
          mixBlendMode: 'difference',
          opacity: 0,
        }}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          border: '1px solid currentColor',
          zIndex: 9999,
          mixBlendMode: 'difference',
          opacity: 0,
        }}
        aria-hidden="true"
      />
    </>
  )
}
