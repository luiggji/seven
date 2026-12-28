import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { AnimatedBeam } from '@/components/ui/beams'
import { EASE } from '@/components/ui/kit'
import type { Door } from '@/data/quiz'

// O que sai da Seven, produto por produto: oito produtos ligados por cabos a uma tela no meio.
// Passar o mouse (ou tocar) num produto acende o cabo dele e a tela desenha o produto em pixels.
type Item = { id: string; n: string; f: Door; fn: string; d: string; href: string; ext?: boolean; path: string; fill?: boolean }
const EC = 'https://ellenconrado.com'
const BOX7 = 'M1412,123L1394,88L90,88L357,494L478,476L429,287L1089,287L679,1026L777,1199ZM819,447L626,447L477,689L572,878Z'
export const ITENS: Item[] = [
  { id: 'mentoria', n: 'Mentoria', f: 'ed', fn: 'Educação', d: 'Turma pequena com a Ellen, do primeiro contato ao contrato', href: `${EC}/mentoria/`, ext: true, path: 'M8.5 5.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 1 0 0-5.2M3.8 18.5c.6-3 2.5-4.6 4.7-4.6s4.1 1.6 4.7 4.6M16.6 7.3a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 1 0 0-4.2M14.6 14.4c.6-.3 1.3-.4 2-.4 1.9 0 3.4 1.4 3.8 4.2' },
  { id: 'caixa', n: 'Caixa Forte', f: 'ed', fn: 'Educação', d: 'Um tema de gestão por mês, com encontro ao vivo', href: `${EC}/caixa-forte/`, ext: true, path: 'M5.9 4.5h12.2a2.4 2.4 0 0 1 2.4 2.4v9.2a2.4 2.4 0 0 1-2.4 2.4H5.9a2.4 2.4 0 0 1-2.4-2.4V6.9a2.4 2.4 0 0 1 2.4-2.4zM12 8.1a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 1 0 0-6.8M6 18.5v1.5M18 18.5v1.5' },
  { id: '7box', n: '7Box', f: 'bx', fn: 'Software', d: 'Processos, prazos, clientes e financeiro num painel só', href: 'https://www.7bx.com.br', ext: true, path: BOX7, fill: true },
  { id: 'intel', n: 'Inteligência', f: 'bx', fn: 'Software', d: 'Onde o dinheiro escapa e o que fazer agora, dentro do 7Box', href: 'https://www.7bx.com.br', ext: true, path: 'M3 20h18M4 17l5-5 4 3 7-8M16 7h4v4' },
  { id: 'estag', n: 'Estagiário de IA', f: 'tc', fn: 'Tecnologia', d: 'Minutas no padrão do seu escritório, para revisar e assinar', href: '#/tecnologia/montar', path: 'M6.5 3.5h7.8l3.7 3.7v13.3h-11.5zM14.2 3.5v3.8h3.8M9 11.5h6M9 14.5h6M9 17.5h3.5' },
  { id: 'auto', n: 'Automações', f: 'tc', fn: 'Tecnologia', d: 'A tarefa que se repete toda semana passa a acontecer sozinha', href: '#/tecnologia/sob-medida', path: 'M3 4h6v5H3zM15 4h6v5h-6zM9 15h6v5H9zM6 9v2.5c0 1 .8 1.8 1.8 1.8h8.4c1 0 1.8-.8 1.8-1.8V9M12 13.3V15' },
  { id: 'google', n: 'Perfil no Google', f: 'pr', fn: 'Presença', d: 'Quem pesquisa a sua área na cidade encontra você', href: '#/presenca/pacotes', path: 'M12 21s-6.5-5.4-6.5-10.4a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21zM12 8a2.4 2.4 0 1 0 0 4.8A2.4 2.4 0 1 0 12 8' },
  { id: 'site', n: 'Site institucional', f: 'pr', fn: 'Presença', d: 'Uma página para cada área de atuação, ligada ao WhatsApp', href: '#/presenca/pacotes', path: 'M3 4.5h18v15H3zM3 8.5h18M9 8.5v11M11.5 11.5h6.5M11.5 14.5h4.5' },
]
const PAL: Record<Door, { lo: [number, number, number]; hi: [number, number, number]; acc: [number, number, number] }> = {
  ed: { lo: [52, 26, 48], hi: [240, 200, 214], acc: [232, 185, 166] },
  bx: { lo: [20, 30, 72], hi: [249, 219, 91], acc: [198, 161, 248] },
  tc: { lo: [40, 28, 104], hi: [230, 220, 255], acc: [185, 163, 255] },
  pr: { lo: [28, 24, 80], hi: [210, 200, 255], acc: [156, 140, 255] },
}

