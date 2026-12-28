import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { AnimatedBeam } from '@/components/ui/beams'
import { EASE } from '@/components/ui/kit'
import { useDark } from '@/lib/mode'
import type { Door } from '@/data/quiz'

// O que sai da Seven, produto por produto: oito produtos ligados por cabos a uma tela no meio.
// Passar o mouse num produto acende o cabo dele (ele se desenha até a tela) e a tela redesenha o produto em pixels.
// A tela inclina com o mouse e tem um brilho que acompanha o cursor.
type Item = { id: string; n: string; f: Door; fn: string; d: string; href: string; ext?: boolean; draw: (g: CanvasRenderingContext2D) => void }
const EC = 'https://ellenconrado.com'
// desenhos em 24×24, preenchidos (pixel lê melhor forma cheia do que traço fino)
const P = (d: string) => new Path2D(d)
const fill = (g: CanvasRenderingContext2D, d: string) => g.fill(P(d), 'evenodd')
const line = (g: CanvasRenderingContext2D, d: string, w = 2.4) => { g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(P(d)) }
export const ITENS: Item[] = [
  { id: 'mentoria', n: 'Mentoria', f: 'ed', fn: 'Educação', d: 'Turma pequena com a Ellen, do primeiro contato ao contrato', href: `${EC}/mentoria/`, ext: true,
    draw: g => { fill(g, 'M8.5 3.6a3.3 3.3 0 1 1 0 6.6 3.3 3.3 0 0 1 0-6.6zM2.6 20c.4-4.4 2.9-7 5.9-7s5.5 2.6 5.9 7zM16.8 5.6a2.7 2.7 0 1 1 0 5.4 2.7 2.7 0 0 1 0-5.4zM15.6 13.6c.4-.1.8-.2 1.2-.2 2.6 0 4.4 2.3 4.7 6.6h-5.3c-.1-2.6-.4-4.6-.6-6.4z') } },
  { id: 'caixa', n: 'Caixa Forte', f: 'ed', fn: 'Educação', d: 'Um tema de gestão por mês, com encontro ao vivo', href: `${EC}/caixa-forte/`, ext: true,
    draw: g => { fill(g, 'M4.5 3.5h15a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2zM12 7.2a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6zM12 9.6a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8z'); fill(g, 'M5 19.5h3v2H5zM16 19.5h3v2h-3z') } },
  { id: '7box', n: '7Box', f: 'bx', fn: 'Software', d: 'Processos, prazos, clientes e financeiro num painel só', href: 'https://www.7bx.com.br', ext: true,
    draw: g => { g.save(); g.translate(1.2, 2.2); g.scale(21.6 / 1408, 21.6 / 1408); g.translate(-48, -39); fill(g, 'M1412,123L1394,88L90,88L357,494L478,476L429,287L1089,287L679,1026L777,1199Z'); g.fillStyle = 'rgba(255,255,255,.55)'; fill(g, 'M819,447L626,447L477,689L572,878Z'); g.restore() } },
  { id: 'intel', n: 'Inteligência', f: 'bx', fn: 'Software', d: 'Onde o dinheiro escapa e o que fazer agora, dentro do 7Box', href: 'https://www.7bx.com.br', ext: true,
    draw: g => { fill(g, 'M3 15h3.6v6H3zM8.4 11h3.6v10H8.4zM13.8 13h3.6v8h-3.6zM19.2 6h3.2v15h-3.2z'); line(g, 'M3.5 10.5l5-4.5 5 3 7-6.2') } },
  { id: 'estag', n: 'Estagiário de IA', f: 'tc', fn: 'Tecnologia', d: 'Minutas no padrão do seu escritório, para revisar e assinar', href: '#/tecnologia/montar', ext: false,
    draw: g => { fill(g, 'M5 2.5h9.2L19 7.3V21.5H5zM8 10h8v1.8H8zM8 13.6h8v1.8H8zM8 17.2h5v1.8H8z'); fill(g, 'M19.6 13.5l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9z') } },
  { id: 'auto', n: 'Automações', f: 'tc', fn: 'Tecnologia', d: 'A tarefa que se repete toda semana passa a acontecer sozinha', href: '#/tecnologia/sob-medida', ext: false,
    draw: g => { fill(g, 'M2.5 3h7v6h-7zM14.5 3h7v6h-7zM8.5 15h7v6h-7z'); line(g, 'M6 9v2.6c0 .9.7 1.6 1.6 1.6h8.8c.9 0 1.6-.7 1.6-1.6V9M12 13.2V15') } },
  { id: 'google', n: 'Perfil no Google', f: 'pr', fn: 'Presença', d: 'Quem pesquisa a sua área na cidade encontra você', href: '#/presenca/pacotes', ext: false,
    draw: g => { fill(g, 'M12 22s-7.2-6-7.2-11.6a7.2 7.2 0 0 1 14.4 0C19.2 16 12 22 12 22zM12 7.4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z') } },
  { id: 'site', n: 'Site institucional', f: 'pr', fn: 'Presença', d: 'Uma página para cada área de atuação, ligada ao WhatsApp', href: '#/presenca/pacotes', ext: false,
    draw: g => { fill(g, 'M2.5 3.5h19v17h-19zM4.5 8.5v10h4.5v-10zM11 8.5v2h8.5v-2zM11 12.5v2h6v-2zM11 16.5v2h7.5v-2z') } },
]
type RGB = [number, number, number]
const PAL: Record<Door, { hi: RGB; lo: RGB; acc: RGB; light: { hi: RGB; lo: RGB } }> = {
  ed: { hi: [244, 214, 222], lo: [58, 26, 44], acc: [232, 185, 166], light: { hi: [138, 74, 94], lo: [246, 234, 236] } },
  bx: { hi: [249, 219, 91], lo: [16, 26, 66], acc: [198, 161, 248], light: { hi: [26, 40, 98], lo: [232, 236, 250] } },
  tc: { hi: [232, 222, 255], lo: [38, 26, 102], acc: [185, 163, 255], light: { hi: [74, 50, 200], lo: [238, 234, 255] } },
  pr: { hi: [214, 206, 255], lo: [24, 22, 78], acc: [156, 140, 255], light: { hi: [64, 56, 180], lo: [234, 232, 252] } },
}

