'use client'

import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { LenisContext } from '@/hooks/useLenis'

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  // Store the ticker fn in a ref so cleanup can always access it
  const tickerRef = useRef<((time: number) => void) | null>(null)
  // Store gsap instance in a ref so cleanup can always access it
  const gsapRef = useRef<typeof import('gsap').gsap | null>(null)

  useEffect(() => {
    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    setLenis(lenisInstance)

    let destroyed = false

    const initGsap = async () => {
      const { gsap } = await import('gsap')
      if (destroyed) return

      gsapRef.current = gsap

      const ticker = (time: number) => {
        lenisInstance.raf(time * 1000)
      }
      tickerRef.current = ticker
      gsap.ticker.add(ticker)
      gsap.ticker.lagSmoothing(0)
    }

    initGsap()

    return () => {
      destroyed = true
      lenisInstance.destroy()
      if (gsapRef.current && tickerRef.current) {
        gsapRef.current.ticker.remove(tickerRef.current)
      }
    }
  }, [])

  return (
    <LenisContext.Provider value={lenis}>
      {children}
    </LenisContext.Provider>
  )
}
