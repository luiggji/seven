import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { BookOpenCheck, Check, FileText, ListChecks, ScrollText, Stamp } from 'lucide-react'

// Herói da Tecnologia: o chip de vidro do Estagiário de IA trabalhando como uma placa de automação.
// Os três insumos do escritório mandam um sinal para o chip, o 7 no núcleo acende, e três minutas saem,
// uma de cada vez, até ficarem prontas para revisar. O conjunto inclina de leve com o mouse.
const MARK: [number, number][][] = [[[3, 69], [51, 15], [198, 3], [136, 48]], [[56, 124], [136, 50], [131, 124], [53, 198]], [[136, 48], [198, 4], [177, 79], [131, 124]]]
const K = 88, CX = 300, CY = 262
const ISO = `matrix(${0.707 * K} ${0.41 * K} ${-0.707 * K} ${0.41 * K} ${CX} ${CY})`
const IN = [
  { I: BookOpenCheck, t: 'Seus modelos', d: 'as peças que já deram certo', y: 22 },
  { I: ListChecks, t: 'Seu método', d: 'checklist e jeito de escrever', y: 50 },
  { I: Stamp, t: 'Seu timbrado', d: 'logo, endereço e OAB', y: 78 },
]
const OUT = [
  { I: FileText, t: 'Petição inicial', d: 'Ação de alimentos', y: 22 },
  { I: ScrollText, t: 'Contestação', d: 'Ação de cobrança', y: 50 },
  { I: FileText, t: 'Contrato de honorários', d: 'Família e Sucessões', y: 78 },
]
const PIN = ['M150 119 H192 L246 226', 'M150 270 H204', 'M150 421 H192 L246 300']
const POUT = ['M354 226 L408 119 H450', 'M396 270 H450', 'M354 300 L408 421 H450']
const CYCLE = 6.6, DUR = 0.95
const sIn = (i: number) => 0.25 + i * 0.28, sOut = (j: number) => 2.45 + j * 0.55
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const io = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2)

