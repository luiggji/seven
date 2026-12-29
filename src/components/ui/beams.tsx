import { useEffect, useId, useRef, useState, type RefObject } from 'react'
import { motion, useReducedMotion } from 'motion/react'

// Feixe entre dois elementos, no espírito do Animated Beam do Magic UI, refeito para parecer um cabo:
// sai da borda de um elemento e entra na borda do outro (nunca passa por baixo dos cartões), tem um trilho discreto
// e cometas de luz que correm pelo caminho.
// Os cometas andam por offset-path (barato, sem filtro de desfoque redesenhando o SVG a cada quadro) e todos seguem o
// mesmo relógio da página: feixes com o mesmo ciclo ficam em sincronia, então uma sequência (fontes → núcleo → peça)
// nunca se desencontra nem trava no meio.
type Side = 'auto' | 'center' | 'left' | 'right' | 'top' | 'bottom'
type P = {
  container: RefObject<HTMLElement | null>; from: RefObject<HTMLElement | null>; to: RefObject<HTMLElement | null>
  curvature?: number; reverse?: boolean; duration?: number; delay?: number; repeatDelay?: number
  c1?: string; c2?: string; width?: number; dim?: boolean; active?: boolean; hot?: boolean
  fromSide?: Side; toSide?: Side; dots?: boolean; fromDy?: number; toDy?: number; rail?: number
  count?: number            // cometas por ciclo, espaçados por igual (2 ou 3 com repeatDelay 0 viram um fluxo contínuo)
  ease?: 'smooth' | 'linear'
  tail?: number             // comprimento do cometa, em px
}
const pt = (r: DOMRect, c: DOMRect, s: Exclude<Side, 'auto'>) => {
  const x = r.left - c.left, y = r.top - c.top
  if (s === 'left') return [x, y + r.height / 2]
  if (s === 'right') return [x + r.width, y + r.height / 2]
  if (s === 'top') return [x + r.width / 2, y]
  if (s === 'bottom') return [x + r.width / 2, y + r.height]
  return [x + r.width / 2, y + r.height / 2]
}
export function AnimatedBeam({ container, from, to, curvature = 0, reverse = false, duration = 3.2, delay = 0, repeatDelay = 0.6, c1 = '#7C5CFF', c2 = '#C9B8FF', width = 1.6, dim = false, active = true, hot = false, fromSide = 'auto', toSide = 'auto', dots = true, fromDy = 0, toDy = 0, rail = 0.13, count = 1, ease = 'smooth', tail = 34 }: P) {
  const id = useId().replace(/:/g, '')
  const rm = useReducedMotion()
  const [g, setG] = useState({ d: '', w: 0, h: 0, a: [0, 0], b: [0, 0] })
  const [vis, setVis] = useState(false)
  const comets = useRef<(HTMLSpanElement | null)[]>([])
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
      const f = (v: number) => Math.round(v * 10) / 10
      let d: string
      if (curvature) d = `M ${f(sx)},${f(sy)} Q ${f((sx + ex) / 2)},${f((sy + ey) / 2 - curvature)} ${f(ex)},${f(ey)}`
      else if (horiz) { const k = Math.max(24, Math.abs(ex - sx) * 0.5); const sgn = ex > sx ? 1 : -1; d = `M ${f(sx)},${f(sy)} C ${f(sx + k * sgn)},${f(sy)} ${f(ex - k * sgn)},${f(ey)} ${f(ex)},${f(ey)}` }
      else { const k = Math.max(24, Math.abs(ey - sy) * 0.5); const sgn = ey > sy ? 1 : -1; d = `M ${f(sx)},${f(sy)} C ${f(sx)},${f(sy + k * sgn)} ${f(ex)},${f(ey - k * sgn)} ${f(ex)},${f(ey)}` }
      setG(o => (o.d === d && o.w === r.width && o.h === r.height ? o : { d, w: r.width, h: r.height, a: [sx, sy], b: [ex, ey] }))
    }
    calc()
    const ro = new ResizeObserver(calc)
    if (container.current) ro.observe(container.current)
    if (from.current) ro.observe(from.current)
    if (to.current) ro.observe(to.current)
    addEventListener('resize', calc)
    // fontes que chegam depois mudam a largura dos textos: recalcula quando terminam de carregar
    document.fonts?.ready.then(calc).catch(() => {})
    return () => { ro.disconnect(); removeEventListener('resize', calc) }
  }, [container, from, to, curvature, fromSide, toSide, fromDy, toDy])
  // só anima o que está na tela
  useEffect(() => {
    const c = container.current
    if (!c) return
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { rootMargin: '120px' })
    io.observe(c)
    return () => io.disconnect()
  }, [container])
  const run = active && !rm && vis && !!g.d
  const cycle = Math.max(0.2, duration + repeatDelay)
  useEffect(() => {
    if (!run) return
    const frac = Math.min(1, duration / cycle)
    const [d0, d1] = reverse ? ['100%', '0%'] : ['0%', '100%']
    const easing = ease === 'linear' ? 'linear' : 'cubic-bezier(.32,.08,.32,1)'
    const fin = Math.min(0.12, frac * 0.18)
    const kf: Keyframe[] = [
      { offsetDistance: d0, opacity: 0, offset: 0, easing },
      { opacity: 1, offset: fin },
      { opacity: 1, offset: Math.max(fin, frac - fin) },
      { offsetDistance: d1, opacity: 0, offset: frac },
      ...(frac < 1 ? [{ offsetDistance: d1, opacity: 0, offset: 1 } as Keyframe] : []),
    ]
    const anims = comets.current.slice(0, count).filter((el): el is HTMLSpanElement => !!el).map((el, k) => {
      const a = el.animate(kf, { duration: cycle * 1000, iterations: Infinity, fill: 'both' })
      // o mesmo relógio para todos: quem tem o mesmo ciclo anda junto, não importa quando apareceu
      a.startTime = (delay + (k * cycle) / count) * 1000
      return a
    })
    return () => anims.forEach(a => a.cancel())
  }, [run, g.d, duration, cycle, delay, reverse, count, ease])
  const head = reverse ? c1 : c2, body = reverse ? c2 : c1
  return (
    <>
      <svg aria-hidden="true" width={g.w} height={g.h} viewBox={`0 0 ${g.w} ${g.h}`} className="pointer-events-none absolute left-0 top-0 overflow-visible transition-opacity duration-500" style={{ opacity: dim ? 0.22 : 1 }}>
        <defs>
          <linearGradient id={`g${id}`} gradientUnits="userSpaceOnUse" x1={g.a[0]} y1={g.a[1]} x2={g.b[0]} y2={g.b[1]}>
            <stop offset="0" stopColor={reverse ? c2 : c1} /><stop offset="1" stopColor={reverse ? c1 : c2} />
          </linearGradient>
        </defs>
        {/* trilho */}
        <path d={g.d} fill="none" stroke="currentColor" strokeOpacity={hot ? rail * 1.8 : rail} strokeWidth={width} strokeLinecap="round" className="transition-[stroke-opacity] duration-500" />
        {/* aceso: o cabo se desenha do começo ao fim quando fica ativo, bem de leve */}
        {hot && g.d && <motion.path key={g.d.length} d={g.d} fill="none" stroke={`url(#g${id})`} strokeOpacity={0.42} strokeWidth={width} strokeLinecap="round" initial={{ pathLength: rm ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />}
        {rm && active && <path d={g.d} fill="none" stroke={`url(#g${id})`} strokeOpacity={0.55} strokeWidth={width} strokeLinecap="round" />}
        {/* encaixes nas pontas */}
        {dots && g.d && [g.a, g.b].map(([x, y], j) => (
          <g key={j}>
            <circle cx={x} cy={y} r={4.2} fill="var(--dot-bg, #0B0A16)" stroke={j ? c2 : c1} strokeOpacity={0.7} strokeWidth={1.2} />
            <circle cx={x} cy={y} r={1.6} fill={j ? c2 : c1} />
          </g>
        ))}
      </svg>
      {/* os cometas */}
      {run && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible" style={{ opacity: dim ? 0.3 : 1 }}>
          {Array.from({ length: count }, (_, k) => (
            <span key={k} ref={el => { comets.current[k] = el }} className="absolute left-0 top-0 rounded-full opacity-0"
              style={{
                width: tail, height: Math.max(2, width * 1.6), offsetPath: `path('${g.d}')`, offsetRotate: reverse ? 'reverse' : 'auto', offsetAnchor: '100% 50%',
                background: `radial-gradient(circle at calc(100% - ${Math.max(1.5, width)}px) 50%, #fff 0 ${Math.max(1, width * 0.7)}px, transparent ${Math.max(2, width * 1.3)}px), linear-gradient(90deg, transparent, ${body} 55%, ${head})`,
                boxShadow: `0 0 ${6 + width * 3}px ${width * 0.4}px color-mix(in srgb, ${head} 55%, transparent)`,
                willChange: 'offset-distance, opacity',
              }} />
          ))}
        </span>
      )}
    </>
  )
}
