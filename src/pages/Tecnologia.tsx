import { useEffect, useRef, useState } from 'react'
import { useDark } from '@/lib/mode'
import { AnimatePresence, LayoutGroup, motion, useInView, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, CheckCheck, FileSpreadsheet, FileText, Globe, Mail, MessageCircle, Plus, Smartphone, Stamp, UserRound, Workflow } from 'lucide-react'
import { BR, Mono } from '@/components/presenca'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Spot } from '@/components/ui/fx'
import { AnimatedBeam } from '@/components/ui/beams'
import { Chip, type Pin, type Side } from '@/components/ui/chip'
import { Iphone } from '@/components/ui/magic'
import { OrcChamada, openOrc } from '@/components/Orcamento'
import { Logo } from '@/components/Logo'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'
import { AREAS, IA, PK, brl, iaFull, iaMo, lancOn, lp } from '@/data/catalog'
import { Briefcase, Building2, Gavel, Home, Landmark, Receipt, Scale, ShoppingBag, Umbrella, Users, type LucideIcon } from 'lucide-react'
const AREA_I: Record<string, LucideIcon> = { 'Família e Sucessões': Users, Cível: Scale, Trabalhista: Briefcase, Previdenciário: Umbrella, Imobiliário: Home, Empresarial: Building2, Tributário: Receipt, Consumidor: ShoppingBag, Criminal: Gavel, Bancário: Landmark }
import { cart, useCart } from '@/data/cart'
import { href } from '@/lib/router'
import { HeroEstagiario, Seta } from '@/heroes/Heroes'

