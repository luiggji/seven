// Magic UI · Animated Circular Progress Bar (via MCP @magicuidesign/mcp), com início em 0 para animar ao aparecer
import { useEffect, useState } from 'react'
import { cn } from '@/components/ui/lib'

interface Props { max?: number; min?: number; value?: number; gaugePrimaryColor: string; gaugeSecondaryColor: string; className?: string; delay?: number; children?: React.ReactNode }
export function AnimatedCircularProgressBar({ max = 100, min = 0, value = 0, gaugePrimaryColor, gaugeSecondaryColor, className, delay = 0, children }: Props) {
  const [v, setV] = useState(min)
  useEffect(() => { const t = setTimeout(() => setV(value), 60 + delay * 1000); return () => clearTimeout(t) }, [value, delay])
  const circumference = 2 * Math.PI * 45
  const percentPx = circumference / 100
  const currentPercent = Math.round(((v - min) / (max - min)) * 100)
  return (
    <div className={cn('relative size-40', className)} style={{ '--circle-size': '100px', '--circumference': circumference, '--percent-to-px': `${percentPx}px`, '--gap-percent': '5', '--offset-factor': '0', '--transition-length': '1.4s', '--delay': '0s', '--percent-to-deg': '3.6deg', transform: 'translateZ(0)' } as React.CSSProperties}>
      <svg fill="none" className="size-full" strokeWidth="2" viewBox="0 0 100 100" aria-hidden="true">
        {currentPercent <= 90 && currentPercent >= 0 && (
          <circle cx="50" cy="50" r="45" strokeWidth="9" strokeDashoffset="0" strokeLinecap="round" strokeLinejoin="round"
            style={{ stroke: gaugeSecondaryColor, '--stroke-percent': 90 - currentPercent, '--offset-factor-secondary': 'calc(1 - var(--offset-factor))', strokeDasharray: 'calc(var(--stroke-percent) * var(--percent-to-px)) var(--circumference)', transform: 'rotate(calc(1turn - 90deg - (var(--gap-percent) * var(--percent-to-deg) * var(--offset-factor-secondary)))) scaleY(-1)', transition: 'all var(--transition-length) cubic-bezier(.16,1,.3,1) var(--delay)', transformOrigin: 'calc(var(--circle-size) / 2) calc(var(--circle-size) / 2)' } as React.CSSProperties} />
        )}
        <circle cx="50" cy="50" r="45" strokeWidth="9" strokeDashoffset="0" strokeLinecap="round" strokeLinejoin="round"
          style={{ stroke: gaugePrimaryColor, '--stroke-percent': currentPercent, strokeDasharray: 'calc(var(--stroke-percent) * var(--percent-to-px)) var(--circumference)', transition: 'var(--transition-length) cubic-bezier(.16,1,.3,1) var(--delay)', transitionProperty: 'stroke-dasharray,transform', transform: 'rotate(calc(-90deg + var(--gap-percent) * var(--offset-factor) * var(--percent-to-deg)))', transformOrigin: 'calc(var(--circle-size) / 2) calc(var(--circle-size) / 2)' } as React.CSSProperties} />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  )
}