// tela de pixels: cada quadradinho vai até a cor do produto com um atraso que nasce do centro
function Pixels({ item }: { item: Item }) {
  const cv = useRef<HTMLCanvasElement>(null)
  const st = useRef<{ cur: Float32Array; tgt: Float32Array; delay: Float32Array; t0: number } | null>(null)
  const COLS = 22, ROWS = 30
  const mask = (it: Item) => {
    const S = 10, c = document.createElement('canvas'); c.width = COLS * S; c.height = ROWS * S
    const g = c.getContext('2d')!
    g.translate((COLS * S) / 2, (ROWS * S) / 2 - 10)
    if (it.fill) { const k = 150 / 1408; g.scale(k, k); g.translate(-752, -640); g.fillStyle = '#fff'; g.fill(new Path2D(it.path)) }
    else { const k = 7.4; g.scale(k, k); g.translate(-12, -12); g.strokeStyle = '#fff'; g.lineWidth = 2.1; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(new Path2D(it.path)) }
    const d = g.getImageData(0, 0, COLS * S, ROWS * S).data, out = new Float32Array(COLS * ROWS)
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      let a = 0; for (let yy = 0; yy < S; yy += 2) for (let xx = 0; xx < S; xx += 2) a += d[((y * S + yy) * COLS * S + (x * S + xx)) * 4 + 3]
      out[y * COLS + x] = a / (25 * 255)
    }
    return out
  }
  useEffect(() => {
    const c = cv.current; if (!c) return
    const g = c.getContext('2d')!
    const m = mask(item), P = PAL[item.f], rm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const tgt = new Float32Array(COLS * ROWS * 3), delay = new Float32Array(COLS * ROWS)
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const i = y * COLS + x, v = Math.min(1, m[i] * 1.6), grad = y / ROWS, n = Math.random() * 0.35
      const base = P.lo.map((c0, k) => c0 * (0.55 + n) + [36, 46, 120][k] * grad * 0.35)
      const top = (item.f === 'bx' && x + y * 0.4 < 14 ? P.hi : P.acc)
      for (let k = 0; k < 3; k++) tgt[i * 3 + k] = base[k] * (1 - v) + (v > 0.5 ? P.hi[k] : top[k]) * v
      delay[i] = Math.hypot(x - COLS / 2, y - ROWS / 2) * 0.028 + Math.random() * 0.12
    }
    if (!st.current) st.current = { cur: tgt.slice(), tgt, delay, t0: 0 }
    else Object.assign(st.current, { tgt, delay, t0: performance.now() })
    const s = st.current
    let raf = 0
    const draw = (now: number) => {
      const w = c.width, h = c.height, cw = w / COLS, ch = h / ROWS, t = (now - s.t0) / 1000
      g.clearRect(0, 0, w, h)
      let moving = false
      for (let i = 0; i < COLS * ROWS; i++) {
        const go = rm || t > s.delay[i]
        for (let k = 0; k < 3; k++) { const j = i * 3 + k; if (go) { const dv = s.tgt[j] - s.cur[j]; s.cur[j] += dv * 0.22; if (Math.abs(dv) > 1) moving = true } else moving = true }
        const x = i % COLS, y = (i / COLS) | 0
        g.fillStyle = `rgb(${s.cur[i * 3] | 0},${s.cur[i * 3 + 1] | 0},${s.cur[i * 3 + 2] | 0})`
        g.beginPath(); g.roundRect(x * cw + 1, y * ch + 1, cw - 2, ch - 2, 1.5); g.fill()
      }
      if (moving) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [item])
  return <canvas ref={cv} width={COLS * 12} height={ROWS * 12} className="absolute inset-0 size-full" aria-hidden="true" />
}

