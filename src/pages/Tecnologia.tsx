import { useEffect, useRef, useState } from 'react'
import { useDark } from '@/lib/mode'
import { AnimatePresence, LayoutGroup, motion, useInView, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Bell, CalendarDays, Check, FileSpreadsheet, FileText, Globe, Mail, MessageCircle, MousePointerClick, Plus, Smartphone, Stamp, UserRound, Workflow } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Spot, Words } from '@/components/ui/fx'
import { AnimatedBeam } from '@/components/ui/beams'
import { AnimatedList, Iphone } from '@/components/ui/magic'
import { TecHero } from '@/components/TecHero'
import { OrcChamada, openOrc } from '@/components/Orcamento'
import { Logo } from '@/components/Logo'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'
import { AREAS, IA, PK, brl, iaFull, iaMo, lancOn, lp } from '@/data/catalog'
import { Briefcase, Building2, Gavel, Home, Landmark, Receipt, Scale, ShoppingBag, Umbrella, Users, type LucideIcon } from 'lucide-react'
const AREA_I: Record<string, LucideIcon> = { 'Família e Sucessões': Users, Cível: Scale, Trabalhista: Briefcase, Previdenciário: Umbrella, Imobiliário: Home, Empresarial: Building2, Tributário: Receipt, Consumidor: ShoppingBag, Criminal: Gavel, Bancário: Landmark }
import { cart, useCart } from '@/data/cart'
import { href } from '@/lib/router'

/* ───────── Herói: o estagiário desmontado em camadas ───────── */
function Hero() {
  return (
    <section aria-labelledby="h-tc" data-mode="dark" className="relative isolate overflow-hidden pt-[72px] text-[#EDEBFA]" style={{ background: 'radial-gradient(70% 80% at 70% 45%, #221A4D, #0C0B18 62%, #07070D)' }}>
      <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-40" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.08) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'radial-gradient(ellipse 70% 60% at 65% 50%, #000, transparent)' }} />
      <div className="mx-auto grid max-w-[1400px] gap-6 px-5 pb-14 pt-6 md:px-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-10 lg:pb-8">
        <div className="order-2 lg:order-1">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="tag text-white/45">Tecnologia, Estagiário de IA</motion.p>
          <h1 id="h-tc" className="mt-6 text-[clamp(44px,5.2vw,86px)] font-medium leading-[0.98] tracking-[-0.055em]">
            <Words text="Um estagiário que escreve" className="block" delay={0.1} />
            <motion.span className="serif block text-[#B9A3FF]" initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}>no seu padrão.</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-8 max-w-[46ch] text-[18px] leading-relaxed text-white/70">Ele aprende com as suas peças, usa o seu papel timbrado e entrega a minuta pronta. Você revisa e assina. As peças parecidas param de tomar a sua semana.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.75 }} className="mt-10 flex flex-wrap gap-3">
            <a href="#/tecnologia/montar" className="group inline-flex h-[54px] items-center gap-2 rounded-full bg-white px-6 text-[15.5px] font-medium text-[#0C0B18] transition active:scale-[.98]">Montar o meu estagiário<ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" /></a>
            <a href="#/tecnologia/como" className="inline-flex h-[54px] items-center rounded-full border border-white/20 px-6 text-[15.5px] font-medium transition hover:bg-white/10">Ver como funciona</a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.3, ease: EASE, delay: 0.1 }} className="order-1 lg:order-2">
          <TecHero />
        </motion.div>
      </div>
    </section>
  )
}

