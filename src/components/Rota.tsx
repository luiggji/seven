import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { EASE } from '@/components/ui/kit'
import { FrontArt } from '@/components/fronts'
import type { Door } from '@/data/quiz'

// Por onde começar, como uma rota. Você escolhe o momento do escritório; uma luz sai de onde ele trava hoje
// e percorre o caminho até o primeiro passo, depois o segundo e o terceiro. Cada parada acende quando a luz chega.
export type Passo = { f: Door; n: string; why: string; to: string }
export type Momento = { k: string; t: string; d: string; trava: string; passos: Passo[] }
const FNAME: Record<Door, string> = { ed: 'Educação', bx: '7Box', tc: 'Tecnologia', pr: 'Presença digital' }
const TINT: Record<Door, string> = { ed: '#9B5068', bx: '#3B4FC4', tc: '#6A4CF0', pr: '#5547D6' }
const DUR = 2.1
const AT = [0, 0.3, 0.64, 1] // em que ponto da rota cada parada acende

function Parada({ p, j, on }: { p: Passo; j: number; on: boolean }) {
  const big = j === 0
  return (
    <motion.div initial={{ opacity: 0, y: 14, scale: 0.97, filter: 'blur(6px)' }} animate={on ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : { opacity: 0.16, y: 8, scale: 0.97, filter: 'blur(2px)' }} transition={{ duration: 0.6, ease: EASE }}
      className={`relative ${big ? 'z-[2]' : 'z-[1]'}`}>
      <motion.a href={p.to} whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="group block overflow-hidden rounded-[24px] border border-line2 bg-card" style={{ boxShadow: on ? `0 30px 70px -36px ${TINT[p.f]}, var(--shadow)` : 'var(--shadow)' }}>
        <span className={`relative block overflow-hidden ${big ? 'aspect-[16/9]' : 'aspect-[16/8]'}`}><FrontArt k={p.f} small zoom={on} /></span>
        <span className={`block ${big ? 'p-6' : 'p-5'}`}>
          <span className="flex items-baseline justify-between gap-3 text-[13px]">
            <span className="text-acc">{['Comece por', 'Em seguida', 'Mais adiante'][j]}</span>
            <span className="text-mut">{FNAME[p.f]}</span>
          </span>
          <span className={`mt-1.5 block font-medium leading-[1.1] tracking-[-0.025em] text-ink ${big ? 'text-[25px]' : 'text-[18px]'}`}>{p.n}</span>
          <span className={`mt-2 block leading-snug text-ink2 ${big ? 'text-[15px]' : 'text-[13.5px]'}`}>{p.why}</span>
          {big
            ? <span className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-[var(--btn)] pl-5 pr-1.5 text-[14.5px] font-medium text-[var(--btn-ink)]">Ver como funciona<span className="grid size-8 place-items-center rounded-full bg-[var(--btn-ink)] text-[var(--btn)] transition-transform duration-500 group-hover:translate-x-0.5"><ArrowRight className="size-4" /></span></span>
            : <span className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-medium text-ink">Conhecer<ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>}
        </span>
      </motion.a>
    </motion.div>
  )
}

export function Rota({ itens, onRaioX }: { itens: Momento[]; onRaioX: () => void }) {
  const [i, setI] = useState(0)
  const m = itens[i]
  const rm = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null), origin = useRef<HTMLDivElement>(null)
  const stops = useRef<(HTMLDivElement | null)[]>([null, null, null])
  const pathRef = useRef<SVGPathElement>(null)
  const [geo, setGeo] = useState({ d: '', w: 0, h: 0 })
  const prog = useMotionValue(rm ? 1 : 0)
  const [lit, setLit] = useState(rm ? 3 : 0)
  const [dot, setDot] = useState({ x: -99, y: -99 })
  const halo = useTransform(prog, [0, 0.04, 0.96, 1], [0, 1, 1, 0.35])

  // a rota: da borda do "hoje" até cada parada, sempre entrando pela lateral do cartão
  useLayoutEffect(() => {
    const calc = () => {
      const s = stage.current, o = origin.current, [a, b, c] = stops.current
      if (!s || !o || !a || !b || !c) return
      const R = s.getBoundingClientRect(), rr = (e: HTMLElement) => { const q = e.getBoundingClientRect(); return { l: q.left - R.left, r: q.right - R.left, t: q.top - R.top, b: q.bottom - R.top, cy: q.top - R.top + q.height / 2 } }
      const O = rr(o), A = rr(a), B = rr(b), Cc = rr(c)
      const seg = (x1: number, y1: number, x2: number, y2: number) => { const k = Math.max(40, (x2 - x1) * 0.55); return `C ${x1 + k},${y1} ${x2 - k},${y2} ${x2},${y2}` }
      const ya = A.t + (A.b - A.t) * 0.42
      const d = [`M ${O.r},${O.cy}`, seg(O.r, O.cy, A.l, ya), `M ${A.r},${ya}`, seg(A.r, ya, B.l, B.cy), `M ${B.r},${B.cy}`, seg(B.r, B.cy, Cc.l, Cc.cy)].join(' ')
      setGeo({ d, w: R.width, h: R.height })
    }
    calc()
    const ro = new ResizeObserver(calc); if (stage.current) ro.observe(stage.current)
    return () => ro.disconnect()
  }, [i])

  // a luz percorre a rota toda vez que o momento muda
  useEffect(() => {
    if (rm) { prog.set(1); setLit(3); return }
    const c = animate(prog, 1, { duration: DUR, ease: [0.55, 0.05, 0.25, 1], delay: 0.15 })
    return () => c.stop()
  }, [i, rm, prog])
  useMotionValueEvent(prog, 'change', v => {
    const n = AT.filter(a => v >= a - 0.001).length - 1
    setLit(l => (n > l ? n : l))
    const p = pathRef.current; if (!p) return
    const L = p.getTotalLength(), pt = p.getPointAtLength(L * v)
    setDot({ x: pt.x, y: pt.y })
  })

  return (
    <div>
      {/* os momentos */}
      <div role="radiogroup" aria-label="Momento do escritório" className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {itens.map((x, j) => {
          const on = i === j
          return (
            <button key={x.k} role="radio" aria-checked={on} type="button" onClick={() => { if (j === i) return; setLit(rm ? 3 : 0); prog.set(rm ? 1 : 0); setI(j) }} className="group relative rounded-[22px] p-5 text-left">
              {on ? <motion.span layoutId="rota-on" className="absolute inset-0 rounded-[22px] border border-acc/40 bg-card" style={{ boxShadow: 'var(--shadow)' }} transition={{ type: 'spring', stiffness: 420, damping: 36 }} />
                : <span className="absolute inset-0 rounded-[22px] border border-line transition-colors group-hover:border-line2 group-hover:bg-card/50" />}
              <span className="relative block text-[17px] font-medium leading-snug tracking-[-0.015em] text-ink">{x.t}</span>
              <span className={`relative mt-1 block text-[14px] transition-colors ${on ? 'text-ink2' : 'text-mut'}`}>{x.d}</span>
              <span className="relative mt-4 block h-[2px] overflow-hidden rounded-full bg-line"><motion.span className="block h-full origin-left rounded-full bg-acc" initial={false} animate={{ scaleX: on ? 1 : 0 }} transition={{ duration: 0.6, ease: EASE }} /></span>
            </button>
          )
        })}
      </div>

      {/* o palco da rota */}
      <div ref={stage} className="stage relative mt-4 overflow-hidden rounded-[32px] border border-line">
        <span aria-hidden="true" className="stage-dots pointer-events-none absolute inset-0 opacity-60" />
        <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0" animate={{ background: `radial-gradient(60% 70% at 38% 30%, ${TINT[m.passos[0].f]}33, transparent 70%)` }} transition={{ duration: 1.2 }} />
        <div className="relative grid gap-5 p-5 md:p-8 lg:grid-cols-[minmax(0,.78fr)_minmax(0,1.12fr)_minmax(0,.86fr)_minmax(0,.86fr)] lg:items-start lg:gap-x-10 lg:gap-y-0 lg:p-10">
          {/* hoje: onde trava */}
          <div ref={origin} className="relative lg:mt-[150px]">
            <motion.div key={`o${m.k}`} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: EASE }} className="rounded-[22px] border border-line2 bg-card/80 p-5 backdrop-blur">
              <span className="block text-[13px] text-mut">Hoje, no seu escritório</span>
              <span className="mt-2 block text-[16px] leading-snug text-ink">{m.trava}</span>
            </motion.div>
          </div>
          {m.passos.map((p, j) => (
            <div key={`${m.k}${j}`} ref={el => { stops.current[j] = el }} className={j === 0 ? 'lg:mt-0' : j === 1 ? 'lg:mt-[190px]' : 'lg:mt-[40px]'}>
              <Parada p={p} j={j} on={lit > j} />
            </div>
          ))}
        </div>
        {/* a luz */}
        <svg aria-hidden="true" width={geo.w} height={geo.h} className="pointer-events-none absolute inset-0 hidden overflow-visible lg:block">
          <defs>
            <linearGradient id="rota-g" x1="0" x2="1"><stop offset="0" stopColor="var(--acc)" stopOpacity=".35" /><stop offset="1" stopColor="var(--acc)" /></linearGradient>
            <filter id="rota-b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
          </defs>
          <path d={geo.d} fill="none" stroke="var(--ink)" strokeOpacity=".09" strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" />
          <motion.path ref={pathRef} d={geo.d} fill="none" stroke="url(#rota-g)" strokeWidth="2" strokeLinecap="round" style={{ pathLength: prog }} />
          <motion.path d={geo.d} fill="none" stroke="var(--acc)" strokeWidth="7" strokeLinecap="round" filter="url(#rota-b)" opacity={0.5} style={{ pathLength: prog }} />
          {lit >= 3 && !rm && <path className="rota-flow" d={geo.d} fill="none" stroke="var(--acc)" strokeWidth="2" strokeLinecap="round" pathLength={1} strokeDasharray=".05 .95" />}
          <motion.g style={{ opacity: halo }}>
            <circle cx={dot.x} cy={dot.y} r="22" fill="var(--acc)" opacity=".22" filter="url(#rota-b)" />
            <circle cx={dot.x} cy={dot.y} r="4.5" fill="var(--card)" stroke="var(--acc)" strokeWidth="2" />
          </motion.g>
        </svg>
      </div>
      <button type="button" onClick={onRaioX} className="mt-8 inline-flex items-center gap-2 text-[14.5px] font-medium text-ink underline decoration-line2 underline-offset-[6px] transition hover:decoration-ink">Prefere um plano feito para o seu escritório? Faça o Raio-X<ArrowRight className="size-4" /></button>
    </div>
  )
}
