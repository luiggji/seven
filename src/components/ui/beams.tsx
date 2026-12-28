import { useEffect, useId, useState, type RefObject } from 'react'
import { motion } from 'motion/react'

// Feixe animado entre dois elementos (no espírito do Animated Beam do Magic UI):
// uma linha curva fixa e um brilho que corre por ela.
type P = {
  container: RefObject<HTMLElement | null>; from: RefObject<HTMLElement | null>; to: RefObject<HTMLElement | null>
  curvature?: number; reverse?: boolean; duration?: number; delay?: number
  c1?: string; c2?: string; width?: number; dim?: boolean; active?: boolean
}
export function AnimatedBeam({ container, from, to, curvature = 0, reverse = false, duration = 4, delay = 0, c1 = '#7C5CFF', c2 = '#C9B8FF', width = 2, dim = false, active = true }: P) {
  const id = useId().replace(/:/g, '')
  const [d, setD] = useState(''), [box, setBox] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const calc = () => {
      const c = container.current, a = from.current, b = to.current
      if (!c || !a || !b) return
      const r = c.getBoundingClientRect(), ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect()
      const sx = ra.left - r.left + ra.width / 2, sy = ra.top - r.top + ra.height / 2
      const ex = rb.left - r.left + rb.width / 2, ey = rb.top - r.top + rb.height / 2
      setBox({ w: r.width, h: r.height })
      setD(`M ${sx},${sy} Q ${(sx + ex) / 2},${(sy + ey) / 2 - curvature} ${ex},${ey}`)
    }
    calc()
    const ro = new ResizeObserver(calc)
    if (container.current) ro.observe(container.current)
    addEventListener('resize', calc)
    return () => { ro.disconnect(); removeEventListener('resize', calc) }
  }, [container, from, to, curvature])
  const g = reverse ? { x1: ['90%', '-10%'], x2: ['100%', '0%'] } : { x1: ['10%', '110%'], x2: ['0%', '100%'] }
  return (
    <svg aria-hidden="true" width={box.w} height={box.h} viewBox={`0 0 ${box.w} ${box.h}`} className="pointer-events-none absolute left-0 top-0 transition-opacity duration-500" style={{ opacity: dim ? 0.25 : 1 }}>
      <path d={d} fill="none" stroke="currentColor" strokeOpacity={0.14} strokeWidth={width} strokeLinecap="round" />
      {active && (
        <path d={d} fill="none" stroke={`url(#${id})`} strokeWidth={width} strokeLinecap="round" />
      )}
      <defs>
        <motion.linearGradient id={id} gradientUnits="userSpaceOnUse" initial={{ x1: '0%', x2: '0%', y1: '0%', y2: '0%' }}
          animate={{ x1: g.x1, x2: g.x2, y1: ['0%', '0%'], y2: ['0%', '0%'] }} transition={{ delay, duration, ease: [0.16, 1, 0.3, 1], repeat: Infinity, repeatDelay: 0 }}>
          <stop stopColor={c1} stopOpacity="0" />
          <stop stopColor={c1} />
          <stop offset="32.5%" stopColor={c2} />
          <stop offset="100%" stopColor={c2} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  )
}