/* ───────── A sua semana, sem e com o estagiário ───────── */
type Bloco = { k: string; t: string; w: number; c: string }
const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex']
const SEM: Bloco[][] = [
  [{ k: 'r1', t: 'Redigir peça', w: 46, c: 'r' }, { k: 'a1', t: 'Atender', w: 26, c: 'a' }, { k: 'e1', t: 'E-mails', w: 14, c: 'e' }],
  [{ k: 'r2', t: 'Redigir peça', w: 52, c: 'r' }, { k: 'h2', t: 'Audiência', w: 30, c: 'h' }],
  [{ k: 'r3', t: 'Redigir peça', w: 40, c: 'r' }, { k: 'a3', t: 'Atender', w: 22, c: 'a' }, { k: 'r3b', t: 'Redigir peça', w: 22, c: 'r' }],
  [{ k: 'h4', t: 'Audiência', w: 30, c: 'h' }, { k: 'r4', t: 'Redigir peça', w: 48, c: 'r' }],
  [{ k: 'r5', t: 'Redigir peça', w: 44, c: 'r' }, { k: 'a5', t: 'Atender', w: 30, c: 'a' }],
]
const COR: Record<string, string> = { r: 'bg-[#E4DFFF] text-[#3B2B92]', v: 'bg-[#7C5CFF] text-white', a: 'bg-card text-ink border border-line', h: 'bg-[#15122B] text-white', e: 'bg-bg2 text-ink2', l: 'bg-[#DDF5E7] text-[#11643B]' }
const STATUS = ['Lendo a semana', 'Rascunhando a peça de segunda', 'Rascunhando a peça de terça', 'Rascunhando as peças de quarta', 'Rascunhando a peça de quinta', 'Rascunhando a peça de sexta']
function Semana() {
  // o estagiário passa pela semana sozinho, dia por dia: "Redigir peça" vira "Revisar" e o resto vira tempo livre.
  // Clicar em "Hoje" ou "Com o estagiário" assume o controle e para a animação.
  const [conv, setConv] = useState(0), [auto, setAuto] = useState(true)
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { margin: '-15%' })
  useEffect(() => {
    if (!auto || !inView) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setConv(5); return }
    const T: number[] = []
    const loop = () => {
      setConv(0)
      for (let d = 1; d <= 5; d++) T.push(window.setTimeout(() => setConv(d), 1700 + d * 620))
      T.push(window.setTimeout(loop, 1700 + 5 * 620 + 3400))
    }
    loop()
    return () => T.forEach(clearTimeout)
  }, [auto, inView])
  const com = conv > 0
  const rows = SEM.map((d, i) => {
    if (i >= conv) return d
    const out: Bloco[] = []
    d.forEach(b => { if (b.c === 'r') { out.push({ ...b, t: 'Revisar', w: Math.round(b.w * 0.28), c: 'v' }); out.push({ k: b.k + 'l', t: 'Tempo livre', w: Math.round(b.w * 0.72), c: 'l' }) } else out.push(b) })
    return out
  })
  const status = conv >= 5 ? 'Pronto: as peças da semana estão esperando a sua revisão' : STATUS[conv]
  return (
    <Section id="semana" label="A sua semana">
      <div ref={view} className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <SH className="md:grid-cols-1" k="O que muda" title={<>A redação vira <span className="serif text-acc">revisão.</span></>} lead="O estagiário faz o primeiro rascunho. O tempo que ia para escrever volta para atender, captar e advogar." />
          <div role="tablist" aria-label="Comparar a semana" className="mt-8 inline-flex rounded-full border border-line bg-card p-1">
            {[[false, 'Hoje'], [true, 'Com o estagiário']].map(([v, t]) => (
              <button key={t as string} role="tab" aria-selected={com === v} type="button" onClick={() => { setAuto(false); setConv(v ? 5 : 0) }} className="relative h-10 rounded-full px-5 text-[14px] font-medium">
                {com === v && <motion.span layoutId="sem-pill" className="absolute inset-0 rounded-full bg-acc" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <span className={`relative ${com === v ? 'text-onacc' : 'text-ink2'}`}>{t as string}</span>
              </button>
            ))}
          </div>
          {!auto && <button type="button" onClick={() => setAuto(true)} className="ml-3 text-[13.5px] font-medium text-ink2 underline decoration-line2 underline-offset-4 hover:text-ink">Ver de novo</button>}
        </div>
        <motion.div {...reveal(0.08)} className="rounded-[28px] border border-line bg-card p-5 md:p-7" style={{ boxShadow: 'var(--shadow)' }}>
          <div className="mb-4 flex items-center gap-2.5 text-[13px] text-ink2" aria-live="polite">
            <span className={`grid size-7 shrink-0 place-items-center rounded-full bg-[#15122B] transition-shadow duration-500 ${com && conv < 5 ? 'shadow-[0_0_0_4px_color-mix(in_srgb,var(--acc)_22%,transparent)]' : ''}`}><img src="assets/seven-symbol.png" alt="" className="w-[52%]" /></span>
            <span className="font-medium text-ink">Estagiário de IA</span>
            <AnimatePresence mode="wait" initial={false}><motion.span key={status} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25 }} className="truncate text-mut">{status}</motion.span></AnimatePresence>
          </div>
          <LayoutGroup>
            <div className="grid gap-2.5">
              {rows.map((d, i) => (
                <div key={DIAS[i]} className="grid grid-cols-[38px_1fr] items-center gap-3">
                  <span className={`tag transition-colors duration-300 ${conv === i + 1 && conv < 5 ? 'text-acc' : 'text-mut'}`}>{DIAS[i]}</span>
                  <div className="relative flex h-11 gap-1.5 overflow-hidden rounded-xl">
                    {d.map(b => (
                      <motion.span layout key={b.k} transition={{ type: 'spring', stiffness: 220, damping: 30 }} className={`flex min-w-0 items-center overflow-hidden whitespace-nowrap rounded-xl px-3 text-[12.5px] font-medium ${COR[b.c]}`} style={{ flexGrow: b.w, flexBasis: 0 }}>
                        <span className="truncate">{b.t}</span>
                      </motion.span>
                    ))}
                    {/* a passada do estagiário pela linha */}
                    {i < conv && auto && <motion.span key={'sw' + i + conv} aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-24" initial={{ left: '-25%', opacity: 0.9 }} animate={{ left: '110%', opacity: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }} style={{ background: 'linear-gradient(90deg, transparent, color-mix(in srgb, var(--acc) 35%, transparent), transparent)' }} />}
                  </div>
                </div>
              ))}
            </div>
          </LayoutGroup>
          <p className="mt-4 text-[12.5px] text-mut">Ilustração de uma semana típica. O tempo que sobra depende de quantas peças parecidas o escritório faz.</p>
        </motion.div>
      </div>
    </Section>
  )
}

/* ───────── O núcleo: o estagiário, no meio de cada diagrama ───────── */
// Disco de vidro com o símbolo, um anel de marcações que gira devagar e, quando há áreas, um arco aceso apontando para
// cada área ligada. live: o núcleo está processando (pulsa no ritmo do ciclo dos feixes).
export function Nucleo({ lit, total = 0, live = false, label, className = '', small = false }: { lit?: boolean[]; total?: number; live?: boolean; label?: React.ReactNode; className?: string; small?: boolean }) {
  const segs = total > 0 ? Array.from({ length: total }, (_, k) => k) : []
  const gap = 7, step = total ? 360 / total : 0
  const arc = (k: number) => {
    const a0 = ((-90 + k * step - step / 2 + gap / 2) * Math.PI) / 180, a1 = ((-90 + k * step + step / 2 - gap / 2) * Math.PI) / 180, r = 94
    return `M ${Math.cos(a0) * r} ${Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r}`
  }
  return (
    <div className={`nucleo relative grid aspect-square place-items-center ${live ? 'is-live' : ''} ${className}`}>
      <span aria-hidden="true" className="nucleo-halo absolute -inset-[22%] rounded-full" />
      <svg aria-hidden="true" viewBox="-100 -100 200 200" className="absolute inset-0 size-full overflow-visible">
        {segs.map(k => <path key={k} d={arc(k)} fill="none" strokeLinecap="round" strokeWidth={lit?.[k] ? 3.2 : 2} className={`transition-[stroke,stroke-width,opacity] duration-500 ${lit?.[k] ? 'nucleo-seg-on' : 'nucleo-seg'}`} />)}
        <g className="nucleo-ticks">
          {Array.from({ length: 48 }, (_, k) => { const a = (k / 48) * Math.PI * 2, r0 = k % 4 ? 80 : 77, r1 = 84; return <line key={k} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1} strokeWidth={k % 4 ? 0.8 : 1.4} /> })}
        </g>
      </svg>
      <div className="nucleo-disc relative grid place-items-center rounded-full" style={{ width: '68%', height: '68%' }}>
        <span aria-hidden="true" className="nucleo-sheen absolute inset-0 rounded-full" />
        <span className="relative grid place-items-center text-center">
          <img src="assets/seven-symbol.png" alt="" className={`mx-auto ${small ? 'w-[40%]' : 'w-[36%]'} drop-shadow-[0_4px_10px_rgba(10,6,30,.5)]`} style={{ filter: 'saturate(1.15) brightness(1.08)' }} />
          {label && <span className="mt-1.5 block text-[12px] font-medium tracking-[-0.01em] text-white/85">{label}</span>}
        </span>
      </div>
    </div>
  )
}

