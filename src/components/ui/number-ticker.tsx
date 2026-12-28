// Magic UI · Number Ticker (via MCP @magicuidesign/mcp), formato pt-BR
import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react'
import { useInView, useMotionValue, useSpring } from 'motion/react'
import { cn } from '@/components/ui/lib'

interface NumberTickerProps extends ComponentPropsWithoutRef<'span'> {
  value: number; startValue?: number; delay?: number; decimalPlaces?: number
}
export function NumberTicker({ value, startValue = 0, delay = 0, className, decimalPlaces = 0, ...props }: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(startValue)
  const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 })
  const isInView = useInView(ref, { once: true, margin: '0px' })
  useEffect(() => {
    if (!isInView) return
    const t = setTimeout(() => motionValue.set(value), delay * 1000)
    return () => clearTimeout(t)
  }, [motionValue, isInView, delay, value])
  useEffect(() => springValue.on('change', latest => {
    if (ref.current) ref.current.textContent = Intl.NumberFormat('pt-BR', { minimumFractionDigits: decimalPlaces, maximumFractionDigits: decimalPlaces }).format(Number(latest.toFixed(decimalPlaces)))
  }), [springValue, decimalPlaces])
  return <span ref={ref} className={cn('inline-block tabular-nums', className)} {...props}>{startValue}</span>
}
