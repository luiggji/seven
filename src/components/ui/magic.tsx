// Componentes adaptados do Magic UI (magicui.design): Animated List, iPhone e Flickering Grid.
import React, { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'

/* Animated List: os itens entram um a um, o mais novo em cima. Recomeça quando chega ao fim. */
export function AnimatedList({ children, delay = 1400, className = '', loop = true }: { children: ReactNode; delay?: number; className?: string; loop?: boolean }) {
  const all = useMemo(() => React.Children.toArray(children), [children])
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-10%' })
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!inView) return
    const t = setTimeout(() => setI(x => (x < all.length - 1 ? x + 1 : loop ? 0 : x)), i < all.length - 1 ? delay : delay * 2.4)
    return () => clearTimeout(t)
  }, [i, inView, all.length, delay, loop])
  const show = all.slice(0, i + 1).reverse()
  return (
    <div ref={ref} className={`flex flex-col items-stretch gap-2.5 ${className}`}>
      <AnimatePresence initial={false}>
        {show.map(it => (
          <motion.div key={(it as React.ReactElement).key} layout initial={{ scale: 0.6, opacity: 0, y: -10 }} animate={{ scale: 1, opacity: 1, y: 0, originY: 0 }} exit={{ scale: 0.8, opacity: 0 }} transition={{ type: 'spring', stiffness: 350, damping: 40 }}>
            {it}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

/* iPhone: a moldura do Magic UI, em tom escuro, com a tela livre para qualquer conteúdo */
const PW = 433, PH = 882, SX = 21.25, SY = 19.25, SW = 389.5, SHH = 843.5, SR = 55.75
export function Iphone({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <div className={`relative inline-block w-full align-middle leading-none ${className}`} style={{ aspectRatio: `${PW}/${PH}` }}>
      <div className="absolute z-0 overflow-hidden" style={{ left: `${(SX / PW) * 100}%`, top: `${(SY / PH) * 100}%`, width: `${(SW / PW) * 100}%`, height: `${(SHH / PH) * 100}%`, borderRadius: `${(SR / SW) * 100}% / ${(SR / SHH) * 100}%` }}>
        {children}
      </div>
      <svg viewBox={`0 0 ${PW} ${PH}`} fill="none" className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <mask id="ip-punch" maskUnits="userSpaceOnUse"><rect x="0" y="0" width={PW} height={PH} fill="white" /><rect x={SX} y={SY} width={SW} height={SHH} rx={SR} ry={SR} fill="black" /></mask>
          <linearGradient id="ip-rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4A4560" /><stop offset=".5" stopColor="#2A2638" /><stop offset="1" stopColor="#55507A" /></linearGradient>
        </defs>
        <g mask="url(#ip-punch)">
          <path d="M2 73C2 32.6832 34.6832 0 75 0H357C397.317 0 430 32.6832 430 73V809C430 849.317 397.317 882 357 882H75C34.6832 882 2 849.317 2 809V73Z" fill="url(#ip-rim)" />
          <path d="M0 171C0 170.448 0.447715 170 1 170H3V204H1C0.447715 204 0 203.552 0 203V171Z" fill="#3A3550" />
          <path d="M1 234C1 233.448 1.44772 233 2 233H3.5V300H2C1.44772 300 1 299.552 1 299V234Z" fill="#3A3550" />
          <path d="M430 279H432C432.552 279 433 279.448 433 280V384C433 384.552 432.552 385 432 385H430V279Z" fill="#3A3550" />
          <path d="M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 846.66 6 808V74Z" fill="#0B0A14" />
        </g>
        <path d="M154 48.5C154 38.2827 162.283 30 172.5 30H259.5C269.717 30 278 38.2827 278 48.5C278 58.7173 269.717 67 259.5 67H172.5C162.283 67 154 58.7173 154 48.5Z" fill="#05050A" />
      </svg>
    </div>
  )
}

/* Flickering Grid: quadradinhos que acendem e apagam devagar */
export function FlickeringGrid({ square = 4, gap = 6, chance = 0.25, color = '#B9A3FF', maxOpacity = 0.28, className = '' }: { square?: number; gap?: number; chance?: number; color?: string; maxOpacity?: number; className?: string }) {
  const host = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = host.current, c = cv.current, ctx = c?.getContext('2d')
    if (!el || !c || !ctx) return
    const rgb = (() => { const t = document.createElement('canvas').getContext('2d')!; t.fillStyle = color; t.fillRect(0, 0, 1, 1); const [r, g, b] = t.getImageData(0, 0, 1, 1).data; return `rgba(${r},${g},${b},` })()
    let cols = 0, rows = 0, sq = new Float32Array(0), dpr = 1, raf = 0, last = 0, vis = false
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const setup = () => {
      dpr = Math.min(2, devicePixelRatio || 1); const w = el.clientWidth, h = el.clientHeight
      c.width = w * dpr; c.height = h * dpr; c.style.width = `${w}px`; c.style.height = `${h}px`
      cols = Math.ceil(w / (square + gap)); rows = Math.ceil(h / (square + gap)); sq = new Float32Array(cols * rows).map(() => Math.random() * maxOpacity)
      draw()
    }
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height)
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { ctx.fillStyle = `${rgb}${sq[i * rows + j]})`; ctx.fillRect(i * (square + gap) * dpr, j * (square + gap) * dpr, square * dpr, square * dpr) }
    }
    const tick = (t: number) => {
      const dt = Math.min(0.1, (t - last) / 1000); last = t
      for (let i = 0; i < sq.length; i++) if (Math.random() < chance * dt) sq[i] = Math.random() * maxOpacity
      draw(); if (vis) raf = requestAnimationFrame(tick)
    }
    setup()
    const ro = new ResizeObserver(setup); ro.observe(el)
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting && !rm; if (vis) { last = performance.now(); raf = requestAnimationFrame(tick) } else cancelAnimationFrame(raf) }); io.observe(el)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [square, gap, chance, color, maxOpacity])
  return <div ref={host} className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true"><canvas ref={cv} /></div>
}