/* ───────── Do modelo à minuta: as fontes entram, a peça sai ───────── */
const CORPO: [string, string][] = [
  ['b', 'MARIANA ALVES'], ['', ', brasileira, solteira, professora, residente nesta comarca, vem, respeitosamente, por sua advogada que esta subscreve, propor a presente '], ['b', 'AÇÃO DE ALIMENTOS'],
  ['', ' em favor de sua filha menor, pelos fatos e fundamentos a seguir expostos.'], ['h', 'I — DOS FATOS'],
  ['', 'A autora é genitora da menor, que reside com ela desde o nascimento. O requerido contribui de forma irregular para as despesas da criança, que incluem escola, alimentação e saúde.'], ['h', 'II — DO DIREITO'],
  ['', 'O dever de sustento decorre do poder familiar e deve observar o binômio necessidade e possibilidade, nos termos do art. 1.694 do Código Civil.'],
]
const TOTAL = CORPO.reduce((a, [, t]) => a + t.length, 0)
const FONTES: { I: typeof FileText; t: string; d: string }[] = [
  { I: FileText, t: 'Sua peça-modelo', d: 'a petição que você já usa' },
  { I: Stamp, t: 'Seu papel timbrado', d: 'logo, endereço e OAB' },
  { I: UserRound, t: 'Dados do caso', d: 'só o necessário para a peça' },
]
function Papel({ p }: { p: number }) {
  let left = Math.floor(Math.max(0, Math.min(1, (p - 0.35) / 0.5)) * TOTAL)
  const done = p > 0.9
  return (
    <div className="relative mx-auto aspect-[1/1.414] w-full max-w-[400px] rounded-[4px] bg-[#FDFCF9] text-[#1B1A24] shadow-[0_2px_0_#e9e6dd,0_4px_0_#f4f2ec,0_40px_80px_-30px_rgba(10,6,30,.6)]" style={{ fontFamily: '"Times New Roman", Georgia, serif' }}>
      <div className="relative flex items-center justify-between border-b border-[#1B1A24]/15 px-[8%] pb-3 pt-[6%] text-[#15122B]">
        {/* o logo chega carimbado: desce grande, assenta e deixa um eco de tinta */}
        <motion.span className="relative inline-block origin-left" initial={false} animate={p > 0.12 ? { scale: 1, opacity: 1, rotate: 0, filter: 'blur(0px)' } : { scale: 1.9, opacity: 0, rotate: -6, filter: 'blur(3px)' }} transition={{ type: 'spring', stiffness: 520, damping: 22, mass: 0.8 }}>
          <Logo h={18} />
          <motion.span aria-hidden="true" className="absolute -inset-2 rounded-md border border-[#5B3FE0]" initial={false} animate={p > 0.12 ? { opacity: [0, 0.55, 0], scale: [0.9, 1.15, 1.3] } : { opacity: 0 }} transition={{ duration: 0.7, delay: 0.1 }} />
        </motion.span>
        <motion.span initial={false} animate={{ opacity: p > 0.16 ? 1 : 0 }} transition={{ duration: 0.5 }} className="text-right font-sans text-[8px] uppercase leading-tight tracking-[0.14em] text-[#15122B]/55">Seu escritório<br />Advocacia</motion.span>
      </div>
      <div className="px-[9%] pt-[6%] text-[10.5px] leading-[1.65] md:text-[11.5px]">
        <motion.p animate={{ opacity: p > 0.24 ? 1 : 0, y: p > 0.24 ? 0 : 4 }} className="text-center text-[10px] font-bold uppercase leading-snug tracking-wide md:text-[10.5px]">Excelentíssimo(a) Senhor(a) Juiz(a) de Direito da Vara de Família da Comarca de ___</motion.p>
        <div className="mt-[7%] text-justify indent-8">
          {CORPO.map(([k, t], i) => {
            if (left <= 0) return null
            const show = t.slice(0, left); left -= t.length
            if (k === 'h') return <span key={i} className="mt-3 block indent-0 font-bold">{show}</span>
            return k === 'b' ? <b key={i}>{show}</b> : <span key={i}>{show}</span>
          })}
          {!done && p > 0.35 && <span className="ml-0.5 inline-block h-3 w-px translate-y-0.5 animate-pulse bg-[#5B3FE0]" />}
        </div>
      </div>
      <div className="absolute inset-x-[9%] bottom-[11%] text-center text-[10px]">
        <svg viewBox="0 0 160 40" className="mx-auto h-8 w-32" aria-hidden="true"><motion.path d="M6 28c14-18 22-20 24-8 1 7 6 9 12-2 5-9 8-8 9 1 1 7 5 8 10 0 6-10 10-8 12 2 2 8 8 6 14-4 4-6 8-6 10 2 2 6 6 6 12-2 5-6 10-4 13 3" fill="none" stroke="#15122B" strokeWidth="1.6" strokeLinecap="round" initial={false} animate={{ pathLength: done ? 1 : 0 }} transition={{ duration: 1.2, ease: 'easeInOut' }} /></svg>
        <div className="mx-auto mt-0.5 w-40 border-t border-[#1B1A24]/40 pt-1">Advogada, OAB/UF 00.000</div>
      </div>
      <div className="absolute inset-x-[9%] bottom-[4%] flex justify-between border-t border-[#1B1A24]/10 pt-1.5 font-sans text-[7.5px] text-[#1B1A24]/45"><span>Rua do Escritório, 100, Centro</span><span>1/3</span></div>
    </div>
  )
}
function Node({ I, on, r, size = 'md' }: { I: typeof FileText; on: boolean; r?: React.Ref<HTMLSpanElement>; size?: 'md' | 'lg' }) {
  return (
    <span ref={r} className={`relative z-10 grid shrink-0 place-items-center rounded-full border transition-all duration-500 ${size === 'lg' ? 'size-14' : 'size-12'} ${on ? 'border-acc/60 bg-card text-acc shadow-[0_0_0_6px_color-mix(in_srgb,var(--acc)_12%,transparent)]' : 'border-line bg-card text-mut shadow-[0_0_0_6px_color-mix(in_srgb,var(--ink)_4%,transparent)]'}`}>
      <I className="size-[19px]" />
    </span>
  )
}
const CYC = 3.4
function ModeloMinuta() {
  const ref = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), hub = useRef<HTMLDivElement>(null), paper = useRef<HTMLDivElement>(null)
  const src = [useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null)]
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 85%'] })
  const [p, setP] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', v => setP(Math.round(v * 300) / 300))
  const on = (j: number) => p > 0.04 + j * 0.07
  const live = p > 0.03 && p < 0.995
  useEffect(() => { if (!live) return; const t = requestAnimationFrame(() => hub.current?.querySelectorAll('.mm-sync, .mm-sync *').forEach(el => el.getAnimations().forEach(a => { a.startTime = 0 }))); return () => cancelAnimationFrame(t) }, [live])
  return (
    <section id="como" aria-labelledby="h-como" ref={ref} className="relative overflow-x-clip lg:h-[230vh]">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-10 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:pb-6 lg:pt-[84px]">
        <div ref={box} className="relative grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,390px)] lg:gap-20">
          <div>
            <SH className="md:grid-cols-1" k="Como funciona" title={<>As suas fontes entram. <span className="serif text-acc">A sua peça sai.</span></>} lead="Role a página: o estagiário junta o seu modelo, o seu papel timbrado e os dados do caso numa minuta pronta para você revisar e assinar." />
            {/* o diagrama: três fontes, o estagiário no meio do caminho até a peça */}
            <div className="mt-10 grid grid-cols-[auto_1fr] items-center gap-6">
              <div className="grid gap-5">
                {FONTES.map(({ I, t, d }, j) => (
                  <div key={t} className={`flex items-center justify-end gap-4 text-right transition-opacity duration-500 ${on(j) ? 'opacity-100' : 'opacity-45'}`}>
                    <span className="min-w-0"><span className="block text-[15px] font-medium leading-tight text-ink">{t}</span><span className="block text-[13px] text-mut">{d}</span></span>
                    <Node I={I} on={on(j)} r={src[j]} />
                  </div>
                ))}
              </div>
              <div className="flex justify-center lg:translate-x-[22%]">
                <div ref={hub} className="relative z-10 size-[112px] shrink-0">
                  <Nucleo live={live} small className="mm-sync size-full" />
                  <span className="tag absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-mut">Estagiário de IA</span>
                </div>
              </div>
            </div>
          </div>
          <div ref={paper} className="relative z-10"><Papel p={p} /></div>
          <div className="hidden lg:block">
            {/* o sinal vai de cada fonte até o estagiário, para um instante no meio e segue para a peça */}
            {src.map((r, j) => <AnimatedBeam key={j} container={box} from={r} to={hub} fromSide="right" toSide="left" duration={1.05} delay={j * 0.12} repeatDelay={CYC - 1.05} active={live} hot={on(j)} dots={false} />)}
            <AnimatedBeam container={box} from={hub} to={paper} fromSide="right" toSide="left" duration={1.15} delay={1.8} repeatDelay={CYC - 1.15} c1="#B9A3FF" c2="#F1ECFF" width={2} active={live} hot={p > 0.25} dots={false} tail={44} />
          </div>
        </div>
        <p className="mt-8 text-center text-[12.5px] text-mut lg:text-left">Exemplo com nomes fictícios. O papel timbrado da imagem é o da Seven, só para ilustrar: o seu leva o logo do seu escritório.</p>
      </div>
    </section>
  )
}

