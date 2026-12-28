import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Bell, Check, ClipboardCheck, FileSpreadsheet, FileText, Mail, MessageCircle, MonitorSmartphone, Plus, Scale, Smartphone, Workflow } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Spot, Words } from '@/components/ui/fx'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'
import { AREAS, IA, PK, brl, iaFull, iaMo, lancOn, lp } from '@/data/catalog'
import { cart, useCart } from '@/data/cart'
import { href } from '@/lib/router'

/* ───────── O herói: três camadas de vidro que viram uma minuta ───────── */
const LAYERS = [
  { k: 'modelo', t: 'Sua peça-modelo', d: 'De 3 a 10 peças por área, sem dados de clientes.' },
  { k: 'timbrado', t: 'Seu papel timbrado', d: 'Cabeçalho, logo e o jeito de escrever do escritório.' },
  { k: 'minuta', t: 'Minuta pronta', d: 'No seu padrão, para você revisar e assinar.' },
]
function Plate({ i, spread }: { i: number; spread: MotionValue<number> }) {
  const z = useTransform(spread, v => (i - 1) * 104 * v)
  const transform = useMotionTemplate`rotateX(58deg) rotateZ(-38deg) translateZ(${z}px)`
  const top = i === 2, mid = i === 1
  return (
    <motion.div style={{ transform }} className="absolute left-1/2 top-1/2 -ml-[min(36vw,190px)] -mt-[min(25vw,132px)] h-[min(50vw,264px)] w-[min(72vw,380px)] [transform-style:preserve-3d] md:left-[36%]">
      <div className={`relative size-full overflow-hidden rounded-[20px] border ${top ? 'border-white/80 bg-[#F7F5FF]' : mid ? 'border-[#B9A3FF]/50 bg-[#33287A]/90' : 'border-[#B9A3FF]/35 bg-[#271D5A]/90'}`} style={{ boxShadow: top ? '0 30px 60px -20px rgba(124,92,255,.65)' : '0 20px 50px -25px rgba(0,0,0,.8)' }}>
        {i === 0 && <div className="grid gap-[9%] p-[9%] pt-[12%]">{[78, 92, 64, 86, 52].map((w, j) => <span key={j} className="h-[7px] rounded-full bg-white/20" style={{ width: `${w}%` }} />)}</div>}
        {mid && <>
          <div className="flex h-[20%] items-center gap-2 bg-[#7C5CFF] px-[6%]"><span className="size-3.5 rounded-full bg-white" /><span className="font-mono text-[9px] tracking-[0.2em] text-white">SEU ESCRITÓRIO</span></div>
          <div className="absolute inset-x-[6%] bottom-[10%] h-px bg-[#B9A3FF]/60" />
        </>}
        {top && <>
          <div className="h-[16%] bg-[#5B3FE0]" />
          <div className="grid gap-[7%] p-[8%]">{[70, 92, 84, 60, 88].map((w, j) => <span key={j} className="h-[6px] rounded-full" style={{ width: `${w}%`, background: j === 3 ? '#F9DB5B' : 'rgba(31,20,64,.25)' }} />)}</div>
          <span className="absolute bottom-[10%] right-[7%] grid size-8 place-items-center rounded-full bg-[#5B3FE0] text-white"><Check className="size-4" /></span>
        </>}
      </div>
    </motion.div>
  )
}
function LayerStack() {
  const box = useRef<HTMLDivElement>(null)
  const hov = useSpring(0, { stiffness: 110, damping: 16 })
  const { scrollY } = useScroll()
  const merge = useTransform(scrollY, [0, 650], [0, 1], { clamp: true })
  const spread = useTransform([hov, merge] as MotionValue<number>[], ([h, m]: number[]) => (1 + h * 0.5) * (1 - m))
  const rx = useSpring(0, { stiffness: 80, damping: 18 }), ry = useSpring(0, { stiffness: 80, damping: 18 })
  const [open, setOpen] = useState(false)
  useMotionValueEvent(spread, 'change', v => setOpen(v > 1.2))
  return (
    <div ref={box} className="relative h-[min(92vw,560px)] w-full select-none [perspective:1300px]"
      onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); rx.set(((e.clientY - r.top) / r.height - 0.5) * -10); ry.set(((e.clientX - r.left) / r.width - 0.5) * 12) }}
      onPointerEnter={() => hov.set(1)} onPointerLeave={() => { hov.set(0); rx.set(0); ry.set(0) }} onClick={() => hov.set(hov.get() > 0.5 ? 0 : 1)}>
      <span aria-hidden="true" className="absolute left-1/2 top-[58%] h-[40%] w-[70%] -translate-x-1/2 rounded-full bg-[#7C5CFF]/35 blur-[70px]" />
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="absolute inset-0 [transform-style:preserve-3d]">
        {[0, 1, 2].map(i => <Plate key={i} i={i} spread={spread} />)}
      </motion.div>
      <ul className="pointer-events-none absolute right-0 top-0 hidden h-full flex-col justify-center gap-3 md:flex">
        {[...LAYERS].reverse().map((l, j) => (
          <motion.li key={l.k} animate={{ opacity: open ? 1 : 0.75, x: open ? -6 : 0 }} transition={{ duration: 0.5, ease: EASE, delay: open ? j * 0.06 : 0 }} className="max-w-[190px] rounded-2xl border border-white/10 bg-[#120F24]/80 px-4 py-3 backdrop-blur">
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#B9A3FF]">{l.t}</span>
            <span className="mt-1 block text-[12.5px] leading-snug text-white/60">{l.d}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

function Hero() {
  return (
    <section aria-labelledby="h-tc" data-mode="dark" className="relative isolate overflow-hidden pt-[72px] text-[#EDEBFA]" style={{ background: 'radial-gradient(70% 80% at 72% 45%, #2C2063, #120F24 60%, #0B0A14)' }}>
      <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-40" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.08) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'radial-gradient(ellipse 70% 60% at 60% 50%, #000, transparent)' }} />
      <div className="mx-auto grid max-w-[1400px] gap-6 px-5 pb-16 pt-6 md:px-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-6 lg:pb-10">
        <div className="order-2 lg:order-1">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="font-mono text-[11.5px] uppercase tracking-[0.2em] text-white/45">Tecnologia · Estagiário de IA</motion.p>
          <h1 id="h-tc" className="mt-6 text-[clamp(44px,5.2vw,86px)] font-medium leading-[0.98] tracking-[-0.055em]">
            <Words text="Um estagiário que escreve" className="block" delay={0.1} />
            <motion.span className="serif block text-[#B9A3FF]" initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}>no seu padrão.</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-8 max-w-[46ch] text-[18px] leading-relaxed text-white/70">Ele junta a sua peça-modelo com o seu papel timbrado e entrega a minuta pronta. Você revisa e assina. As peças parecidas param de tomar a sua semana.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.75 }} className="mt-10 flex flex-wrap gap-3">
            <a href="#/tecnologia/montar" className="group inline-flex h-[54px] items-center gap-2 rounded-full bg-white px-6 text-[15.5px] font-medium text-[#120F24] transition active:scale-[.98]">Montar o meu estagiário<ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" /></a>
            <a href="#/tecnologia/como" className="inline-flex h-[54px] items-center rounded-full border border-white/20 px-6 text-[15.5px] font-medium transition hover:bg-white/10">Ver como funciona</a>
          </motion.div>
          <p className="mt-8 text-[14px] text-white/45">A partir de {brl(lp(IA.base))} de implantação{lancOn() ? ` (${brl(IA.base)} sem o desconto de lançamento)` : ''} + {brl(IA.m)}/mês.</p>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.92, filter: 'blur(14px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.3, ease: EASE, delay: 0.1 }} className="order-1 lg:order-2"><LayerStack /></motion.div>
      </div>
    </section>
  )
}

/* ───────── Do modelo à minuta, no ritmo do scroll ───────── */
const CORPO = 'MARIANA ALVES, brasileira, solteira, professora, vem, respeitosamente, por sua advogada, propor a presente AÇÃO DE ALIMENTOS em favor de sua filha menor, pelos fatos e fundamentos a seguir expostos. I. DOS FATOS. A autora é genitora da menor, que reside com ela desde o nascimento. O requerido contribui de forma irregular para as despesas da criança, que incluem escola, alimentação e saúde. II. DO DIREITO. O dever de sustento decorre do poder familiar e deve observar o binômio necessidade e possibilidade.'
const PASSOS: [string, string][] = [
  ['Você envia os seus modelos', 'De 3 a 10 peças por área, sem dados de clientes, e o papel timbrado do escritório.'],
  ['A gente monta e instala', 'O estagiário aprende a estrutura e o jeito de escrever do escritório e vai para a sua conta do Claude.'],
  ['Você pede, ele escreve', 'A minuta sai no seu padrão. A revisão e a assinatura continuam sendo suas.'],
]
function ScrollMinuta() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 60%', 'end 70%'] })
  const [p, setP] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', v => setP(Math.round(v * 200) / 200))
  const step = p < 0.3 ? 0 : p < 0.55 ? 1 : 2
  const chars = Math.floor(Math.max(0, Math.min(1, (p - 0.5) / 0.42)) * CORPO.length)
  return (
    <Section id="como" label="Como funciona">
      <SH k="Como funciona" title={<>Do modelo à minuta, <span className="serif text-acc">em três passos.</span></>} lead="Role a página e veja a minuta se formar." />
      <div ref={ref} className="mt-14 grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <ol className="grid content-start gap-3 lg:gap-[18vh] lg:py-[8vh]">
          {PASSOS.map(([t, d], j) => (
            <li key={t} className={`rounded-[24px] border p-6 transition-all duration-500 ${step === j ? 'border-line2 bg-card shadow-[var(--shadow)]' : 'border-transparent opacity-50'}`}>
              <span className={`grid size-9 place-items-center rounded-full font-mono text-[13px] transition-colors ${step >= j ? 'bg-acc text-onacc' : 'bg-accs text-acc'}`}>{j + 1}</span>
              <h3 className="mt-5 text-[22px] font-medium tracking-[-0.02em] text-ink">{t}</h3>
              <p className="mt-2 max-w-[40ch] text-[15.5px] leading-relaxed text-ink2">{d}</p>
            </li>
          ))}
        </ol>
        <div className="lg:sticky lg:top-[96px] lg:h-fit">
          <div className="relative rounded-[30px] p-5 md:p-8" style={{ background: 'radial-gradient(80% 80% at 50% 20%, #2C2063, #120F24)' }}>
            <div className="mx-auto max-w-[480px] overflow-hidden rounded-[14px] bg-white text-[#1F1440] shadow-2xl">
              <motion.div animate={{ opacity: p > 0.08 ? 1 : 0.15 }} className="flex items-center justify-between bg-[#5B3FE0] px-5 py-3 text-white"><span className="flex items-center gap-2"><span className="size-4 rounded-full bg-white" /><span className="font-mono text-[10px] tracking-[0.2em]">SEU ESCRITÓRIO · ADVOCACIA</span></span><span className="font-mono text-[10px] opacity-70">papel timbrado</span></motion.div>
              <div className="min-h-[360px] px-6 py-6 text-[12.5px] leading-relaxed md:min-h-[400px]">
                <motion.p animate={{ opacity: p > 0.3 ? 1 : 0, y: p > 0.3 ? 0 : 6 }} className="text-center font-semibold uppercase tracking-wide">Excelentíssimo(a) Senhor(a) Juiz(a) de Direito da Vara de Família</motion.p>
                {p <= 0.5 ? (
                  <div className="mt-6 grid gap-2.5">{[96, 88, 92, 70, 94, 82, 60].map((w, j) => <motion.span key={j} animate={{ opacity: p > 0.12 + j * 0.03 ? 1 : 0.2 }} className="h-2 rounded-full bg-[#1F1440]/12" style={{ width: `${w}%` }} />)}</div>
                ) : (
                  <p className="mt-6 md:text-justify">{CORPO.slice(0, chars)}<span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-[#5B3FE0]" /></p>
                )}
              </div>
              <div className="flex items-center justify-between border-t border-[#1F1440]/10 px-5 py-3">
                <span className="text-[11px] text-[#1F1440]/50">Minuta · nomes fictícios</span>
                <motion.span animate={{ opacity: p > 0.92 ? 1 : 0.3, scale: p > 0.92 ? 1 : 0.95 }} className="rounded-full bg-[#1F1440] px-3 py-1.5 text-[11px] font-medium text-white">Revisar e assinar</motion.span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ───────── O que muda ───────── */
const BEN: [typeof FileText, string, string][] = [
  [FileText, 'Minuta pronta para revisar', 'Escrita a partir das suas peças-modelo, no jeito do seu escritório.'],
  [ClipboardCheck, 'Nenhum documento esquecido', 'Checklist de documentos por tipo de ação, antes de protocolar.'],
  [Scale, 'Qualquer área do direito', 'Você escolhe as áreas. Cada área a mais tem preço fixo.'],
  [MonitorSmartphone, 'Pronto para usar', 'Instalado na sua conta do Claude, com uma aula de uso.'],
]
function Beneficios() {
  return (
    <Section id="beneficios" label="O que muda">
      <SH k="O que muda na sua semana" title={<>Menos tempo redigindo. <span className="serif text-acc">Mais tempo advogando.</span></>} />
      <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {BEN.map(([I, t, d], j) => (
          <motion.div key={t} {...reveal(j * 0.06)}>
            <Spot className="h-full rounded-[24px]">
              <article className="group h-full rounded-[24px] border border-line bg-card p-7">
                <span className="grid size-11 place-items-center rounded-2xl bg-accs text-acc transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110"><I className="size-5" /></span>
                <h3 className="mt-8 text-[19px] font-medium tracking-[-0.01em] text-ink">{t}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink2">{d}</p>
              </article>
            </Spot>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

/* ───────── Monte o seu: cada área é um módulo que liga no chip ───────── */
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
  const L = AREAS.slice(0, 5), R = AREAS.slice(5)
  const ys = [14, 32, 50, 68, 86]
  const node = (a: string, side: 'l' | 'r', j: number) => {
    const on = areas.includes(a)
    return (
      <motion.button key={a} type="button" onClick={() => tog(a)} aria-pressed={on} whileTap={{ scale: 0.94 }}
        className={`absolute z-10 flex h-10 w-[29%] items-center gap-2 rounded-xl border px-3 text-left text-[13px] font-medium transition-colors duration-300 ${on ? 'border-[#7C5CFF] bg-[#7C5CFF]/15 text-white' : 'border-white/10 bg-white/[.03] text-white/55 hover:border-white/25 hover:text-white'}`}
        style={{ top: `calc(${ys[j]}% - 20px)`, [side === 'l' ? 'left' : 'right']: 0 }}>
        <span className={`size-2 shrink-0 rounded-full transition-colors ${on ? 'bg-[#B9A3FF] shadow-[0_0_10px_#B9A3FF]' : 'bg-white/25'}`} />
        <span className="truncate">{a}</span>
      </motion.button>
    )
  }
  const path = (side: 'l' | 'r', j: number) => side === 'l' ? `M29 ${ys[j]} H36 V50 H40` : `M71 ${ys[j]} H64 V50 H60`
  return (
    <Section id="montar" label="Monte o seu Estagiário de IA">
      <SH k="Monte o seu" title={<>Escolha as áreas. <span className="serif text-acc">Ele liga na hora.</span></>} lead={`Cada área a mais soma ${brl(IA.extra)} na implantação e ${brl(IA.mExtra)} na manutenção.`} />
      <div className="mt-14 grid gap-3 lg:grid-cols-[1.45fr_.55fr]">
        <motion.div {...reveal()} data-mode="dark" className="relative overflow-hidden rounded-[30px] p-5 text-white md:p-8" style={{ background: 'radial-gradient(60% 70% at 50% 50%, #241A4D, #0E0C1A)' }}>
          <span aria-hidden="true" className="absolute inset-0 opacity-50" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
          {/* desktop: circuito */}
          <div className="relative hidden aspect-[16/10] md:block">
            <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {[...L.map((a, j) => ['l', a, j] as const), ...R.map((a, j) => ['r', a, j] as const)].map(([side, a, j]) => {
                const on = areas.includes(a)
                return (
                  <g key={a}>
                    <path d={path(side, j)} fill="none" stroke={on ? '#7C5CFF' : 'rgba(255,255,255,.08)'} strokeWidth="1.5" vectorEffect="non-scaling-stroke" style={{ transition: 'stroke .4s' }} />
                    {on && <path d={path(side, j)} fill="none" stroke="#E5DCFF" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="4 60" className="circuit-flow" />}
                  </g>
                )
              })}
            </svg>
            {L.map((a, j) => node(a, 'l', j))}
            {R.map((a, j) => node(a, 'r', j))}
            <motion.div key={n} initial={{ scale: 0.94 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 14 }} className="absolute left-1/2 top-1/2 grid aspect-square w-[20%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[22%] border border-[#B9A3FF]/60 text-center" style={{ background: 'linear-gradient(145deg, #5B3FE0, #2C2063)', boxShadow: `0 0 ${20 + areas.length * 6}px rgba(124,92,255,${0.25 + areas.length * 0.05})` }}>
              <span className="absolute -inset-[6%] rounded-[24%] border border-dashed border-[#B9A3FF]/30" />
              <span><span className="block text-[clamp(22px,2.6vw,34px)] font-medium leading-none tracking-[-0.04em]">{areas.length}</span><span className="mt-1 block text-[11px] text-white/70">{areas.length === 1 ? 'área' : 'áreas'}</span></span>
            </motion.div>
          </div>
          {/* celular: lista de módulos */}
          <div className="relative grid grid-cols-2 gap-2 md:hidden">
            {AREAS.map(a => { const on = areas.includes(a); return <button key={a} type="button" onClick={() => tog(a)} aria-pressed={on} className={`flex h-11 items-center gap-2 rounded-xl border px-3 text-left text-[13px] font-medium ${on ? 'border-[#7C5CFF] bg-[#7C5CFF]/15 text-white' : 'border-white/10 text-white/60'}`}><span className={`size-2 shrink-0 rounded-full ${on ? 'bg-[#B9A3FF]' : 'bg-white/25'}`} /><span className="truncate">{a}</span></button> })}
          </div>
          <p className="relative mt-4 text-center text-[12.5px] text-white/45">Toque numa área para ligar ou desligar.</p>
        </motion.div>
        <motion.aside {...reveal(0.06)} className="flex flex-col rounded-[30px] border border-line bg-card p-7" style={{ boxShadow: 'var(--shadow)' }}>
          <p className="eyebrow !text-[11px]">Implantação · pagamento único</p>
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

/* ───────── Sob medida: automações e aplicativos ───────── */
function Fluxo() {
  const steps: [typeof MessageCircle, string][] = [[MessageCircle, 'Mensagem chega'], [FileSpreadsheet, 'Dados organizados'], [Bell, 'Tarefa criada'], [Mail, 'Cliente avisado']]
  return (
    <div className="relative flex items-center justify-between rounded-2xl border border-white/10 bg-[#0E0C1A] px-4 py-7">
      <span className="absolute left-8 right-8 top-1/2 h-px -translate-y-1/2 bg-white/10" />
      <span className="flow-dot absolute left-8 top-1/2 size-2 -translate-y-1/2 rounded-full bg-[#B9A3FF] shadow-[0_0_12px_#B9A3FF]" />
      {steps.map(([I, t], j) => (
        <motion.span key={t} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + j * 0.12 }} className="relative flex w-[23%] flex-col items-center gap-2 text-center">
          <span className="grid size-11 place-items-center rounded-xl border border-white/15 bg-[#1C1540] text-[#B9A3FF]"><I className="size-5" /></span>
          <span className="text-[11.5px] leading-tight text-white/60">{t}</span>
        </motion.span>
      ))}
    </div>
  )
}
function AppMock() {
  return (
    <div className="relative mx-auto h-[230px] w-[150px] rounded-[26px] border-[5px] border-[#2A2340] bg-[#0E0C1A] p-3 shadow-2xl">
      <span className="mx-auto block h-1 w-10 rounded-full bg-white/15" />
      <p className="mt-3 text-[10px] font-medium text-white">Prazos da semana</p>
      <div className="mt-2 grid gap-1.5">{[['#F9DB5B', 'Contestação', 'qui'], ['#B9A3FF', 'Audiência', 'sex'], ['#7DD3A8', 'Recurso', 'seg']].map(([c, t, d], j) => (
        <motion.span key={t} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + j * 0.12 }} className="flex items-center gap-1.5 rounded-lg bg-white/[.06] px-2 py-1.5">
          <span className="size-1.5 rounded-full" style={{ background: c }} /><span className="flex-1 text-[9px] text-white/80">{t}</span><span className="text-[8px] text-white/40">{d}</span>
        </motion.span>
      ))}</div>
      <div className="absolute inset-x-3 bottom-3 flex justify-around rounded-lg bg-white/[.05] py-1.5">{[0, 1, 2].map(i => <span key={i} className={`size-1.5 rounded-full ${i === 0 ? 'bg-[#B9A3FF]' : 'bg-white/25'}`} />)}</div>
    </div>
  )
}
function SobMedida() {
  const cards = [
    { id: 'diag', I: Workflow, t: 'Automações sob medida', price: brl(PK.diag.p), sub: `diagnóstico · projetos a partir de ${brl(PK.diag.proj || 0)}`, vis: <Fluxo />, cap: 'Exemplo de fluxo. Cada automação é desenhada para as ferramentas que você já usa.' },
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
                <div data-mode="dark" className="p-6 pb-4" style={{ background: 'radial-gradient(80% 90% at 50% 0%, #241A4D, #120F24)' }}>{vis}<p className="mt-3 text-center text-[11.5px] text-white/40">{cap}</p></div>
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

/* ───────── Faixa final ───────── */
function Chamada() {
  return (
    <Section label="Comece agora" className="pt-0 md:pt-0">
      <motion.div {...reveal()} data-mode="dark" className="relative overflow-hidden rounded-[36px] p-10 text-center text-white md:p-16" style={{ background: 'radial-gradient(70% 90% at 50% 0%, #3B2B92, #120F24)' }}>
        <h2 className="mx-auto max-w-[20ch] text-[clamp(30px,4vw,56px)] font-medium leading-[1.04] tracking-[-0.045em]">Quanto da sua semana vai para peças parecidas?</h2>
        <p className="mx-auto mt-4 max-w-[48ch] text-[17px] text-white/65">Conte quais peças você mais faz. A gente diz em quais áreas o estagiário ajuda mais e quanto custa.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#/tecnologia/montar" className="inline-flex h-[52px] items-center gap-2 rounded-full bg-white px-7 text-[15.5px] font-medium text-[#120F24]">Montar o meu<ArrowRight className="size-4" /></a>
          <a href={href('contato')} className="inline-flex h-[52px] items-center gap-2 rounded-full border border-white/25 px-7 text-[15.5px] font-medium hover:bg-white/10">Falar com a Seven<ArrowUpRight className="size-4" /></a>
        </div>
      </motion.div>
    </Section>
  )
}

export function TecnologiaPage() {
  return (
    <div>
      <Hero />
      <ScrollMinuta />
      <Beneficios />
      <Montar />
      <SobMedida />
      <Chamada />
      <Faq group="tecnologia" k="Tecnologia · perguntas" title={<>O que perguntam <span className="serif text-acc">sobre IA.</span></>} />
      <OtherFronts current="tc" />
    </div>
  )
}
