import { useRef, useState } from 'react'
import { useDark } from '@/lib/mode'
import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Bell, CalendarDays, Check, FileSpreadsheet, FileText, Globe, Mail, MessageCircle, MousePointerClick, Plus, Smartphone, Stamp, UserRound, Workflow } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Spot, Words } from '@/components/ui/fx'
import { AnimatedBeam } from '@/components/ui/beams'
import { AnimatedList, Iphone } from '@/components/ui/magic'
import { ChipTeardown } from '@/components/ChipTeardown'
import { Logo } from '@/components/Logo'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'
import { AREAS, IA, PK, brl, iaFull, iaMo, lancOn, lp } from '@/data/catalog'
import { cart, useCart } from '@/data/cart'
import { href } from '@/lib/router'

/* ───────── Herói: o estagiário desmontado em camadas ───────── */
function Hero() {
  const [open, setOpen] = useState(false)
  return (
    <section aria-labelledby="h-tc" data-mode="dark" className="relative isolate overflow-hidden pt-[72px] text-[#EDEBFA]" style={{ background: 'radial-gradient(70% 80% at 70% 45%, #221A4D, #0C0B18 62%, #07070D)' }}>
      <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-40" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.08) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'radial-gradient(ellipse 70% 60% at 65% 50%, #000, transparent)' }} />
      <div className="mx-auto grid max-w-[1400px] gap-2 px-5 pb-14 pt-4 md:px-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[.92fr_1.08fr] lg:items-center lg:pb-8">
        <div className="order-2 lg:order-1">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="tag text-white/45">Tecnologia · Estagiário de IA</motion.p>
          <h1 id="h-tc" className="mt-6 text-[clamp(44px,5.2vw,86px)] font-medium leading-[0.98] tracking-[-0.055em]">
            <Words text="Um estagiário que escreve" className="block" delay={0.1} />
            <motion.span className="serif block text-[#B9A3FF]" initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}>no seu padrão.</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-8 max-w-[46ch] text-[18px] leading-relaxed text-white/70">Ele aprende com as suas peças, usa o seu papel timbrado e entrega a minuta pronta. Você revisa e assina. As peças parecidas param de tomar a sua semana.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.75 }} className="mt-10 flex flex-wrap gap-3">
            <a href="#/tecnologia/montar" className="group inline-flex h-[54px] items-center gap-2 rounded-full bg-white px-6 text-[15.5px] font-medium text-[#0C0B18] transition active:scale-[.98]">Montar o meu estagiário<ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" /></a>
            <a href="#/tecnologia/como" className="inline-flex h-[54px] items-center rounded-full border border-white/20 px-6 text-[15.5px] font-medium transition hover:bg-white/10">Ver como funciona</a>
          </motion.div>
          <motion.button type="button" onClick={() => setOpen(o => !o)} aria-pressed={open} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 flex items-center gap-4 text-left">
            <span className="relative grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/5"><span className="absolute inset-0 animate-ping rounded-full border border-[#B9A3FF]/40 [animation-duration:2.6s]" /><MousePointerClick className="size-[17px]" /></span>
            <span className="text-[14px] leading-snug text-white/60"><b className="block font-medium text-white">{open ? 'Montar de novo' : 'Veja do que ele é feito'}</b>{open ? 'Ou role a página.' : 'Clique no chip para desmontar.'}</span>
          </motion.button>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.3, ease: EASE, delay: 0.1 }} className="order-1 lg:order-2">
          <ChipTeardown open={open} onToggle={() => setOpen(o => !o)} className="h-[min(86vw,560px)] w-full lg:h-[620px]" />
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
function Semana() {
  const [com, setCom] = useState(false)
  const rows = SEM.map(d => {
    if (!com) return d
    const out: Bloco[] = []
    d.forEach(b => { if (b.c === 'r') { out.push({ ...b, t: 'Revisar', w: Math.round(b.w * 0.28), c: 'v' }); out.push({ k: b.k + 'l', t: 'Tempo livre', w: Math.round(b.w * 0.72), c: 'l' }) } else out.push(b) })
    return out
  })
  return (
    <Section id="semana" label="A sua semana">
      <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <SH className="md:grid-cols-1" k="O que muda" title={<>A redação vira <span className="serif text-acc">revisão.</span></>} lead="O estagiário faz o primeiro rascunho. O tempo que ia para escrever volta para atender, captar e advogar." />
          <div role="tablist" aria-label="Comparar a semana" className="mt-8 inline-flex rounded-full border border-line bg-card p-1">
            {[[false, 'Hoje'], [true, 'Com o estagiário']].map(([v, t]) => (
              <button key={t as string} role="tab" aria-selected={com === v} type="button" onClick={() => setCom(v as boolean)} className="relative h-10 rounded-full px-5 text-[14px] font-medium">
                {com === v && <motion.span layoutId="sem-pill" className="absolute inset-0 rounded-full bg-acc" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <span className={`relative ${com === v ? 'text-onacc' : 'text-ink2'}`}>{t as string}</span>
              </button>
            ))}
          </div>
        </div>
        <motion.div {...reveal(0.08)} className="rounded-[28px] border border-line bg-card p-5 md:p-7" style={{ boxShadow: 'var(--shadow)' }}>
          <LayoutGroup>
            <div className="grid gap-2.5">
              {rows.map((d, i) => (
                <div key={DIAS[i]} className="grid grid-cols-[38px_1fr] items-center gap-3">
                  <span className="tag text-mut">{DIAS[i]}</span>
                  <div className="flex h-11 gap-1.5 overflow-hidden">
                    {d.map(b => (
                      <motion.span layout key={b.k} transition={{ type: 'spring', stiffness: 260, damping: 30 }} className={`flex min-w-0 items-center overflow-hidden whitespace-nowrap rounded-xl px-3 text-[12.5px] font-medium ${COR[b.c]}`} style={{ flexGrow: b.w, flexBasis: 0 }}>
                        <span className="truncate">{b.t}</span>
                      </motion.span>
                    ))}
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
        <div className="mx-auto mt-0.5 w-40 border-t border-[#1B1A24]/40 pt-1">Advogada · OAB/UF 00.000</div>
      </div>
      <div className="absolute inset-x-[9%] bottom-[4%] flex justify-between border-t border-[#1B1A24]/10 pt-1.5 font-sans text-[7.5px] text-[#1B1A24]/45"><span>Rua do Escritório, 100 · Centro</span><span>1/3</span></div>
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
function ModeloMinuta() {
  const ref = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), hub = useRef<HTMLDivElement>(null), paper = useRef<HTMLDivElement>(null)
  const src = [useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null)]
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 85%'] })
  const [p, setP] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', v => setP(Math.round(v * 300) / 300))
  const on = (j: number) => p > 0.04 + j * 0.07
  return (
    <section id="como" aria-labelledby="h-como" ref={ref} className="relative lg:h-[230vh]">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-10 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:pb-6 lg:pt-[84px]">
        <div ref={box} className="relative grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,390px)] lg:gap-20">
          <div>
            <SH className="md:grid-cols-1" k="Como funciona" title={<>As suas fontes entram. <span className="serif text-acc">A sua peça sai.</span></>} lead="Role a página: o estagiário junta o seu modelo, o seu papel timbrado e os dados do caso numa minuta pronta para você revisar e assinar." />
            {/* o diagrama: três fontes, o estagiário no meio */}
            <div className="mt-10 flex items-center gap-10 md:gap-16">
              <div className="grid gap-5">
                {FONTES.map(({ I, t, d }, j) => (
                  <div key={t} className={`flex items-center justify-end gap-4 text-right transition-opacity duration-500 ${on(j) ? 'opacity-100' : 'opacity-45'}`}>
                    <span className="min-w-0"><span className="block text-[15px] font-medium leading-tight text-ink">{t}</span><span className="block text-[13px] text-mut">{d}</span></span>
                    <Node I={I} on={on(j)} r={src[j]} />
                  </div>
                ))}
              </div>
              <div ref={hub} className="relative z-10 ml-auto grid size-[88px] shrink-0 place-items-center rounded-full border border-acc/40 bg-[#15122B] shadow-[0_0_0_10px_color-mix(in_srgb,var(--acc)_10%,transparent),0_0_60px_rgba(124,92,255,.45)] lg:mr-[-44px]">
                <img src="assets/seven-symbol.png" alt="" className="w-[46%]" />
                <motion.span aria-hidden="true" className="absolute inset-[-10px] rounded-full border border-acc/30" animate={p > 0.2 && p < 0.9 ? { scale: [1, 1.18], opacity: [0.8, 0] } : { opacity: 0 }} transition={{ duration: 1.6, repeat: Infinity }} />
                <span className="tag absolute -bottom-8 whitespace-nowrap text-mut">Estagiário de IA</span>
              </div>
            </div>
          </div>
          <div ref={paper} className="relative z-10"><Papel p={p} /></div>
          <div className="hidden lg:block">
            {src.map((r, j) => <AnimatedBeam key={j} container={box} from={r} to={hub} fromSide="right" toSide="left" duration={2.2} delay={j * 0.35} active={on(j)} hot={on(j)} />)}
            <AnimatedBeam container={box} from={hub} to={paper} fromSide="right" toSide="left" duration={2.2} delay={0.4} c1="#B9A3FF" c2="#E6DCFF" width={2} active={p > 0.25} hot={p > 0.25} />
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
        <motion.div {...reveal()} className="stage relative overflow-hidden rounded-[30px] border border-line">
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-acc/15" />
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 size-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-acc/20 [animation:spin_40s_linear_infinite]" />
          <div ref={box} className="relative hidden aspect-[16/11] md:block">
            {AREAS.map((a, i) => {
              const ang = (-90 + i * (360 / AREAS.length)) * (Math.PI / 180)
              const on = areas.includes(a)
              return (
                <motion.button key={a} ref={el => { refs.current[i].current = el }} type="button" onClick={() => tog(a)} aria-pressed={on} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
                  className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 text-[13px] font-medium transition-colors duration-300 ${on ? 'border-acc/50 bg-card text-ink shadow-[0_0_28px_rgba(124,92,255,.35)] dark:bg-[#1A1440]' : 'border-line bg-card/70 text-ink2 hover:border-line2 hover:text-ink dark:bg-[#0E0C1C]'}`}
                  style={{ left: `${50 + 40 * Math.cos(ang)}%`, top: `${50 + 40 * Math.sin(ang)}%` }}>
                  <span className={`grid size-6 place-items-center rounded-full transition-colors ${on ? 'bg-[#7C5CFF] text-white' : 'bg-ink/[.06] text-mut'}`}>{on ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}</span>{a}
                </motion.button>
              )
            })}
            <motion.div ref={hub} key={n} initial={{ scale: 0.92 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 380, damping: 14 }} className="absolute left-1/2 top-1/2 z-10 grid size-[20%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#B9A3FF]/50 text-center" style={{ background: 'radial-gradient(circle at 35% 30%, #6B4DF0, #1E1650 72%)', boxShadow: `0 0 0 10px rgba(124,92,255,.10), 0 0 0 22px rgba(124,92,255,.05), 0 0 ${40 + areas.length * 8}px rgba(124,92,255,${0.3 + areas.length * 0.05})` }}>
              <span><img src="assets/seven-symbol.png" alt="" className="mx-auto w-[38%]" /><span className="mt-1.5 block text-[12.5px] text-white/80">{areas.length} {areas.length === 1 ? 'área' : 'áreas'}</span></span>
            </motion.div>
            {AREAS.map((a, i) => <AnimatedBeam key={a} container={box} from={refs.current[i]} to={hub} fromSide="center" toSide="center" duration={2.2 + (i % 3) * 0.35} delay={i * 0.15} active={areas.includes(a)} hot={areas.includes(a)} dots={false} c1="#7C5CFF" c2={dark ? '#E6DCFF' : '#A58CFF'} />)}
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
          <button type="button" disabled={!areas.length} onClick={() => cart.add('ia', areas)} className="btn-ink mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-full text-[15px] font-medium transition active:scale-[.97] disabled:opacity-40" style={{ marginTop: 28 }}>{inCart ? 'Atualizar no carrinho' : 'Adicionar ao carrinho'}<Plus className="size-4" /></button>
          <p className="mt-3 text-center text-[12.5px] text-mut">Pix ou cartão. A gente combina o envio dos modelos pelo WhatsApp.</p>
        </motion.aside>
      </div>
    </Section>
  )
}

/* ───────── Sob medida: a automação acontecendo e um aplicativo de verdade na tela ───────── */
const EVENTOS: { I: typeof Mail; c: string; t: string; d: string; q: string }[] = [
  { I: MessageCircle, c: '#34C77B', t: 'Mensagem no WhatsApp', d: 'Maria quer saber sobre pensão', q: 'agora' },
  { I: FileSpreadsheet, c: '#7C5CFF', t: 'Contato salvo na planilha', d: 'Área: Família · origem: Google', q: 'agora' },
  { I: CalendarDays, c: '#F2B705', t: 'Consulta marcada na agenda', d: 'Quinta, 14h · confirmação enviada', q: '1 min' },
  { I: Stamp, c: '#E05D8C', t: 'Contrato enviado para assinatura', d: 'Honorários · assinatura digital', q: '2 min' },
  { I: Bell, c: '#4C9BFF', t: 'Lembrete para a cliente', d: 'Documentos para levar na consulta', q: '3 min' },
]
function Toast({ I, c, t, d, q }: (typeof EVENTOS)[number]) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-card/95 p-3 shadow-[0_10px_30px_-14px_rgba(21,18,43,.35)] backdrop-blur">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl" style={{ background: `${c}26`, color: c }}><I className="size-[17px]" /></span>
      <span className="min-w-0 flex-1"><span className="flex items-center gap-2 text-[13px] font-medium text-ink">{t}<span className="text-[11px] font-normal text-mut">{q}</span></span><span className="block truncate text-[12px] text-ink2">{d}</span></span>
    </div>
  )
}
function Fluxo() {
  const box = useRef<HTMLDivElement>(null), hub = useRef<HTMLDivElement>(null)
  const ins = [useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null)]
  const outs = [useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null)]
  const node = (I: typeof Mail, c: string, t: string, r: React.Ref<HTMLSpanElement>) => (
    <span className="flex flex-col items-center gap-1">
      <span ref={r} className="relative z-10 grid size-10 place-items-center rounded-full border border-line bg-card shadow-[0_0_0_5px_color-mix(in_srgb,var(--ink)_4%,transparent)]" style={{ color: c }}><I className="size-[18px]" /></span>
      <span className="text-[11px] text-ink2">{t}</span>
    </span>
  )
  return (
    <div className="relative">
      <div ref={box} className="relative flex items-center justify-between px-2 py-2">
        <div className="grid gap-3">{node(MessageCircle, '#34C77B', 'WhatsApp', ins[0])}{node(Globe, '#9C8CFF', 'Site', ins[1])}{node(Mail, '#4C9BFF', 'E-mail', ins[2])}</div>
        <div ref={hub} className="relative z-10 grid size-16 place-items-center rounded-full border border-[#B9A3FF]/50 bg-[#1A1440] shadow-[0_0_0_8px_rgba(124,92,255,.10),0_0_40px_rgba(124,92,255,.5)]"><img src="assets/seven-symbol.png" alt="" className="w-[46%]" /></div>
        <div className="grid gap-3">{node(FileSpreadsheet, '#B9A3FF', 'Planilha', outs[0])}{node(CalendarDays, '#F2B705', 'Agenda', outs[1])}{node(Stamp, '#E05D8C', 'Contrato', outs[2])}</div>
        {ins.map((r, j) => <AnimatedBeam key={'i' + j} container={box} from={r} to={hub} fromSide="right" toSide="left" duration={2.4} delay={j * 0.5} dots={false} c1="#34C77B" c2="#B9A3FF" />)}
        {outs.map((r, j) => <AnimatedBeam key={'o' + j} container={box} from={hub} to={r} fromSide="right" toSide="left" duration={2.4} delay={0.9 + j * 0.5} dots={false} c1="#B9A3FF" c2="#F2B705" />)}
      </div>
      <div className="relative mt-2 h-[128px] overflow-hidden" style={{ maskImage: 'linear-gradient(180deg, #000 50%, transparent)' }}>
        <AnimatedList delay={1500}>{EVENTOS.map(e => <Toast key={e.t} {...e} />)}</AnimatedList>
      </div>
    </div>
  )
}
const AGENDA: { c: string; t: string; d: string; I: typeof Mail }[] = [
  { I: Bell, c: '#F2B705', t: 'Prazo amanhã', d: 'Contestação · Vara de Família' },
  { I: FileText, c: '#B9A3FF', t: 'Peça pronta para revisar', d: 'Ação de alimentos · minuta' },
  { I: UserRound, c: '#34C77B', t: 'Cliente enviou documentos', d: 'RG e comprovante de renda' },
  { I: CalendarDays, c: '#4C9BFF', t: 'Audiência sexta, 9h', d: 'Lembrete enviado à cliente' },
]
function AppMock() {
  return (
    <div className="relative h-[322px] overflow-hidden" style={{ maskImage: 'linear-gradient(180deg, #000 72%, transparent)' }}>
      <motion.div initial={{ y: 40 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }} className="mx-auto w-[236px]">
        <Iphone>
          <div className="flex size-full flex-col bg-[linear-gradient(180deg,#191433,#0D0B1A)] px-3.5 pt-11 text-white">
            <div className="flex items-center justify-between">
              <span><span className="block text-[10px] text-white/45">Segunda, 21</span><span className="block text-[15px] font-medium tracking-[-0.01em]">Seu escritório</span></span>
              <span className="grid size-7 place-items-center rounded-full bg-[#7C5CFF] text-[10px] font-medium">EC</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {[['3', 'prazos'], ['2', 'peças'], ['5', 'clientes']].map(([n, t]) => <span key={t} className="rounded-xl bg-white/[.06] px-2 py-1.5"><span className="block text-[14px] font-medium">{n}</span><span className="block text-[8.5px] text-white/50">{t} hoje</span></span>)}
            </div>
            <p className="mt-3 text-[9.5px] text-white/45">Agora</p>
            <div className="mt-1.5">
              <AnimatedList delay={1700}>
                {AGENDA.map(x => (
                  <div key={x.t} className="flex items-center gap-2 rounded-xl bg-white/[.07] p-2">
                    <span className="grid size-6 shrink-0 place-items-center rounded-lg" style={{ background: `${x.c}2E`, color: x.c }}><x.I className="size-3" /></span>
                    <span className="min-w-0"><span className="block text-[9.5px] font-medium leading-tight">{x.t}</span><span className="block truncate text-[8.5px] text-white/50">{x.d}</span></span>
                  </div>
                ))}
              </AnimatedList>
            </div>
          </div>
        </Iphone>
      </motion.div>
    </div>
  )
}
function SobMedida() {
  const cards = [
    { id: 'diag', I: Workflow, t: 'Automações sob medida', price: brl(PK.diag.p), sub: `diagnóstico · projetos a partir de ${brl(PK.diag.proj || 0)}`, vis: <Fluxo />, cap: 'Exemplo com nomes fictícios: uma mensagem chega e o resto acontece sozinho.' },
    { id: 'proto', I: Smartphone, t: 'Aplicativo sob medida', price: brl(PK.proto.p), sub: `protótipo · projetos a partir de ${brl(PK.proto.proj || 0)}`, vis: <AppMock />, cap: 'Exemplo de tela. O seu aplicativo nasce do problema que só o seu escritório tem.' },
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
                      <a href={href('contato')} className="inline-flex h-11 items-center gap-2 rounded-full border border-line2 px-5 text-[14px] font-medium text-ink transition hover:bg-bg">Contar o meu caso</a>
                      <motion.button whileTap={{ scale: 0.9 }} type="button" onClick={() => cart.add(id)} aria-label={`Adicionar ${t} ao carrinho`} className="btn-ink grid size-11 place-items-center rounded-full">{cart.has(id) ? <Check className="size-4" /> : <Plus className="size-4" />}</motion.button>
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
      <Chamada />
      <Faq group="tecnologia" k="Tecnologia · perguntas" title={<>O que perguntam <span className="serif text-acc">sobre IA.</span></>} />
      <OtherFronts current="tc" />
    </div>
  )
}