/* ───────── Monte o seu: as áreas ligam no núcleo da Seven ───────── */
function Rolling({ v }: { v: string }) {
  return (
    <span className="relative inline-flex overflow-hidden" aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}><motion.span key={v} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>{v}</motion.span></AnimatePresence>
    </span>
  )
}
function Montar() {
  const [areas, setAreas] = useState<string[]>(['Família e Sucessões'])
  const n = Math.max(1, areas.length), full = iaFull(n), now = lp(full), mo = iaMo(n)
  const { items } = useCart()
  const inCart = items.some(x => x.id === 'ia')
  const tog = (a: string) => setAreas(s => (s.includes(a) ? s.filter(x => x !== a) : [...s, a]))
  const box = useRef<HTMLDivElement>(null), hub = useRef<HTMLDivElement>(null)
  const dark = useDark()
  const refs = useRef(AREAS.map(() => ({ current: null as HTMLButtonElement | null })))
  return (
    <Section id="montar" label="Monte o seu Estagiário de IA">
      <SH k="Monte o seu" title={<>Escolha as áreas. <span className="serif text-acc">Ele liga na hora.</span></>} lead={`Cada área a mais soma ${brl(IA.extra)} na implantação e ${brl(IA.mExtra)} na manutenção.`} />
      <div className="mt-14 grid gap-3 lg:grid-cols-[1.45fr_.55fr]">
        <motion.div {...reveal()} className="stage stage-c relative overflow-hidden rounded-[30px] border border-line">
          {/* fundo vivo: um sol de feixes atrás do núcleo, girando devagar, e estrelas */}
          <span aria-hidden="true" className="eco-stars eco-stars-c absolute inset-0 opacity-70" />
          <svg aria-hidden="true" viewBox="-500 -500 1000 1000" className="mt-sun pointer-events-none absolute left-1/2 top-1/2 h-[160%] w-[160%] -translate-x-1/2 -translate-y-1/2">
            <defs>
              <radialGradient id="mt-ray" cx="0" cy="0" r="500" gradientUnits="userSpaceOnUse"><stop offset=".08" stopColor="#8B6CFF" stopOpacity=".55" /><stop offset=".6" stopColor="#8B6CFF" stopOpacity=".08" /><stop offset="1" stopColor="#8B6CFF" stopOpacity="0" /></radialGradient>
              <radialGradient id="mt-core" cx="0" cy="0" r="230" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#8B6CFF" stopOpacity=".5" /><stop offset="1" stopColor="#8B6CFF" stopOpacity="0" /></radialGradient>
            </defs>
            <g className="mt-sun-rot">
              {Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * Math.PI * 2, w = [0.06, 0.035, 0.05, 0.03][k % 4]; return <path key={k} className="eco-ray" style={{ animationDelay: `${-k * 0.9}s` }} d={`M0,0 L${Math.cos(a - w) * 520},${Math.sin(a - w) * 520} L${Math.cos(a + w) * 520},${Math.sin(a + w) * 520} Z`} fill="url(#mt-ray)" /> })}
            </g>
            <circle r="230" fill="url(#mt-core)" />
          </svg>
          <div ref={box} className="relative hidden aspect-[16/11] md:block">
            {AREAS.map((a, i) => {
              const ang = (-90 + i * (360 / AREAS.length)) * (Math.PI / 180)
              const on = areas.includes(a)
              return (
                <motion.button key={a} ref={el => { refs.current[i].current = el }} type="button" onClick={() => tog(a)} aria-pressed={on} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
                  className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-2.5 text-[13px] font-medium backdrop-blur transition-colors duration-300 ${on ? 'border-acc/60 bg-card text-ink shadow-[0_0_0_4px_rgba(124,92,255,.12),0_10px_34px_-8px_rgba(124,92,255,.55)] dark:bg-[#1A1440]' : 'border-line bg-card/80 text-ink2 hover:border-line2 hover:text-ink dark:bg-[#0E0C1C]/80'}`}
                  style={{ left: `${50 + 40 * Math.cos(ang)}%`, top: `${50 + 40 * Math.sin(ang)}%` }}>
                  <span className={`grid size-7 place-items-center rounded-full transition-colors duration-300 ${on ? 'bg-[#7C5CFF] text-white' : 'bg-ink/[.06] text-mut'}`}>{(() => { const Ic = AREA_I[a] || Scale; return <Ic className="size-3.5" /> })()}</span>{a}
                  <span className={`ml-0.5 grid size-4 place-items-center rounded-full transition-all duration-300 ${on ? 'bg-acc/20 text-acc' : 'text-mut/70'}`}>{on ? <Check className="size-3" strokeWidth={3} /> : <Plus className="size-3" />}</span>
                </motion.button>
              )
            })}
            <div ref={hub} className="absolute left-1/2 top-1/2 z-10 w-[22%] -translate-x-1/2 -translate-y-1/2">
              <motion.div key={n} initial={{ scale: 0.95 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 360, damping: 16 }}>
                <Nucleo total={AREAS.length} lit={AREAS.map(a => areas.includes(a))} live={areas.length > 0} label={<Rolling v={`${areas.length} ${areas.length === 1 ? 'área' : 'áreas'}`} />} />
              </motion.div>
            </div>
            {AREAS.map((a, i) => <AnimatedBeam key={a} container={box} from={refs.current[i]} to={hub} toSide="center" duration={1.5} delay={i * 0.31} repeatDelay={1.6} active={areas.includes(a)} hot={areas.includes(a)} dots={false} rail={dark ? 0.1 : 0.16} c1="#7C5CFF" c2={dark ? '#F1ECFF' : '#8B6CFF'} width={1.5} />)}
          </div>
          <div className="relative grid grid-cols-2 gap-2 p-5 md:hidden">
            {AREAS.map(a => { const on = areas.includes(a); return <button key={a} type="button" onClick={() => tog(a)} aria-pressed={on} className={`flex h-11 items-center gap-2 rounded-full border px-3 text-left text-[13px] font-medium ${on ? 'border-acc bg-acc/15 text-ink' : 'border-line text-ink2'}`}>{on ? <Check className="size-3.5 shrink-0 text-acc" /> : <Plus className="size-3.5 shrink-0 text-mut" />}<span className="truncate">{a}</span></button> })}
          </div>
          <p className="relative pb-5 text-center text-[12.5px] text-mut md:absolute md:inset-x-0 md:bottom-4 md:pb-0">Clique numa área para ligar ou desligar.</p>
        </motion.div>
        <motion.aside {...reveal(0.06)} className="flex flex-col rounded-[30px] border border-line bg-card p-7" style={{ boxShadow: 'var(--shadow)' }}>
          <p className="text-[13.5px] text-mut">Implantação, pagamento único</p>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-[44px] font-medium leading-none tracking-[-0.05em] text-ink"><Rolling v={brl(now)} />{lancOn() && <s className="text-[15px] font-normal tracking-normal text-mut">{brl(full)}</s>}</p>
          <p className="mt-3 text-[14px] text-ink2">+ <Rolling v={brl(mo)} />/mês de manutenção: ajustes, modelos novos e atualizações</p>
          <ul className="mt-6 grid gap-2.5 border-t border-line pt-5">{PK.ia.inc.map(t => <li key={t} className="flex items-start gap-2.5 text-[14px] text-ink"><Check className="mt-0.5 size-4 shrink-0 text-acc" />{t}</li>)}</ul>
          <button type="button" disabled={!areas.length} onClick={() => cart.add('ia', areas)} className="btn-ink mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-full text-[15px] font-medium transition active:scale-[.97] disabled:opacity-40" style={{ marginTop: 28 }}>{inCart ? 'Atualizar na sacola' : 'Adicionar à sacola'}<Plus className="size-4" /></button>
          <button type="button" onClick={() => openOrc('ia')} className="mt-3 text-center text-[13.5px] font-medium text-ink2 underline decoration-line2 underline-offset-4 transition hover:text-ink">Prefere responder umas perguntas? Faça o Raio-X do estagiário</button>
          <p className="mt-3 text-center text-[12.5px] text-mut">Pix ou cartão em até 12x, pelo link da InfinitePay. A gente combina o envio dos modelos pelo WhatsApp.</p>
        </motion.aside>
      </div>
    </Section>
  )
}

/* ───────── Sob medida: a automação acontecendo e um aplicativo de verdade na tela ───────── */
/* a automação como experiência: escolha o que chega e veja o resto acontecer sozinho */
type Ev = { I: typeof Mail; c: string; t: string; d: string }
const GATILHOS: { I: typeof Mail; c: string; t: string; ev: Ev[] }[] = [
  { I: MessageCircle, c: '#34C77B', t: 'WhatsApp', ev: [
    { I: MessageCircle, c: '#34C77B', t: 'Mensagem no WhatsApp', d: 'Maria quer saber sobre pensão' },
    { I: FileSpreadsheet, c: '#9C84FF', t: 'Contato salvo na planilha', d: 'Área: Família. Origem: WhatsApp' },
    { I: CalendarDays, c: '#F2B705', t: 'Consulta marcada na agenda', d: 'Quinta, 14h, confirmação enviada' },
    { I: Stamp, c: '#E05D8C', t: 'Contrato enviado para assinar', d: 'Honorários, assinatura digital' },
  ] },
  { I: Globe, c: '#9C8CFF', t: 'Site', ev: [
    { I: Globe, c: '#9C8CFF', t: 'Formulário preenchido no site', d: 'João, inventário do pai' },
    { I: FileSpreadsheet, c: '#9C84FF', t: 'Contato salvo na planilha', d: 'Área: Sucessões. Origem: Google' },
    { I: CalendarDays, c: '#F2B705', t: 'Horário oferecido ao cliente', d: 'Terça, 10h ou quarta, 16h' },
    { I: Bell, c: '#4C9BFF', t: 'Lista de documentos enviada', d: 'Certidão de óbito, RG, matrícula' },
  ] },
  { I: Mail, c: '#4C9BFF', t: 'E-mail', ev: [
    { I: Mail, c: '#4C9BFF', t: 'Intimação chegou por e-mail', d: 'Processo 0001234, Vara de Família' },
    { I: FileSpreadsheet, c: '#9C84FF', t: 'Prazo calculado e salvo', d: '15 dias úteis, vence dia 12' },
    { I: CalendarDays, c: '#F2B705', t: 'Lembrete na agenda da equipe', d: 'Três dias antes do vencimento' },
    { I: FileText, c: '#E05D8C', t: 'Minuta pedida ao estagiário', d: 'Contestação, pronta para revisar' },
  ] },
]
const SAIDAS: [typeof Mail, string, string][] = [[FileSpreadsheet, '#B9A3FF', 'Planilha'], [CalendarDays, '#F2B705', 'Agenda'], [Stamp, '#E05D8C', 'Documento']]
function Toast({ I, c, t, d }: Ev) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-card/95 p-2.5 shadow-[0_10px_30px_-14px_rgba(21,18,43,.35)] backdrop-blur">
      <span className="grid size-8 shrink-0 place-items-center rounded-xl" style={{ background: `${c}26`, color: c }}><I className="size-4" /></span>
      <span className="min-w-0 flex-1"><span className="block truncate text-[12.5px] font-medium text-ink">{t}</span><span className="block truncate text-[11.5px] text-ink2">{d}</span></span>
      <span className="text-[10.5px] text-mut">agora</span>
    </div>
  )
}
function Fluxo() {
  const box = useRef<HTMLDivElement>(null), hub = useRef<HTMLDivElement>(null)
  const ins = [useRef<HTMLButtonElement>(null), useRef<HTMLButtonElement>(null), useRef<HTMLButtonElement>(null)]
  const outs = [useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null)]
  const [run, setRun] = useState({ k: 0, n: 0 }), [step, setStep] = useState(0), [touched, setTouched] = useState(false)
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { margin: '-10%' })
  // a sequência: chega (1), o núcleo processa (2), sai para planilha (3), agenda (4) e documento (5)
  useEffect(() => {
    if (!inView) return
    setStep(0)
    const T = [0, 950, 1500, 2100, 2700].map((ms, j) => setTimeout(() => setStep(j + 1), 200 + ms))
    const next = touched ? 0 : setTimeout(() => setRun(r => ({ k: (r.k + 1) % 3, n: r.n + 1 })), 6200)
    return () => { T.forEach(clearTimeout); if (next) clearTimeout(next) }
  }, [run, inView, touched])
  const g = GATILHOS[run.k]
  const pick = (k: number) => { setTouched(true); setRun(r => ({ k, n: r.n + 1 })) }
  return (
    <div ref={view} className="relative flex h-full flex-col">
      <div ref={box} className="relative flex items-center justify-between px-1 py-1">
        <div className="grid gap-2.5">
          {GATILHOS.map((x, j) => {
            const on = run.k === j
            return (
              <button key={x.t} ref={ins[j]} type="button" onClick={() => pick(j)} aria-pressed={on}
                className={`relative z-10 flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-[12px] font-medium transition-all duration-300 ${on ? 'border-transparent bg-card text-ink shadow-[0_0_0_4px_color-mix(in_srgb,var(--acc)_14%,transparent)]' : 'border-line bg-card/60 text-ink2 hover:text-ink'}`}>
                <span className="grid size-7 place-items-center rounded-full transition-colors" style={{ background: on ? x.c : `${x.c}22`, color: on ? '#fff' : x.c }}><x.I className="size-3.5" /></span>{x.t}
              </button>
            )
          })}
        </div>
        <div ref={hub} className={`relative z-10 grid size-16 place-items-center rounded-full border border-[#B9A3FF]/50 bg-[#1A1440] transition-all duration-500 ${step === 2 ? 'scale-110 shadow-[0_0_0_10px_rgba(124,92,255,.18),0_0_70px_rgba(124,92,255,.9)]' : 'shadow-[0_0_0_8px_rgba(124,92,255,.10),0_0_40px_rgba(124,92,255,.45)]'}`}>
          <span aria-hidden="true" className={`absolute inset-[5px] rounded-full border border-dashed border-[#B9A3FF]/50 transition-transform duration-[900ms] ${step >= 2 ? 'rotate-180' : ''}`} />
          <img src="assets/seven-symbol.png" alt="" className="w-[44%]" />
        </div>
        <div className="grid gap-2.5">
          {SAIDAS.map(([I, c, t], j) => {
            const on = step >= j + 3
            return (
              <span key={t} className="flex flex-col items-center gap-1">
                <span ref={outs[j]} className={`relative z-10 grid size-10 place-items-center rounded-full border bg-card transition-all duration-500 ${on ? 'scale-110 border-transparent' : 'border-line'}`} style={{ color: c, boxShadow: on ? `0 0 0 5px ${c}26, 0 0 24px ${c}66` : '0 0 0 5px color-mix(in srgb, var(--ink) 4%, transparent)' }}><I className="size-[17px]" />
                  {on && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-[#34C77B] text-white"><Check className="size-2.5" strokeWidth={3} /></motion.span>}
                </span>
                <span className="text-[10.5px] text-ink2">{t}</span>
              </span>
            )
          })}
        </div>
        {ins.map((r, j) => <AnimatedBeam key={`i${j}${run.n}`} container={box} from={r} to={hub} fromSide="right" toSide="left" duration={0.9} repeatDelay={9} dots={false} c1={GATILHOS[j].c} c2="#B9A3FF" active={run.k === j && step >= 1 && step < 3} hot={run.k === j} rail={0.1} />)}
        {outs.map((r, j) => <AnimatedBeam key={`o${j}${run.n}`} container={box} from={hub} to={r} fromSide="right" toSide="left" duration={0.75} repeatDelay={9} dots={false} c1="#B9A3FF" c2={SAIDAS[j][1]} active={step >= j + 2 && step < j + 4} hot={step >= j + 3} rail={0.1} />)}
      </div>
      <div className="relative mt-3 grid flex-1 content-start gap-2 overflow-hidden" style={{ maskImage: 'linear-gradient(180deg, #000 70%, transparent)' }}>
        <AnimatePresence initial={false}>
          {g.ev.map((e, j) => (j === 0 ? step >= 1 : step >= j + 2) && (
            <motion.div key={`${run.n}${j}`} layout initial={{ opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 360, damping: 30 }}><Toast {...e} /></motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* o aplicativo: abas de verdade, e o aviso do estagiário caindo na tela de tempos em tempos */
const APP_TABS: { t: string; items: { c: string; t: string; d: string; I: typeof Mail }[] }[] = [
  { t: 'Hoje', items: [
    { I: FileText, c: '#B9A3FF', t: 'Peça pronta para revisar', d: 'Ação de alimentos, minuta' },
    { I: UserRound, c: '#34C77B', t: 'Cliente enviou documentos', d: 'RG e comprovante de renda' },
    { I: CalendarDays, c: '#4C9BFF', t: 'Audiência sexta, 9h', d: 'Lembrete enviado à cliente' },
  ] },
  { t: 'Prazos', items: [
    { I: Bell, c: '#F2B705', t: 'Contestação vence amanhã', d: 'Vara de Família, 2 dias úteis' },
    { I: Bell, c: '#F2B705', t: 'Réplica em 5 dias', d: 'Ação de cobrança' },
    { I: Check, c: '#34C77B', t: 'Recurso protocolado', d: 'Ontem, 17h' },
  ] },
  { t: 'Clientes', items: [
    { I: UserRound, c: '#E05D8C', t: 'Maria Souza', d: 'Alimentos, aguardando audiência' },
    { I: UserRound, c: '#9C84FF', t: 'João Lima', d: 'Inventário, documentos ok' },
    { I: UserRound, c: '#4C9BFF', t: 'Ana Prado', d: 'Divórcio, minuta em revisão' },
  ] },
]
function AppMock() {
  const [tab, setTab] = useState(0), [ping, setPing] = useState(false), [touched, setTouched] = useState(false)
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { margin: '-10%' })
  useEffect(() => {
    if (!inView) return
    const a = setInterval(() => { setPing(true); setTimeout(() => setPing(false), 2600) }, 6000)
    const b = touched ? 0 : setInterval(() => setTab(t => (t + 1) % 3), 3400)
    return () => { clearInterval(a); if (b) clearInterval(b) }
  }, [inView, touched])
  const T = APP_TABS[tab]
  return (
    <div ref={view} className="relative h-[322px] overflow-hidden" style={{ maskImage: 'linear-gradient(180deg, #000 74%, transparent)' }}>
      <motion.div initial={{ y: 40 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }} className="mx-auto w-[236px]">
        <Iphone>
          <div className="relative flex size-full flex-col bg-[linear-gradient(180deg,#191433,#0D0B1A)] px-3.5 pt-11 text-white">
            <AnimatePresence>
              {ping && (
                <motion.div initial={{ y: -70, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -70, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  className="absolute inset-x-2 top-8 z-20 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#2A2350]/95 p-2 shadow-xl backdrop-blur">
                  <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-[#7C5CFF]"><img src="assets/seven-symbol.png" alt="" className="w-[55%]" /></span>
                  <span className="min-w-0"><span className="block text-[9px] font-medium">Estagiário de IA</span><span className="block truncate text-[8.5px] text-white/60">A contestação está pronta para revisar</span></span>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="flex items-center justify-between">
              <span><span className="block text-[10px] text-white/45">Segunda, 21</span><span className="block text-[15px] font-medium tracking-[-0.01em]">Seu escritório</span></span>
              <span className="grid size-7 place-items-center rounded-full bg-[#7C5CFF] text-[10px] font-medium">EC</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-white/[.06] p-1">
              {APP_TABS.map((x, j) => (
                <button key={x.t} type="button" onClick={() => { setTouched(true); setTab(j) }} className="relative rounded-lg py-1 text-[9.5px] font-medium">
                  {tab === j && <motion.span layoutId="app-tab" className="absolute inset-0 rounded-lg bg-[#7C5CFF]" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                  <span className={`relative ${tab === j ? 'text-white' : 'text-white/55'}`}>{x.t}</span>
                </button>
              ))}
            </div>
            <div className="mt-2.5 grid gap-1.5">
              <AnimatePresence mode="popLayout" initial={false}>
                {T.items.map((x, j) => (
                  <motion.div key={`${tab}${x.t}`} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.35, ease: EASE, delay: j * 0.05 }} className="flex items-center gap-2 rounded-xl bg-white/[.07] p-2">
                    <span className="grid size-6 shrink-0 place-items-center rounded-lg" style={{ background: `${x.c}2E`, color: x.c }}><x.I className="size-3" /></span>
                    <span className="min-w-0"><span className="block text-[9.5px] font-medium leading-tight">{x.t}</span><span className="block truncate text-[8.5px] text-white/50">{x.d}</span></span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </Iphone>
      </motion.div>
    </div>
  )
}
function SobMedida() {
  const cards = [
    { id: 'diag', I: Workflow, t: 'Automações sob medida', price: brl(PK.diag.p), sub: `diagnóstico, projetos a partir de ${brl(PK.diag.proj || 0)}`, vis: <Fluxo />, cap: 'Clique no que chegou e veja o resto acontecer sozinho. Nomes fictícios.' },
    { id: 'proto', I: Smartphone, t: 'Aplicativo sob medida', price: brl(PK.proto.p), sub: `protótipo, projetos a partir de ${brl(PK.proto.proj || 0)}`, vis: <AppMock />, cap: 'Toque nas abas. O seu aplicativo nasce do problema que só o seu escritório tem.' },
  ]
  return (
    <Section id="sob-medida" label="Sob medida">
      <SH k="Sob medida" title={<>O que se repete <span className="serif text-acc">vira ferramenta.</span></>} lead="Tarefas repetidas automatizadas e ferramentas próprias para o que os sistemas prontos não resolvem. Começa sempre por um diagnóstico ou protótipo, abatido do projeto." />
      <div className="mt-14 grid gap-3 md:grid-cols-2">
        {cards.map(({ id, I, t, price, sub, vis, cap }, j) => (
          <motion.div key={id} {...reveal(j * 0.06)}>
            <Spot className="h-full rounded-[28px]">
              <article className="flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-card">
                <div className="stage relative overflow-hidden border-b border-line p-5 pb-4">
                  <span aria-hidden="true" className="stage-dots absolute inset-0 opacity-60" style={{ maskImage: 'radial-gradient(ellipse at 50% 30%, #000, transparent 70%)' }} />
                  <div className="relative h-[338px]">{vis}</div><p className="relative mt-1 text-center text-[11.5px] text-mut">{cap}</p>
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <I className="size-6 text-acc" />
                  <h3 className="mt-5 text-[24px] font-medium tracking-[-0.02em] text-ink">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink2">{PK[id].d}</p>
                  <ul className="mt-5 grid gap-2 border-t border-line pt-5">{PK[id].inc.map(x => <li key={x} className="flex items-start gap-2 text-[14px] text-ink"><Check className="mt-0.5 size-3.5 shrink-0 text-acc" />{x}</li>)}</ul>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-8">
                    <div><p className="text-[28px] font-medium tracking-[-0.03em] text-ink">{price}</p><p className="text-[12.5px] text-mut">{sub}</p></div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => openOrc(id === 'diag' ? 'auto' : 'app')} className="inline-flex h-11 items-center gap-2 rounded-full border border-line2 px-5 text-[14px] font-medium text-ink transition hover:bg-bg">Calcular o orçamento<ArrowRight className="size-4" /></button>
                      <motion.button whileTap={{ scale: 0.9 }} type="button" onClick={() => cart.add(id)} aria-label={`Adicionar ${t} à sacola`} className="btn-ink grid size-11 place-items-center rounded-full">{cart.has(id) ? <Check className="size-4" /> : <Plus className="size-4" />}</motion.button>
                    </div>
                  </div>
                </div>
              </article>
            </Spot>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

/* ───────── Faixa final: fundo vivo, luz que segue o mouse ───────── */
function Chamada() {
  const [m, setM] = useState({ x: 50, y: 30 })
  return (
    <Section label="Comece agora" className="pt-0 md:pt-0">
      <motion.div {...reveal()} onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); setM({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }) }}
        className="stage relative isolate overflow-hidden rounded-[36px] border border-line p-10 text-center md:p-20">
        <span aria-hidden="true" className="absolute -inset-[40%] -z-10 opacity-70 [animation:spin_22s_linear_infinite]" style={{ background: 'conic-gradient(from 0deg, transparent 0deg, rgba(124,92,255,.45) 60deg, transparent 120deg, rgba(249,219,91,.16) 200deg, transparent 260deg, rgba(185,163,255,.35) 320deg, transparent 360deg)', filter: 'blur(60px)' }} />
        <span aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: `radial-gradient(420px circle at ${m.x}% ${m.y}%, color-mix(in srgb, var(--acc) 18%, transparent), transparent 60%)` }} />
        <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-60" style={{ backgroundImage: 'linear-gradient(color-mix(in srgb, var(--acc) 12%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--acc) 12%, transparent) 1px, transparent 1px)', backgroundSize: '44px 44px', maskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 75%)' }} />
        {[[8, 18, -12], [86, 22, 10], [14, 72, 8], [82, 70, -8]].map(([x, y, r], j) => (
          <motion.span key={j} aria-hidden="true" className="absolute hidden h-24 w-[68px] rounded-md border border-line bg-white p-2 shadow-xl md:block" style={{ left: `${x}%`, top: `${y}%`, rotate: r }} animate={{ y: [0, -10, 0] }} transition={{ duration: 5 + j, repeat: Infinity, ease: 'easeInOut' }}>
            <span className="block h-1.5 w-8 rounded bg-[#5B3FE0]" />{[90, 70, 85, 60].map((w, k) => <span key={k} className="mt-1.5 block h-1 rounded bg-[#15122B]/20" style={{ width: `${w}%` }} />)}
          </motion.span>
        ))}
        <h2 className="mx-auto max-w-[20ch] text-[clamp(30px,4vw,58px)] font-medium leading-[1.04] tracking-[-0.045em]">Quanto da sua semana vai para peças parecidas?</h2>
        <p className="mx-auto mt-4 max-w-[48ch] text-[17px] text-ink2">Conte quais peças você mais faz. A gente diz em quais áreas o estagiário ajuda mais e quanto custa.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#/tecnologia/montar" className="btn-ink inline-flex h-[52px] items-center gap-2 rounded-full px-7 text-[15.5px] font-medium">Montar o meu<ArrowRight className="size-4" /></a>
          <a href={href('contato')} className="inline-flex h-[52px] items-center gap-2 rounded-full border border-line2 px-7 text-[15.5px] font-medium text-ink hover:bg-card">Falar com a Seven<ArrowUpRight className="size-4" /></a>
        </div>
      </motion.div>
    </Section>
  )
}

export function TecnologiaPage() {
  return (
    <div>
      <Hero />
      <Semana />
      <ModeloMinuta />
      <Montar />
      <SobMedida />
      <OrcChamada f="tc" id="orcamento" />
      <Chamada />
      <Faq group="tecnologia" k="Tecnologia, perguntas" title={<>O que perguntam <span className="serif text-acc">sobre IA.</span></>} />
      <OtherFronts current="tc" />
    </div>
  )
}
