import { useEffect, useId, useState, type RefObject } from 'react'
import { motion, useReducedMotion } from 'motion/react'

// Feixe entre dois elementos, no espírito do Animated Beam do Magic UI, refeito para parecer um cabo:
// sai da borda de um elemento e entra na borda do outro (nunca passa por baixo dos cartões),
// tem um trilho discreto, um pulso de luz que percorre o caminho todo e um brilho borrado por baixo.
type Side = 'auto' | 'center' | 'left' | 'right' | 'top' | 'bottom'
type P = {
  container: RefObject<HTMLElement | null>; from: RefObject<HTMLElement | null>; to: RefObject<HTMLElement | null>
  curvature?: number; reverse?: boolean; duration?: number; delay?: number; repeatDelay?: number
  c1?: string; c2?: string; width?: number; dim?: boolean; active?: boolean; hot?: boolean
  fromSide?: Side; toSide?: Side; dots?: boolean; fromDy?: number; toDy?: number; rail?: number
}
const pt = (r: DOMRect, c: DOMRect, s: Exclude<Side, 'auto'>) => {
  const x = r.left - c.left, y = r.top - c.top
  if (s === 'left') return [x, y + r.height / 2]
  if (s === 'right') return [x + r.width, y + r.height / 2]
  if (s === 'top') return [x + r.width / 2, y]
  if (s === 'bottom') return [x + r.width / 2, y + r.height]
  return [x + r.width / 2, y + r.height / 2]
}
export function AnimatedBeam({ container, from, to, curvature = 0, reverse = false, duration = 3.2, delay = 0, repeatDelay = 0.6, c1 = '#7C5CFF', c2 = '#C9B8FF', width = 1.6, dim = false, active = true, hot = false, fromSide = 'auto', toSide = 'auto', dots = true, fromDy = 0, toDy = 0, rail = 0.13 }: P) {
  const id = useId().replace(/:/g, '')
  const rm = useReducedMotion()
  const [g, setG] = useState({ d: '', w: 0, h: 0, a: [0, 0], b: [0, 0] })
  useEffect(() => {
    const calc = () => {
      const c = container.current, A = from.current, B = to.current
      if (!c || !A || !B) return
      const r = c.getBoundingClientRect(), ra = A.getBoundingClientRect(), rb = B.getBoundingClientRect()
      const horiz = Math.abs((ra.left + ra.width / 2) - (rb.left + rb.width / 2)) >= Math.abs((ra.top + ra.height / 2) - (rb.top + rb.height / 2))
      const aS = fromSide !== 'auto' ? fromSide : horiz ? (ra.left < rb.left ? 'right' : 'left') : (ra.top < rb.top ? 'bottom' : 'top')
      const bS = toSide !== 'auto' ? toSide : horiz ? (ra.left < rb.left ? 'left' : 'right') : (ra.top < rb.top ? 'top' : 'bottom')
      const [sx, sy0] = pt(ra, r, aS), [ex, ey0] = pt(rb, r, bS)
      const sy = sy0 + fromDy, ey = ey0 + toDy
      let d: string
      if (curvature) d = `M ${sx},${sy} Q ${(sx + ex) / 2},${(sy + ey) / 2 - curvature} ${ex},${ey}`
      else if (horiz) { const k = Math.max(24, Math.abs(ex - sx) * 0.5); const sgn = ex > sx ? 1 : -1; d = `M ${sx},${sy} C ${sx + k * sgn},${sy} ${ex - k * sgn},${ey} ${ex},${ey}` }
      else { const k = Math.max(24, Math.abs(ey - sy) * 0.5); const sgn = ey > sy ? 1 : -1; d = `M ${sx},${sy} C ${sx},${sy + k * sgn} ${ex},${ey - k * sgn} ${ex},${ey}` }
      setG({ d, w: r.width, h: r.height, a: [sx, sy], b: [ex, ey] })
    }
    calc()
    const ro = new ResizeObserver(calc)
    if (container.current) ro.observe(container.current)
    if (from.current) ro.observe(from.current)
    if (to.current) ro.observe(to.current)
    addEventListener('resize', calc)
    return () => { ro.disconnect(); removeEventListener('resize', calc) }
  }, [container, from, to, curvature, fromSide, toSide, fromDy, toDy])
  const run = active && !rm
  const off = reverse ? [-0.22, 1] : [1, -0.22]
  return (
    <svg aria-hidden="true" width={g.w} height={g.h} viewBox={`0 0 ${g.w} ${g.h}`} className="pointer-events-none absolute left-0 top-0 overflow-visible transition-opacity duration-500" style={{ opacity: dim ? 0.22 : 1 }}>
      <defs>
        <linearGradient id={`g${id}`} gradientUnits="userSpaceOnUse" x1={g.a[0]} y1={g.a[1]} x2={g.b[0]} y2={g.b[1]}>
          <stop offset="0" stopColor={reverse ? c2 : c1} /><stop offset="1" stopColor={reverse ? c1 : c2} />
        </linearGradient>
        <filter id={`f${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2" /></filter>
      </defs>
      {/* trilho */}
      <path d={g.d} fill="none" stroke="currentColor" strokeOpacity={hot ? rail * 2 : rail} strokeWidth={width} strokeLinecap="round" className="transition-[stroke-opacity] duration-500" />
      {/* aceso: o cabo se desenha do começo ao fim quando fica ativo */}
      {hot && g.d && <motion.path key={g.d.length} d={g.d} fill="none" stroke={`url(#g${id})`} strokeOpacity={0.7} strokeWidth={width} strokeLinecap="round" initial={{ pathLength: rm ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} />}
      {/* pulso: brilho borrado + núcleo */}
      {run && g.d && (
        <>
          <motion.path d={g.d} fill="none" stroke={`url(#g${id})`} strokeWidth={width * 5} strokeLinecap="round" pathLength={1} strokeDasharray="0.2 1.2" filter={`url(#f${id})`} opacity={0.75}
            initial={{ strokeDashoffset: off[0] }} animate={{ strokeDashoffset: off[1] }} transition={{ duration, delay, repeat: Infinity, repeatDelay, ease: [0.45, 0, 0.25, 1] }} />
          <motion.path d={g.d} fill="none" stroke={`url(#g${id})`} strokeWidth={width * 1.4} strokeLinecap="round" pathLength={1} strokeDasharray="0.16 1.2"
            initial={{ strokeDashoffset: off[0] }} animate={{ strokeDashoffset: off[1] }} transition={{ duration, delay, repeat: Infinity, repeatDelay, ease: [0.45, 0, 0.25, 1] }} />
        </>
      )}
      {rm && active && <path d={g.d} fill="none" stroke={`url(#g${id})`} strokeOpacity={0.6} strokeWidth={width} strokeLinecap="round" />}
      {/* encaixes nas pontas */}
      {dots && g.d && [g.a, g.b].map(([x, y], j) => (
        <g key={j}>
          <circle cx={x} cy={y} r={4.2} fill="var(--dot-bg, #0B0A16)" stroke={j ? c2 : c1} strokeOpacity={0.7} strokeWidth={1.2} />
          <circle cx={x} cy={y} r={1.6} fill={j ? c2 : c1} />
        </g>
      ))}
    </svg>
  )
}