/* ───────── Herói: o Seven escreve a peça e deixa a caneta na folha (a animação mora em src/heroes) ───────── */
function Hero() {
  return (
    <HeroEstagiario titulo="h-tc">
      <p className="olho">Tecnologia, Estagiário de IA</p>
      <h1 id="h-tc">O estagiário de IA que escreve <i>no seu padrão.</i></h1>
      <p className="t">Petições, contestações e contratos a partir das suas peças, no seu papel timbrado. Você revisa e assina.</p>
      <div className="acoes"><a className="btn" href="#/tecnologia/montar">Montar o meu estagiário<Seta /></a></div>
    </HeroEstagiario>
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
  const pinIn = [useRef<HTMLSpanElement | null>(null), useRef<HTMLSpanElement | null>(null), useRef<HTMLSpanElement | null>(null)], pinOut = useRef<HTMLSpanElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 85%'] })
  const [p, setP] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', v => setP(Math.round(v * 300) / 300))
  const on = (j: number) => p > 0.04 + j * 0.07
  const live = p > 0.03 && p < 0.995
  // o brilho do chip segue o mesmo relógio dos feixes (só as animações de CSS; os pinos já nascem sincronizados)
  useEffect(() => { if (!live) return; const t = requestAnimationFrame(() => hub.current?.querySelectorAll('.mm-sync, .mm-sync *').forEach(el => el.getAnimations().forEach(a => { if (a instanceof CSSAnimation) a.startTime = 0 }))); return () => cancelAnimationFrame(t) }, [live])
  const pins: Pin[] = [
    ...[-0.5, 0, 0.5].map((t, j) => ({ side: 'l' as const, t, on: live && on(j), sync: { at: j * 0.12 + 1.05, cycle: CYC } })),
    { side: 'r', t: -0.5 }, { side: 'r', t: 0, on: live && p > 0.25, sync: { at: 1.8, cycle: CYC } }, { side: 'r', t: 0.5 },
    { side: 't', t: -0.4 }, { side: 't', t: 0.4 }, { side: 'b', t: -0.4 }, { side: 'b', t: 0.4 },
  ]
  const anchors = [...pinIn.map(r => (el: HTMLSpanElement | null) => { r.current = el }), () => {}, (el: HTMLSpanElement | null) => { pinOut.current = el }]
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
                <div ref={hub} className="relative z-10 size-[156px] shrink-0">
                  <Chip pins={pins} anchors={anchors} live={live} className="mm-sync size-full" />
                  <span className="tag absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-mut">Estagiário de IA</span>
                </div>
              </div>
            </div>
          </div>
          <div ref={paper} className="relative z-10"><Papel p={p} /></div>
          <div className="hidden lg:block">
            {/* o sinal vai de cada fonte até o estagiário, para um instante no meio e segue para a peça */}
            {src.map((r, j) => <AnimatedBeam key={j} container={box} from={r} to={pinIn[j]} fromSide="right" toSide="center" duration={1.05} delay={j * 0.12} repeatDelay={CYC - 1.05} active={live} hot={on(j)} dots={false} />)}
            <AnimatedBeam container={box} from={pinOut} to={paper} fromSide="center" toSide="left" duration={1.15} delay={1.8} repeatDelay={CYC - 1.15} c1="#B9A3FF" c2="#F1ECFF" width={2} active={live} hot={p > 0.25} dots={false} tail={44} />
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
  // cada área liga num pino do chip, no lado que fica de frente para ela
  const pinRefs = useRef(AREAS.map(() => ({ current: null as HTMLSpanElement | null })))
  const RX = 41, RY = 39, ASP = 16 / 11
  const ang = (i: number) => (-90 + i * (360 / AREAS.length)) * (Math.PI / 180)
  const CYCM = 2.6
  const pins: Pin[] = [
    ...AREAS.map((a, i) => {
      const dx = Math.cos(ang(i)) * ASP, dy = Math.sin(ang(i)), cl = (v: number) => Math.max(-0.7, Math.min(0.7, v))
      const on = areas.includes(a), sync = { at: i * 0.26 + 1.5, cycle: CYCM }
      return Math.abs(dx) >= Math.abs(dy) ? { side: (dx > 0 ? 'r' : 'l') as Side, t: cl(dy / Math.abs(dx)), on, sync } : { side: (dy > 0 ? 'b' : 't') as Side, t: cl(dx / Math.abs(dy)), on, sync }
    }),
    { side: 't', t: -0.5 }, { side: 't', t: 0.5 }, { side: 'b', t: -0.5 }, { side: 'b', t: 0.5 },
  ]
  const anchors = pinRefs.current.map(r => (el: HTMLSpanElement | null) => { r.current = el })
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
              const on = areas.includes(a)
              return (
                <motion.button key={a} ref={el => { refs.current[i].current = el }} type="button" onClick={() => tog(a)} aria-pressed={on} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
                  className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-2.5 text-[13px] font-medium backdrop-blur transition-colors duration-300 ${on ? 'border-acc/60 bg-card text-ink shadow-[0_0_0_4px_rgba(124,92,255,.12),0_10px_34px_-8px_rgba(124,92,255,.55)] dark:bg-[#1A1440]' : 'border-line bg-card/80 text-ink2 hover:border-line2 hover:text-ink dark:bg-[#0E0C1C]/80'}`}
                  style={{ left: `${50 + RX * Math.cos(ang(i))}%`, top: `${50 + RY * Math.sin(ang(i))}%` }}>
                  <span className={`grid size-7 place-items-center rounded-full transition-colors duration-300 ${on ? 'bg-[#7C5CFF] text-white' : 'bg-ink/[.06] text-mut'}`}>{(() => { const Ic = AREA_I[a] || Scale; return <Ic className="size-3.5" /> })()}</span>{a}
                  <span className={`ml-0.5 grid size-4 place-items-center rounded-full transition-all duration-300 ${on ? 'bg-acc/20 text-acc' : 'text-mut/70'}`}>{on ? <Check className="size-3" strokeWidth={3} /> : <Plus className="size-3" />}</span>
                </motion.button>
              )
            })}
            <div ref={hub} className="absolute left-1/2 top-1/2 z-10 w-[25%] -translate-x-1/2 -translate-y-1/2">
              <Chip pins={pins} anchors={anchors} live={areas.length > 0} pulseKey={areas.join('|')} label={<Rolling v={`${areas.length} ${areas.length === 1 ? 'área' : 'áreas'}`} />} />
            </div>
            {AREAS.map((a, i) => <AnimatedBeam key={a} container={box} from={refs.current[i]} to={pinRefs.current[i]} toSide="center" duration={1.5} delay={i * 0.26} repeatDelay={CYCM - 1.5} active={areas.includes(a)} hot={areas.includes(a)} dots={false} rail={dark ? 0.1 : 0.16} c1="#7C5CFF" c2={dark ? '#F1ECFF' : '#8B6CFF'} width={1.5} />)}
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
/* automações: as quatro telas da tarefa, na ordem em que ela acontece (chegou, salvou, marcou, respondeu).
   Escolha por onde o contato chega e veja o resto acontecer sozinho. Nomes fictícios. */
type Rota = { k: string; I: typeof Mail; c: string; inApp: string; who: string; txt: string; row: [string, string, string]; dia: number; hora: number; outApp: string; outI: typeof Mail; outC: string; out: string }
const ROTAS: Rota[] = [
  { k: 'WhatsApp', I: MessageCircle, c: '#34C77B', inApp: 'WhatsApp', who: 'Maria Souza', txt: 'Oi! Queria saber sobre a pensão do meu filho.', row: ['Maria Souza', 'Família', 'WhatsApp'], dia: 3, hora: 1, outApp: 'WhatsApp', outI: MessageCircle, outC: '#34C77B', out: 'Maria, sua consulta ficou para quinta, 14h. Traga o RG e a certidão do seu filho.' },
  { k: 'Site', I: Globe, c: '#9C8CFF', inApp: 'Formulário do site', who: 'João Lima', txt: 'Inventário do meu pai. Por onde eu começo?', row: ['João Lima', 'Sucessões', 'Site'], dia: 1, hora: 0, outApp: 'E-mail', outI: Mail, outC: '#4C9BFF', out: 'João, separei terça às 10h. Traga a certidão de óbito, o RG e a matrícula do imóvel.' },
  { k: 'E-mail', I: Mail, c: '#4C9BFF', inApp: 'E-mail', who: 'Ana Reis', txt: 'Divórcio consensual. Gostaria de agendar uma conversa.', row: ['Ana Reis', 'Família', 'E-mail'], dia: 2, hora: 2, outApp: 'WhatsApp', outI: MessageCircle, outC: '#34C77B', out: 'Ana, sua consulta ficou para quarta, 16h. O link da chamada chega 1 hora antes.' },
]
const SEMANA = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'], HORAS = ['10h', '14h', '16h']
const OCUP: [number, number][] = [[0, 1], [2, 0], [4, 2], [1, 2]]
function Passo({ n, on, I, c, app, verbo, children }: { n: number; on: boolean; I: typeof Mail; c: string; app: string; verbo: string; children: React.ReactNode }) {
  return (
    <div className={`relative flex min-h-0 flex-col overflow-hidden rounded-2xl border bg-card p-3 transition-[border-color,box-shadow,opacity] duration-500 ${on ? 'border-[color-mix(in_srgb,var(--acc)_60%,transparent)] shadow-[0_0_0_4px_color-mix(in_srgb,var(--acc)_13%,transparent)]' : 'border-line opacity-80'}`}>
      <div className="flex items-center gap-2">
        <span className="grid size-6 shrink-0 place-items-center rounded-lg" style={{ background: `${c}24`, color: c }}><I className="size-3.5" /></span>
        <span className="hidden min-w-0 flex-1 truncate text-[11.5px] font-medium text-ink sm:block">{app}</span><span className="flex-1 sm:hidden" />
        <span className={`shrink-0 text-[10.5px] transition-colors ${on ? 'text-acc' : 'text-mut'}`}>{n}. {verbo}</span>
      </div>
      <div className="mt-2.5 min-h-0 flex-1">{children}</div>
    </div>
  )
}
function Fluxo() {
  const [k, setK] = useState(0), [n, setN] = useState(0), [step, setStep] = useState(0), [touched, setTouched] = useState(false)
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { margin: '-10%' })
  useEffect(() => {
    if (!inView) return
    setStep(0)
    const T = [200, 1100, 2000, 2900].map((ms, j) => setTimeout(() => setStep(j + 1), ms))
    const next = touched ? 0 : setTimeout(() => { setK(x => (x + 1) % ROTAS.length); setN(x => x + 1) }, 7200)
    return () => { T.forEach(clearTimeout); if (next) clearTimeout(next) }
  }, [k, n, inView, touched])
  const r = ROTAS[k]
  const pop = { initial: { opacity: 0, y: 8, scale: 0.97 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { type: 'spring' as const, stiffness: 380, damping: 30 } }
  const seta = (on: boolean, I: typeof Mail, pos: string) => (
    <span aria-hidden="true" className={`absolute z-10 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border transition-all duration-500 ${on ? 'scale-100 border-transparent bg-acc text-white' : 'scale-90 border-line bg-bg text-mut'}`} style={{ left: pos.split(' ')[0], top: pos.split(' ')[1] }}><I className="size-3" /></span>
  )
  return (
    <div ref={view} className="flex h-full flex-col">
      <div className="flex items-center gap-2">
        <span className="hidden text-[11.5px] text-mut sm:inline">Chega por</span>
        <div role="group" aria-label="Por onde o contato chega" className="inline-flex gap-1 rounded-full border border-line bg-card p-1">
          {ROTAS.map((x, j) => (
            <button key={x.k} type="button" aria-pressed={k === j} onClick={() => { setTouched(true); setK(j); setN(v => v + 1) }} className={`flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[11.5px] font-medium transition ${k === j ? 'bg-ink text-[var(--btn-ink)]' : 'text-ink2 hover:text-ink'}`}><x.I className="size-3.5" />{x.k}</button>
          ))}
        </div>
      </div>
      <div className="relative mt-3 grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-x-5 gap-y-4">
        <Passo n={1} on={step >= 1} I={r.I} c={r.c} app={r.inApp} verbo="chegou">
          <AnimatePresence mode="wait">{step >= 1 && (
            <motion.div key={`a${n}`} {...pop}>
              <p className="text-[10.5px] text-mut">{r.who}</p>
              <p className={`mt-1 rounded-xl rounded-tl-[4px] px-2.5 py-1.5 text-[11.5px] leading-snug text-ink ${r.inApp === 'WhatsApp' ? 'bg-[#34C77B]/15' : 'bg-bg'}`}>{r.txt}</p>
            </motion.div>
          )}</AnimatePresence>
        </Passo>
        <Passo n={2} on={step >= 2} I={FileSpreadsheet} c="#9C84FF" app="Planilha de contatos" verbo="salvou">
          <div className="grid text-[10px] leading-tight">
            <div className="grid grid-cols-[1.25fr_1fr_1fr] gap-1 border-b border-line pb-1 text-mut"><span>Nome</span><span>Área</span><span>Origem</span></div>
            {[['Carlos Dias', 'Trabalho', 'Google'], ['Lúcia Melo', 'Família', 'Indicação']].map(x => <div key={x[0]} className="grid grid-cols-[1.25fr_1fr_1fr] gap-1 border-b border-line py-1 text-ink2 opacity-60">{x.map(t => <span key={t} className="truncate">{t}</span>)}</div>)}
            <AnimatePresence>{step >= 2 && (
              <motion.div key={`b${n}`} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, ease: EASE }} className="-mx-1 grid grid-cols-[1.25fr_1fr_1fr] gap-1 rounded-md bg-acc/12 px-1 py-1 font-medium text-ink">{r.row.map(t => <span key={t} className="truncate">{t}</span>)}</motion.div>
            )}</AnimatePresence>
          </div>
        </Passo>
        <Passo n={4} on={step >= 4} I={r.outI} c={r.outC} app={r.outApp} verbo="respondeu">
          <AnimatePresence mode="wait">{step >= 4 && (
            <motion.div key={`d${n}`} {...pop} className="flex justify-end">
              <p className={`max-w-[95%] rounded-xl rounded-tr-[4px] px-2.5 py-1.5 text-[11.5px] leading-snug text-ink ${r.outApp === 'WhatsApp' ? 'bg-[#34C77B]/15' : 'bg-bg'}`}>{r.out}<span className="mt-0.5 flex justify-end"><CheckCheck className="size-3.5 text-[#53BDEB]" /></span></p>
            </motion.div>
          )}</AnimatePresence>
        </Passo>
        <Passo n={3} on={step >= 3} I={CalendarDays} c="#F2B705" app="Agenda do escritório" verbo="marcou">
          <div className="grid grid-cols-[22px_repeat(5,1fr)] gap-[3px] text-[9.5px]">
            <span />{SEMANA.map(d => <span key={d} className="text-center text-mut">{d}</span>)}
            {HORAS.map((h, hi) => [
              <span key={h} className="self-center text-mut">{h}</span>,
              ...SEMANA.map((d, di) => {
                const novo = step >= 3 && di === r.dia && hi === r.hora
                const occ = OCUP.some(([a, b]) => a === di && b === hi)
                return (
                  <span key={d + h} className={`relative h-[19px] rounded-[5px] ${occ ? 'bg-line2' : 'bg-bg'}`}>
                    {novo && <motion.span key={`c${n}`} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 420, damping: 24 }} className="absolute inset-0 grid place-items-center truncate rounded-[5px] bg-[#F2B705] px-0.5 text-[9px] font-medium text-[#2A2000]">{r.who.split(' ')[0]}</motion.span>}
                  </span>
                )
              }),
            ])}
          </div>
        </Passo>
        {seta(step >= 2, ArrowRight, '50% 25%')}
        {seta(step >= 3, ArrowDown, '75% 50%')}
        {seta(step >= 4, ArrowLeft, '50% 75%')}
      </div>
    </div>
  )
}

/* o aplicativo do cliente do escritório, com a marca do escritório (Prado Advocacia, fictício):
   o aviso de novidade, a fase do processo e o envio de documento pela câmera. */
const CENAS = ['Aviso de novidade', 'Fase do processo', 'Envio de documento']
const FASES: [string, string][] = [['Documentos reunidos', '02/01'], ['Petição protocolada', '09/01'], ['Audiência marcada', '12/02, 14h'], ['Acordo homologado', ''], ['Processo encerrado', '']]
function AppMock() {
  const [c, setC] = useState(0), [sub, setSub] = useState(0), [touched, setTouched] = useState(false)
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { margin: '-10%' })
  useEffect(() => {
    if (!inView) return
    setSub(0)
    const T = [700, 1600].map((ms, j) => setTimeout(() => setSub(j + 1), ms))
    const next = touched ? 0 : setTimeout(() => setC(x => (x + 1) % CENAS.length), 4200)
    return () => { T.forEach(clearTimeout); if (next) clearTimeout(next) }
  }, [c, inView, touched])
  const ink = BR.ink, paper = BR.paper, brass = BR.brass
  return (
    <div ref={view} className="relative flex h-full items-start justify-center gap-7">
      <ol className="hidden w-[176px] shrink-0 gap-1.5 self-center sm:grid" aria-label="O que o aplicativo faz">
        {CENAS.map((t, j) => (
          <li key={t}><button type="button" aria-pressed={c === j} onClick={() => { setTouched(true); setC(j) }} className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[12.5px] transition ${c === j ? 'bg-card text-ink shadow-[0_0_0_1px_var(--line)]' : 'text-ink2 hover:text-ink'}`}>
            <span className={`grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-medium ${c === j ? 'bg-ink text-[var(--btn-ink)]' : 'border border-line2'}`}>{j + 1}</span>{t}</button></li>
        ))}
      </ol>
      <div className="relative h-[322px] w-[228px] shrink-0 overflow-hidden" style={{ maskImage: 'linear-gradient(180deg, #000 80%, transparent)' }}>
        <motion.div initial={{ y: 40 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }}>
          <Iphone>
            <div className="relative size-full overflow-hidden" style={{ background: paper, color: ink }}>
              <div className="flex items-center gap-2 px-4 pb-3 pt-10" style={{ background: ink, color: paper }}>
                <Mono s={22} line={brass} /><span className="text-[11px] font-medium tracking-[0.16em]">PRADO</span>
                <span className="ml-auto grid size-6 place-items-center rounded-full text-[9px] font-medium" style={{ background: brass, color: ink }}>MS</span>
              </div>
              <AnimatePresence mode="wait">
                {c === 0 && (
                  <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="px-4 pt-4">
                    <p className="text-[10px] opacity-60">Olá, Maria</p>
                    <p className="text-[15px] font-medium leading-tight" style={{ fontFamily: 'var(--font-serif)' }}>Seu processo</p>
                    <div className="mt-3 rounded-2xl p-3" style={{ background: '#fff', boxShadow: '0 1px 0 rgba(15,42,37,.08)' }}>
                      <p className="text-[11px] font-medium">Divórcio consensual</p>
                      <p className="mt-0.5 text-[9.5px] opacity-60">Fase 3 de 5, audiência marcada</p>
                      <div className="mt-2 flex gap-1">{FASES.map((_, j) => <span key={j} className="h-1 flex-1 rounded-full" style={{ background: j < 3 ? brass : 'rgba(15,42,37,.12)' }} />)}</div>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-[9.5px]">
                      <div className="rounded-xl p-2.5" style={{ background: '#fff' }}><FileText className="size-3.5" style={{ color: brass }} /><p className="mt-1.5 font-medium">Documentos</p><p className="opacity-60">1 pendente</p></div>
                      <div className="rounded-xl p-2.5" style={{ background: '#fff' }}><MessageCircle className="size-3.5" style={{ color: brass }} /><p className="mt-1.5 font-medium">Conversa</p><p className="opacity-60">com a equipe</p></div>
                    </div>
                    <AnimatePresence>{sub >= 1 && (
                      <motion.div initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -90, opacity: 0 }} transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-x-2 top-8 z-20 flex items-start gap-2 rounded-2xl p-2.5 text-white shadow-xl" style={{ background: 'rgba(23,32,30,.94)' }}>
                        <span className="grid size-6 shrink-0 place-items-center rounded-lg" style={{ background: ink, boxShadow: `inset 0 0 0 1px ${brass}` }}><Mono s={16} line={brass} /></span>
                        <span className="min-w-0"><span className="flex justify-between text-[9px] opacity-70"><span>Prado Advocacia</span><span>agora</span></span><span className="block text-[10px] font-medium leading-snug">Seu processo teve uma novidade</span><span className="block text-[9px] leading-snug opacity-70">A audiência foi marcada para 12/02, às 14h.</span></span>
                      </motion.div>
                    )}</AnimatePresence>
                  </motion.div>
                )}
                {c === 1 && (
                  <motion.div key="fase" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35, ease: EASE }} className="px-4 pt-4">
                    <p className="text-[15px] font-medium leading-tight" style={{ fontFamily: 'var(--font-serif)' }}>Divórcio consensual</p>
                    <p className="text-[9.5px] opacity-60">Vara de Família, atualizado hoje</p>
                    <ol className="mt-3 grid">{FASES.map(([t, d], j) => {
                      const done = j < 2 || (j === 2 && sub >= 1), cur = j === 2
                      return (
                        <li key={t} className="relative grid grid-cols-[18px_1fr] gap-2 pb-2.5">
                          {j < FASES.length - 1 && <span className="absolute bottom-0 left-[8.5px] top-[18px] w-px" style={{ background: j < 2 ? brass : 'rgba(15,42,37,.15)' }} />}
                          <span className="relative grid size-[18px] place-items-center rounded-full" style={{ background: done ? brass : 'transparent', boxShadow: done ? undefined : 'inset 0 0 0 1.5px rgba(15,42,37,.25)' }}>
                            {done && <Check className="size-2.5" style={{ color: ink }} strokeWidth={3} />}
                            {cur && sub >= 1 && <motion.span initial={{ scale: 1, opacity: 0.6 }} animate={{ scale: 2.1, opacity: 0 }} transition={{ duration: 1.4, repeat: Infinity }} className="absolute inset-0 rounded-full" style={{ background: brass }} />}
                          </span>
                          <span className="text-[10.5px] leading-tight"><span className={`block ${cur ? 'font-medium' : ''}`} style={{ opacity: j > 2 ? 0.45 : 1 }}>{t}</span>{d && <span className="block text-[9px] opacity-60">{d}</span>}</span>
                        </li>
                      )
                    })}</ol>
                  </motion.div>
                )}
                {c === 2 && (
                  <motion.div key="doc" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35, ease: EASE }} className="px-4 pt-4">
                    <p className="text-[15px] font-medium leading-tight" style={{ fontFamily: 'var(--font-serif)' }}>Enviar documento</p>
                    <p className="text-[9.5px] opacity-60">Comprovante de renda</p>
                    <div className="relative mt-2.5 grid h-[104px] place-items-center overflow-hidden rounded-2xl" style={{ background: '#1B2422' }}>
                      <div className="h-[76px] w-[58px] rounded-[4px] bg-[#EDE9DF] p-2">{[1, 0.8, 0.9, 0.6, 0.85, 0.5].map((w, j) => <span key={j} className="mb-1.5 block h-[3px] rounded-full bg-[#0F2A25]/25" style={{ width: `${w * 100}%` }} />)}</div>
                      {['left-5 top-3 border-l-2 border-t-2', 'right-5 top-3 border-r-2 border-t-2', 'bottom-3 left-5 border-b-2 border-l-2', 'bottom-3 right-5 border-b-2 border-r-2'].map(p => <span key={p} className={`absolute size-4 rounded-[3px] ${p}`} style={{ borderColor: brass }} />)}
                      <AnimatePresence>{sub === 1 && <motion.span initial={{ opacity: 0.9 }} animate={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0 bg-white" />}</AnimatePresence>
                    </div>
                    <AnimatePresence mode="wait">{sub < 2 ? (
                      <motion.div key="cam" exit={{ opacity: 0 }} className="mt-2.5 flex justify-center"><span className="grid size-10 place-items-center rounded-full" style={{ boxShadow: `inset 0 0 0 2px ${ink}` }}><span className="size-7 rounded-full" style={{ background: ink }} /></span></motion.div>
                    ) : (
                      <motion.div key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-2.5 flex items-center gap-2 rounded-xl p-2.5 text-[10px]" style={{ background: '#fff' }}>
                        <span className="grid size-6 place-items-center rounded-full" style={{ background: brass }}><Check className="size-3" style={{ color: ink }} strokeWidth={3} /></span>
                        <span><span className="block font-medium">Enviado para a equipe</span><span className="block opacity-60">Falta: certidão de casamento</span></span>
                      </motion.div>
                    )}</AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Iphone>
        </motion.div>
      </div>
    </div>
  )
}

function SobMedida() {
  const cards = [
    { id: 'diag', I: Workflow, t: 'Automações sob medida', price: brl(PK.diag.p), sub: `diagnóstico, projetos a partir de ${brl(PK.diag.proj || 0)}`, vis: <Fluxo />, cap: 'Escolha por onde o contato chega e veja o resto acontecer sozinho. Nomes fictícios.' },
    { id: 'proto', I: Smartphone, t: 'Aplicativo sob medida', price: brl(PK.proto.p), sub: `protótipo, projetos a partir de ${brl(PK.proto.proj || 0)}`, vis: <AppMock />, cap: 'O aplicativo do seu cliente, com a marca do seu escritório. Exemplo fictício.' },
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
                  <div className="relative h-[410px] sm:h-[338px]">{vis}</div><p className="relative mt-1 text-center text-[11.5px] text-mut">{cap}</p>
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