// a tela de pixels: cada quadradinho vai até a cor do produto com um atraso que nasce do centro, e alguns cintilam
const COLS = 26, ROWS = 34
function Pixels({ item, dark, pulse }: { item: Item; dark: boolean; pulse: number }) {
  const cv = useRef<HTMLCanvasElement>(null), wrap = useRef<HTMLDivElement>(null)
  const st = useRef<{ cur: Float32Array; tgt: Float32Array; delay: Float32Array; t0: number } | null>(null)
  const inView = useInView(wrap)
  useEffect(() => {
    const c = cv.current; if (!c) return
    const g = c.getContext('2d')!
    // a máscara do desenho, amostrada na grade
    const SS = 12, m = document.createElement('canvas'); m.width = COLS * SS; m.height = ROWS * SS
    const mg = m.getContext('2d')!
    mg.fillStyle = '#fff'; mg.strokeStyle = '#fff'
    mg.translate((COLS * SS) / 2, ROWS * SS * 0.36); mg.scale(9.4, 9.4); mg.translate(-12, -12); item.draw(mg)
    const md = mg.getImageData(0, 0, COLS * SS, ROWS * SS).data
    const mask = new Float32Array(COLS * ROWS)
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { let a = 0; for (let yy = 1; yy < SS; yy += 3) for (let xx = 1; xx < SS; xx += 3) a += md[((y * SS + yy) * COLS * SS + (x * SS + xx)) * 4 + 3]; mask[y * COLS + x] = a / (16 * 255) }
    const P0 = PAL[item.f], hi = dark ? P0.hi : P0.light.hi, lo = dark ? P0.lo : P0.light.lo
    const tgt = new Float32Array(COLS * ROWS * 3), delay = new Float32Array(COLS * ROWS)
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const i = y * COLS + x, v = Math.min(1, mask[i] * 1.5), n = Math.random() * (dark ? 0.4 : 0.07), grad = y / ROWS
      for (let k = 0; k < 3; k++) {
        const base = dark ? lo[k] * (0.5 + n) + [30, 40, 110][k] * grad * 0.3 : lo[k] - n * 255 * 0.5 - grad * 10
        const ink = hi[k] * (1 - (x + y) / (COLS + ROWS) * (dark ? 0.25 : -0.1)) + (dark ? P0.acc[k] * 0.15 : 0)
        tgt[i * 3 + k] = Math.max(0, Math.min(255, base * (1 - v) + ink * v))
      }
      delay[i] = Math.hypot(x - COLS / 2, y - ROWS * 0.36) * 0.026 + Math.random() * 0.1
    }
    if (!st.current) st.current = { cur: tgt.slice(), tgt, delay, t0: 0 }
    else Object.assign(st.current, { tgt, delay, t0: performance.now() })
    const s = st.current, rm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const tw = new Float32Array(COLS * ROWS)
    let raf = 0
    const draw = (now: number) => {
      const w = c.width, h = c.height, cw = w / COLS, ch = h / ROWS, t = (now - s.t0) / 1000
      g.clearRect(0, 0, w, h)
      if (!rm && Math.random() < 0.5) tw[(Math.random() * tw.length) | 0] = 1
      for (let i = 0; i < COLS * ROWS; i++) {
        const go = rm || t > s.delay[i]
        for (let k = 0; k < 3; k++) { const j = i * 3 + k; if (go) s.cur[j] += (s.tgt[j] - s.cur[j]) * 0.2 }
        tw[i] *= 0.92
        const b = tw[i] * (dark ? 70 : -24)
        const x = i % COLS, y = (i / COLS) | 0
        g.fillStyle = `rgb(${(s.cur[i * 3] + b) | 0},${(s.cur[i * 3 + 1] + b) | 0},${(s.cur[i * 3 + 2] + b) | 0})`
        g.beginPath(); g.roundRect(x * cw + 1.2, y * ch + 1.2, cw - 2.4, ch - 2.4, 2); g.fill()
      }
      if (inView) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [item, dark, pulse, inView])
  return <div ref={wrap} className="absolute inset-0"><canvas ref={cv} width={COLS * 12} height={ROWS * 12} className="size-full" aria-hidden="true" /></div>
}

// a tela: inclina com o mouse e um brilho segue o cursor
function Screen({ it, dark, a, hold, setHold, r }: { it: Item; dark: boolean; a: number; hold: boolean; setHold: (b: boolean) => void; r: React.Ref<HTMLAnchorElement> }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 30, on: false })
  return (
    <div style={{ perspective: 1000 }} className="relative z-10">
      <motion.a ref={r} href={it.href} target={it.ext ? '_blank' : undefined} rel={it.ext ? 'noopener' : undefined}
        onPointerEnter={() => setHold(true)} onPointerLeave={() => { setHold(false); setTilt(t => ({ ...t, rx: 0, ry: 0, on: false })) }}
        onPointerMove={e => { const b = e.currentTarget.getBoundingClientRect(), px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height; setTilt({ rx: (0.5 - py) * 10, ry: (px - 0.5) * 12, gx: px * 100, gy: py * 100, on: true }) }}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry, y: tilt.on ? -6 : 0 }} transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className="group relative block h-[460px] overflow-hidden rounded-[26px] border border-line2 bg-card shadow-[0_40px_100px_-40px_color-mix(in_srgb,var(--acc)_65%,transparent)] [transform-style:preserve-3d]">
        <Pixels item={it} dark={dark} pulse={a} />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 transition-opacity duration-300" style={{ opacity: tilt.on ? 1 : 0, background: `radial-gradient(320px circle at ${tilt.gx}% ${tilt.gy}%, ${dark ? 'rgba(230,220,255,.16)' : 'rgba(255,255,255,.55)'}, transparent 60%)` }} />
        <span className="absolute inset-x-0 bottom-0 h-[40%]" style={{ background: `linear-gradient(180deg, transparent, var(--card) 62%)` }} />
        <span className="absolute inset-x-0 bottom-0 p-5">
          <motion.span key={it.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }} className="block">
            <span className="block text-[13px] text-acc">{it.fn}</span>
            <span className="mt-0.5 block text-[21px] font-medium tracking-[-0.02em] text-ink">{it.n}</span>
            <span className="mt-1 block text-[13.5px] leading-snug text-ink2">{it.d}</span>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-medium text-ink">Conhecer{it.ext ? <ArrowUpRight className="size-3.5" /> : <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />}</span>
          </motion.span>
          <span className="mt-4 block h-[2px] overflow-hidden rounded-full bg-line"><motion.span key={`p${a}${hold}`} className="block h-full origin-left bg-acc" initial={{ scaleX: hold ? 1 : 0 }} animate={{ scaleX: 1 }} transition={{ duration: hold ? 0 : 3.6, ease: 'linear' }} /></span>
        </span>
      </motion.a>
    </div>
  )
}

