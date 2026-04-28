import { cn } from '@/lib/utils'

interface TagProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

export default function Tag({ children, className, style }: TagProps) {
  return (
    <span
      className={cn(
        'text-caption inline-block px-3 py-1 border border-current/20 rounded-full pointer-events-none select-none opacity-70',
        className
      )}
      style={style}
    >
      {children}
    </span>
  )
}