export function TecHero({ className = '' }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const flows = useRef<(SVGPathElement | null)[]>([]), glows = useRef<(SVGPathElement | null)[]>([])
  const nIn = useRef<(HTMLDivElement | null)[]>([]), nOut = useRef<(HTMLDivElement | null)[]>([]), bars = useRef<(HTMLSpanElement | null)[]>([])
  const core = useRef<SVGGElement>(null), ring = useRef<SVGEllipseElement>(null)
  const rx = useMotionValue(0), ry = useMotionValue(0), srx = useSpring(rx, { stiffness: 80, damping: 18 }), sry = useSpring(ry, { stiffness: 80, damping: 18 })

  useEffect(() => {
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0, vis = true, t0 = performance.now()
    const el = wrap.current
    const ob = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(tick) }); if (el) ob.observe(el)
    const set = (k: number, p: number) => { const o = p > 0 && p < 1 ? '1' : '0', off = String(1.2 - p * 1.4); [flows.current[k], glows.current[k]].forEach((f, z) => { if (f) { f.style.strokeDashoffset = off; f.style.opacity = o === '1' ? (z ? '.7' : '1') : '0' } }) }
    function tick(now: number) {
      raf = 0
      const t = rm ? 4.6 : ((now - t0) / 1000) % CYCLE
      // entradas: o sinal sai do insumo e entra no chip
      for (let i = 0; i < 3; i++) {
        const p = io(clamp((t - sIn(i)) / DUR))
        set(i, p)
        const n = nIn.current[i]; if (n) n.dataset.on = t > sIn(i) - 0.15 && t < sIn(i) + DUR + 0.2 ? '1' : '0'
      }
      // o núcleo carrega quando os três sinais chegam
      const ch = clamp(Math.sin(clamp((t - 1.5) / 1.3) * Math.PI))
      if (core.current) core.current.style.opacity = String(0.25 + ch * 0.75)
      if (ring.current) { const k = clamp((t - 1.6) / 1.2); ring.current.style.opacity = String(k > 0 && k < 1 ? (1 - k) * 0.8 : 0); ring.current.style.transform = `scale(${1 + k * 1.6})` }
      // saídas: uma minuta de cada vez, até ficar pronta
      for (let j = 0; j < 3; j++) {
        const p = io(clamp((t - sOut(j)) / DUR)); set(3 + j, p)
        const arr = sOut(j) + DUR * 0.85, w = clamp((t - arr) / 0.9), n = nOut.current[j]
        if (n) n.dataset.on = t > arr && t < CYCLE - 0.35 ? (w >= 1 ? '2' : '1') : '0'
        const b = bars.current[j]; if (b) b.style.transform = `scaleX(${t > arr ? w : 0})`
      }
      if (vis && !rm) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const move = (e: PointerEvent) => { const r = el?.getBoundingClientRect(); if (!r) return; rx.set(((e.clientY - r.top) / r.height - 0.5) * -7); ry.set(((e.clientX - r.left) / r.width - 0.5) * 9) }
    addEventListener('pointermove', move, { passive: true })
    return () => { cancelAnimationFrame(raf); ob.disconnect(); removeEventListener('pointermove', move) }
  }, [rx, ry])

  const node = (x: typeof IN[number], j: number, out: boolean) => (
    <div key={x.t} ref={el => { (out ? nOut : nIn).current[j] = el }} data-on="0"
      className={`th-node group/n absolute w-[15%] -translate-y-1/2 sm:w-[27%] ${out ? 'right-0' : 'left-0'}`} style={{ top: `${x.y}%` }}>
      <div className="th-card relative overflow-hidden rounded-[14px] border border-white/10 bg-[#141030]/80 p-1.5 backdrop-blur-md sm:rounded-[16px] sm:p-2.5 md:p-3">
        <div className="flex items-center justify-center gap-2.5 sm:justify-start">
          <span className="th-ico grid size-8 shrink-0 place-items-center rounded-[10px] bg-white/[.06] text-white/60 md:size-9"><x.I className="size-4" /></span>
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate text-[11.5px] font-medium leading-tight text-white md:text-[13px]">{x.t}</span>
            <span className="hidden truncate text-[11px] leading-tight text-white/45 sm:block">{x.d}</span>
          </span>
        </div>
        {out && (
          <div className="mt-2.5 hidden items-center gap-2 sm:flex">
            <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/10"><span ref={el => { bars.current[j] = el }} className="absolute inset-0 origin-left rounded-full bg-[#B9A3FF]" style={{ transform: 'scaleX(0)' }} /></span>
            <span className="th-ok grid size-4 place-items-center rounded-full bg-[#B9A3FF] text-[#141030]"><Check className="size-2.5" strokeWidth={3} /></span>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className={`relative ${className}`} style={{ perspective: 1400 }}>
      <motion.div ref={wrap} style={{ rotateX: srx, rotateY: sry }} className="relative mx-auto aspect-[600/540] w-full max-w-[680px] [transform-style:preserve-3d]">
        <svg viewBox="0 0 600 540" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
          <defs>
            <radialGradient id="th-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#8B6BFF" stopOpacity=".55" /><stop offset="1" stopColor="#8B6BFF" stopOpacity="0" /></radialGradient>
            <linearGradient id="th-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#C9B8FF" stopOpacity=".95" /><stop offset=".5" stopColor="#7C5CFF" stopOpacity=".9" /><stop offset="1" stopColor="#4A32C8" stopOpacity=".95" /></linearGradient>
            <linearGradient id="th-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5B3FE0" /><stop offset="1" stopColor="#24195C" /></linearGradient>
            <linearGradient id="th-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B2B92" /><stop offset="1" stopColor="#151038" /></linearGradient>
            <linearGradient id="th-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B9A3FF" stopOpacity="0" /><stop offset=".5" stopColor="#B9A3FF" stopOpacity=".16" /><stop offset="1" stopColor="#B9A3FF" stopOpacity="0" /></linearGradient>
            <filter id="th-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
          </defs>
          {/* piso isométrico */}
          <g transform={ISO} opacity=".9">
            {Array.from({ length: 9 }, (_, k) => -2.4 + k * 0.6).map(v => (
              <g key={v} stroke="url(#th-floor)" strokeWidth=".008" fill="none"><path d={`M${v} -2.6 V2.6`} /><path d={`M-2.6 ${v} H2.6`} /></g>
            ))}
          </g>
          <ellipse cx={CX} cy={CY + 6} rx="230" ry="150" fill="url(#th-glow)" />
          {/* trilhas */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {[...PIN, ...POUT].map((d, i) => <path key={'r' + i} d={d} stroke="rgba(201,184,255,.22)" strokeWidth="1.6" />)}
            {[...PIN, ...POUT].map((d, i) => (
              <g key={'f' + i}>
                <path ref={el => { glows.current[i] = el }} d={d} stroke="#B9A3FF" strokeWidth="7" pathLength={1} strokeDasharray=".2 1.2" filter="url(#th-blur)" style={{ strokeDashoffset: 1.2, opacity: 0 }} />
                <path ref={el => { flows.current[i] = el }} d={d} stroke="#F1ECFF" strokeWidth="2.2" pathLength={1} strokeDasharray=".16 1.2" style={{ strokeDashoffset: 1.2, opacity: 0 }} />
              </g>
            ))}
          </g>
          {/* o chip */}
          <g>
            <ellipse cx={CX} cy={CY + 74} rx="150" ry="32" fill="#05030F" opacity=".5" />
            <polygon points={`${CX - 1.414 * K * 0.92},${CY} ${CX},${CY + 0.82 * K * 0.92} ${CX},${CY + 0.82 * K * 0.92 + 18} ${CX - 1.414 * K * 0.92},${CY + 18}`} fill="url(#th-l)" />
            <polygon points={`${CX + 1.414 * K * 0.92},${CY} ${CX},${CY + 0.82 * K * 0.92} ${CX},${CY + 0.82 * K * 0.92 + 18} ${CX + 1.414 * K * 0.92},${CY + 18}`} fill="url(#th-r)" />
            <g transform={ISO}>
              {[-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].map(p => <g key={p}><rect x={p - 0.05} y={-1.12} width=".1" height=".16" rx=".02" fill="#C9B8FF" opacity=".8" /><rect x={-1.12} y={p - 0.05} width=".16" height=".1" rx=".02" fill="#C9B8FF" opacity=".8" /></g>)}
              <rect x="-.92" y="-.92" width="1.84" height="1.84" rx=".14" fill="url(#th-top)" stroke="rgba(230,220,255,.75)" strokeWidth=".02" />
              <rect x="-.6" y="-.6" width="1.2" height="1.2" rx=".08" fill="#1A1440" opacity=".6" stroke="rgba(230,220,255,.5)" strokeWidth=".015" />
              <ellipse ref={ring} cx="0" cy="0" rx=".62" ry=".62" fill="none" stroke="#E6DCFF" strokeWidth=".02" style={{ opacity: 0, transformBox: 'fill-box', transformOrigin: 'center' }} />
              <g transform="translate(-.42 -.42) scale(.0042)">{MARK.map((f, i) => <polygon key={i} points={f.map(q => q.join(',')).join(' ')} fill={['#C9B8FF', '#E6DCFF', '#FFFFFF'][i]} />)}</g>
              <g ref={core} style={{ opacity: 0.25 }}><rect x="-.6" y="-.6" width="1.2" height="1.2" rx=".08" fill="#B9A3FF" opacity=".28" filter="url(#th-blur)" /></g>
              <path d="M-.92 -.92 L.92 -.92 L-.2 .2 Z" fill="#fff" opacity=".1" />
            </g>
          </g>
        </svg>
        {IN.map((x, j) => node(x, j, false))}
        {OUT.map((x, j) => node(x, j, true))}
      </motion.div>
    </div>
  )
}