const DY = [-132, -44, 44, 132]
export function Ecossistema() {
  const dark = useDark()
  const box = useRef<HTMLDivElement>(null), card = useRef<HTMLAnchorElement>(null)
  const names = useRef(ITENS.map(() => ({ current: null as HTMLSpanElement | null })))
  const [a, setA] = useState(0), [hold, setHold] = useState(false)
  const inView = useInView(box, { margin: '-15%' })
  useEffect(() => {
    if (hold || !inView || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setA(x => (x + 1) % ITENS.length), 3600)
    return () => clearTimeout(t)
  }, [a, hold, inView])
  const it = ITENS[a]
  const row = (x: Item, j: number, right: boolean) => (
    <a key={x.id} href={x.href} target={x.ext ? '_blank' : undefined} rel={x.ext ? 'noopener' : undefined}
      onMouseEnter={() => { setA(j); setHold(true) }} onMouseLeave={() => setHold(false)} onFocus={() => setA(j)}
      className={`group relative flex h-[88px] flex-col justify-center ${right ? 'items-start text-left' : 'items-end text-right'}`}>
      <span ref={el => { names.current[j].current = el }} className={`block text-[clamp(24px,2.3vw,34px)] font-medium leading-none tracking-[-0.035em] transition-all duration-300 ${a === j ? 'text-ink' : 'text-ink/30 group-hover:text-ink/60'} ${a === j ? (right ? 'translate-x-1.5' : '-translate-x-1.5') : ''}`}>{x.n}</span>
      <span className={`mt-1.5 block text-[13px] transition-colors ${a === j ? 'text-acc' : 'text-mut/70'}`}>{x.fn}</span>
    </a>
  )
  return (
    <section id="ecossistema" aria-labelledby="h-eco" className="relative isolate overflow-hidden bg-bg2 px-5 py-24 text-ink md:px-10 md:py-32">
      <svg aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 top-0 -z-10 h-[160px] w-full"><path d="M0 190 Q720 -40 1440 190" fill="none" stroke="url(#ecoarc)" strokeWidth="1.2" /><defs><linearGradient id="ecoarc" x1="0" x2="1"><stop offset="0" stopColor="var(--acc)" stopOpacity="0" /><stop offset=".5" stopColor="var(--acc)" stopOpacity=".7" /><stop offset="1" stopColor="var(--acc)" stopOpacity="0" /></linearGradient></defs></svg>
      <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-70" style={{ backgroundImage: 'radial-gradient(color-mix(in srgb, var(--acc) 22%, transparent) 1px, transparent 1px)', backgroundSize: '26px 26px', maskImage: 'radial-gradient(ellipse 60% 55% at 50% 50%, #000, transparent)' }} />
      <span aria-hidden="true" className="absolute left-1/2 top-[55%] -z-10 size-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-acc/15 blur-[120px]" />
      <div className="mx-auto max-w-[1240px]">
        <div className="mx-auto max-w-[760px] text-center">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="eyebrow">Tudo o que a Seven entrega</motion.p>
          <motion.h2 id="h-eco" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }} className="mt-4 text-[clamp(34px,4.6vw,62px)] font-medium leading-[1.02] tracking-[-0.045em]">Oito produtos, <span className="serif text-acc">um caminho só.</span></motion.h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-[17px] leading-relaxed text-ink2">Passe o mouse num produto para ver o que ele faz. Clique para conhecer.</p>
        </div>

        {/* computador */}
        <div ref={box} className="relative mx-auto mt-16 hidden max-w-[1120px] grid-cols-[1fr_310px_1fr] items-center gap-20 text-acc lg:grid">
          <div className="grid justify-items-end">{ITENS.slice(0, 4).map((x, j) => row(x, j, false))}</div>
          <div className="relative">
            <Screen it={it} dark={dark} a={a} hold={hold} setHold={setHold} r={card} />
            {/* os encaixes dos cabos nas laterais da tela */}
            {DY.map((dy, j) => (
              <span key={j} aria-hidden="true">
                <span className={`absolute -left-[7px] z-20 h-4 w-[7px] rounded-l-[3px] border border-r-0 transition-colors duration-300 ${a === j ? 'border-acc bg-acc/40' : 'border-line2 bg-card'}`} style={{ top: `calc(50% + ${dy}px - 8px)` }} />
                <span className={`absolute -right-[7px] z-20 h-4 w-[7px] rounded-r-[3px] border border-l-0 transition-colors duration-300 ${a === j + 4 ? 'border-acc bg-acc/40' : 'border-line2 bg-card'}`} style={{ top: `calc(50% + ${dy}px - 8px)` }} />
              </span>
            ))}
          </div>
          <div className="grid justify-items-start">{ITENS.slice(4).map((x, j) => row(x, j + 4, true))}</div>
          {ITENS.map((_, j) => (
            <AnimatedBeam key={j} container={box} from={names.current[j]} to={card} fromSide={j < 4 ? 'right' : 'left'} toSide={j < 4 ? 'left' : 'right'} toDy={DY[j % 4]}
              active={a === j} hot={a === j} duration={1.4} repeatDelay={0.5} reverse={j >= 4} c1={dark ? '#7C5CFF' : '#4A32C8'} c2={dark ? '#E6DCFF' : '#9C84FF'} width={1.5} dots={false} rail={dark ? 0.14 : 0.18} />
          ))}
        </div>

        {/* celular e tablet */}
        <div className="mt-12 lg:hidden">
          <a href={it.href} target={it.ext ? '_blank' : undefined} rel={it.ext ? 'noopener' : undefined} className="relative mx-auto block h-[320px] max-w-[420px] overflow-hidden rounded-[24px] border border-line2 bg-card">
            <Pixels item={it} dark={dark} pulse={a} />
            <span className="absolute inset-x-0 bottom-0 p-5" style={{ background: 'linear-gradient(180deg, transparent, var(--card) 45%)' }}>
              <span className="block text-[13px] text-acc">{it.fn}</span><span className="block text-[19px] font-medium text-ink">{it.n}</span><span className="mt-1 block text-[13px] text-ink2">{it.d}</span>
            </span>
          </a>
          <div className="mx-auto mt-6 grid max-w-[420px] grid-cols-2 gap-2">
            {ITENS.map((x, j) => (
              <button key={x.id} type="button" onClick={() => { setA(j); setHold(true) }} className={`rounded-2xl border px-4 py-3 text-left transition-colors ${a === j ? 'border-acc/50 bg-card' : 'border-line'}`}>
                <span className="block text-[15px] font-medium">{x.n}</span><span className="text-[12px] text-mut">{x.fn}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
