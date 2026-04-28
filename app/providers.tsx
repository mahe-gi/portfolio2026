'use client'

import dynamic from 'next/dynamic'
import ThemeProvider from '@/providers/ThemeProvider'

const LenisProvider = dynamic(() => import('@/providers/LenisProvider'), { ssr: false })
const CustomCursor = dynamic(() => import('@/components/ui/CustomCursor'), { ssr: false })

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LenisProvider>
        {children}
        <CustomCursor />
      </LenisProvider>
    </ThemeProvider>
  )
}