export function Ecossistema() {
  const box = useRef<HTMLDivElement>(null), card = useRef<HTMLAnchorElement>(null)
  const dots = useRef(ITENS.map(() => ({ current: null as HTMLSpanElement | null })))
  const [a, setA] = useState(0), [hold, setHold] = useState(false)
  const inView = useInView(box, { margin: '-15%' })
  useEffect(() => {
    if (hold || !inView || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setA(x => (x + 1) % ITENS.length), 3400)
    return () => clearTimeout(t)
  }, [a, hold, inView])
  const it = ITENS[a]
  const row = (x: Item, j: number, right: boolean) => (
    <a key={x.id} href={x.href} target={x.ext ? '_blank' : undefined} rel={x.ext ? 'noopener' : undefined}
      onMouseEnter={() => { setA(j); setHold(true) }} onMouseLeave={() => setHold(false)} onFocus={() => setA(j)}
      className={`group relative flex items-center gap-4 py-3 ${right ? 'flex-row' : 'flex-row-reverse text-right'}`}>
      <span ref={el => { dots.current[j].current = el }} className={`relative z-10 grid size-3.5 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${a === j ? 'border-[#C4B2FF] bg-[#C4B2FF]/20' : 'border-white/25 bg-[#0B0A16]'}`}>
        <span className={`size-1.5 rounded-full transition-colors ${a === j ? 'bg-[#E6DCFF]' : 'bg-white/30'}`} />
      </span>
      <span className="min-w-0">
        <span className={`block text-[clamp(22px,2.2vw,32px)] font-medium leading-none tracking-[-0.035em] transition-all duration-300 ${a === j ? 'text-white' : 'text-white/40 group-hover:text-white/70'} ${a === j ? (right ? 'translate-x-1' : '-translate-x-1') : ''}`}>{x.n}</span>
        <span className={`mt-1.5 block text-[12.5px] transition-colors ${a === j ? 'text-[#C4B2FF]' : 'text-white/30'}`}>{x.fn}</span>
      </span>
    </a>
  )
  return (
    <section id="ecossistema" aria-labelledby="h-eco" data-mode="dark" className="relative isolate overflow-hidden bg-[#07070D] px-5 py-24 text-white md:px-10 md:py-32" style={{ ['--dot-bg' as string]: '#07070D' }}>
      {/* a curva de horizonte e os pontos de luz, como num palco */}
      <svg aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 top-0 -z-10 h-[160px] w-full"><path d="M0 190 Q720 -40 1440 190" fill="none" stroke="url(#ecoarc)" strokeWidth="1.2" /><defs><linearGradient id="ecoarc" x1="0" x2="1"><stop offset="0" stopColor="#7C5CFF" stopOpacity="0" /><stop offset=".5" stopColor="#B9A3FF" /><stop offset="1" stopColor="#7C5CFF" stopOpacity="0" /></linearGradient></defs></svg>
      <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-60" style={{ backgroundImage: 'radial-gradient(rgba(185,163,255,.16) 1px, transparent 1px)', backgroundSize: '26px 26px', maskImage: 'radial-gradient(ellipse 60% 55% at 50% 45%, #000, transparent)' }} />
      <span aria-hidden="true" className="absolute left-1/2 top-[48%] -z-10 size-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5B3FE0]/25 blur-[120px]" />
      <div className="mx-auto max-w-[1240px]">
        <div className="mx-auto max-w-[760px] text-center">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="eyebrow">Tudo o que a Seven entrega</motion.p>
          <motion.h2 id="h-eco" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }} className="mt-4 text-[clamp(34px,4.6vw,62px)] font-medium leading-[1.02] tracking-[-0.045em]">Oito produtos, <span className="serif text-[#C4B2FF]">um caminho só.</span></motion.h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-[17px] leading-relaxed text-white/60">Passe o mouse num produto para ver o que ele faz. Clique para conhecer.</p>
        </div>

        {/* computador: cabos ligando os produtos à tela do meio */}
        <div ref={box} className="relative mx-auto mt-16 hidden max-w-[1120px] grid-cols-[1fr_300px_1fr] items-center gap-16 lg:grid">
          <div className="grid justify-items-end gap-2">{ITENS.slice(0, 4).map((x, j) => row(x, j, false))}</div>
          <a ref={card} href={it.href} target={it.ext ? '_blank' : undefined} rel={it.ext ? 'noopener' : undefined} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
            className="group relative z-10 block h-[440px] overflow-hidden rounded-[26px] border border-white/12 bg-[#0B0A16] shadow-[0_40px_100px_-30px_rgba(91,63,224,.6)]">
            <Pixels item={it} />
            <span className="absolute inset-x-0 bottom-0 h-[46%]" style={{ background: 'linear-gradient(180deg, transparent, rgba(8,7,16,.92) 55%)' }} />
            <span className="absolute inset-x-0 bottom-0 p-5">
              <motion.span key={it.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }} className="block">
                <span className="block text-[20px] font-medium tracking-[-0.02em]">{it.n}</span>
                <span className="mt-1 block text-[13px] leading-snug text-white/60">{it.d}</span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-medium">Conhecer{it.ext ? <ArrowUpRight className="size-3.5" /> : <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />}</span>
              </motion.span>
              <span className="mt-4 block h-[2px] overflow-hidden rounded-full bg-white/10"><motion.span key={`p${a}${hold}`} className="block h-full origin-left bg-[#C4B2FF]" initial={{ scaleX: 0 }} animate={{ scaleX: hold ? 1 : 1 }} transition={{ duration: hold ? 0.3 : 3.4, ease: 'linear' }} /></span>
            </span>
          </a>
          <div className="grid justify-items-start gap-2">{ITENS.slice(4).map((x, j) => row(x, j + 4, true))}</div>
          {ITENS.map((_, j) => <AnimatedBeam key={j} container={box} from={dots.current[j]} to={card} fromSide={j < 4 ? 'right' : 'left'} toSide={j < 4 ? 'left' : 'right'} active={a === j} hot={a === j} duration={1.6} repeatDelay={0.3} reverse={j >= 4} c1="#7C5CFF" c2="#E6DCFF" width={1.4} dots={false} />)}
        </div>

        {/* celular e tablet: a tela em cima e a lista embaixo */}
        <div className="mt-12 lg:hidden">
          <a href={it.href} target={it.ext ? '_blank' : undefined} rel={it.ext ? 'noopener' : undefined} className="relative mx-auto block h-[300px] max-w-[420px] overflow-hidden rounded-[24px] border border-white/12 bg-[#0B0A16]">
            <Pixels item={it} />
            <span className="absolute inset-x-0 bottom-0 p-5" style={{ background: 'linear-gradient(180deg, transparent, rgba(8,7,16,.92) 45%)' }}>
              <span className="block text-[19px] font-medium">{it.n}</span><span className="mt-1 block text-[13px] text-white/60">{it.d}</span>
            </span>
          </a>
          <div className="mx-auto mt-6 grid max-w-[420px] grid-cols-2 gap-2">
            {ITENS.map((x, j) => (
              <button key={x.id} type="button" onClick={() => { setA(j); setHold(true) }} className={`rounded-2xl border px-4 py-3 text-left transition-colors ${a === j ? 'border-[#C4B2FF]/60 bg-white/[.07]' : 'border-white/10'}`}>
                <span className="block text-[15px] font-medium">{x.n}</span><span className="text-[12px] text-white/45">{x.fn}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
