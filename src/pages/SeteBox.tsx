import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowUpRight, BellRing, Brain, CalendarClock, FolderKanban, HandCoins, Users } from 'lucide-react'
import { EASE } from '@/components/ui/kit'
import { Words } from '@/components/ui/fx'
import { Pixels } from '@/components/Ecossistema'
import { OtherFronts } from '@/components/fronts'

// O 7Box tem site próprio (planos, teste grátis e Stripe). Aqui a página é a porta de entrada:
// um título que diz o que ele é para quem procura no Google, e uma tela de pedrinhas que desenha cada módulo.
const SITE = 'https://www.7bx.com.br'
const MODS = [
  { id: '7box', f: 'bx' as const, I: FolderKanban, n: 'Painel de trabalho', d: 'As tarefas da equipe em quadro, lista ou calendário.' },
  { id: 'intim', f: 'bx' as const, I: BellRing, n: 'Central de intimações', d: 'As intimações reunidas num lugar só, com o prazo à vista.' },
  { id: 'prazos', f: 'bx' as const, I: CalendarClock, n: 'Casos e prazos', d: 'Cada ação por fase, prazo e documento.' },
  { id: 'crm', f: 'bx' as const, I: Users, n: 'Clientes e negócios', d: 'O funil de contratos, com o motivo de cada perda.' },
  { id: 'fin', f: 'bx' as const, I: HandCoins, n: 'Financeiro', d: 'Honorários, recebimentos e despesas sem planilha.' },
  { id: 'intel', f: 'bx' as const, I: Brain, n: 'Centro de inteligência', d: 'Onde o dinheiro escapa no mês e o que fazer agora.' },
]

function Tela() {
  const [a, setA] = useState(0), [hold, setHold] = useState(false), [tl, setTl] = useState({ rx: 0, ry: 0, gx: 50, gy: 30, on: false })
  const box = useRef<HTMLDivElement>(null)
  const inView = useInView(box)
  useEffect(() => {
    if (hold || !inView || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setA(x => (x + 1) % MODS.length), 4200)
    return () => clearTimeout(t)
  }, [a, hold, inView])
  const m = MODS[a]
  return (
    <div ref={box} className="relative">
      <div style={{ perspective: 1100 }}>
        <motion.div onPointerEnter={() => setHold(true)} onPointerLeave={() => { setHold(false); setTl(t => ({ ...t, rx: 0, ry: 0, on: false })) }}
          onPointerMove={e => { const b = e.currentTarget.getBoundingClientRect(), px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height; setTl({ rx: (0.5 - py) * 10, ry: (px - 0.5) * 12, gx: px * 100, gy: py * 100, on: true }) }}
          animate={{ rotateX: tl.rx, rotateY: tl.ry, y: tl.on ? -6 : 0 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="relative mx-auto aspect-[22/19] w-full max-w-[520px] overflow-hidden rounded-[28px] border border-white/12 bg-[#0D1430] [transform-style:preserve-3d]"
          style={{ boxShadow: '0 60px 120px -50px rgba(120,90,255,.6), 0 0 0 1px rgba(255,255,255,.04)' }}>
          <Pixels a={a} dark rows={19} entry={[-1, 9]} items={MODS} />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 transition-opacity duration-300" style={{ opacity: tl.on ? 1 : 0, background: `radial-gradient(320px circle at ${tl.gx}% ${tl.gy}%, rgba(235,228,255,.14), transparent 62%)` }} />
          <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE, delay: 0.1 }}
            className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0A1022]/85 p-3 backdrop-blur-md" style={{ transform: 'translateZ(30px)' }}>
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#F9DB5B] text-[#0A1022]"><m.I className="size-[18px]" /></span>
            <span className="min-w-0"><span className="block text-[14.5px] font-semibold text-white">{m.n}</span><span className="block truncate text-[13px] text-white/60">{m.d}</span></span>
          </motion.div>
        </motion.div>
      </div>
      {/* os módulos: passar o mouse troca o desenho */}
      <div className="mx-auto mt-5 grid max-w-[520px] grid-cols-3 gap-1.5 sm:grid-cols-6">
        {MODS.map((x, j) => (
          <button key={x.id} type="button" onMouseEnter={() => { setA(j); setHold(true) }} onMouseLeave={() => setHold(false)} onClick={() => { setA(j); setHold(true) }} aria-pressed={a === j} aria-label={x.n}
            className={`group relative grid h-12 place-items-center rounded-2xl border transition-all duration-300 ${a === j ? 'border-[color:var(--bx-on-bd)] bg-[color:var(--bx-on-bg)] text-[color:var(--bx-on-tx)]' : 'border-[color:var(--bx-line)] bg-[color:var(--bx-chip)] text-[color:var(--bx-mut)] hover:border-[color:var(--bx-line2)] hover:text-[color:var(--bx-ink)]'}`}>
            <x.I className="size-[18px]" />
            <span className="pointer-events-none absolute -bottom-7 whitespace-nowrap text-[11.5px] text-[color:var(--bx-mut)] opacity-0 transition-opacity group-hover:opacity-100">{x.n}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function SeteBoxPage() {
  return (
    <div className="bx" style={{ background: 'var(--bx-bg)', color: 'var(--bx-ink)' }}>
      <section aria-labelledby="h-bx" className="relative isolate overflow-hidden pt-[72px]">
        {/* fundo: grade de pedrinhas, luz lilás atrás da tela e um amarelo discreto no chão */}
        <span aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'var(--bx-hero)' }} />
        <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-60" style={{ backgroundImage: 'linear-gradient(var(--bx-grid) 1px, transparent 1px), linear-gradient(90deg, var(--bx-grid) 1px, transparent 1px)', backgroundSize: '28px 28px', maskImage: 'radial-gradient(ellipse 60% 70% at 70% 45%, #000 20%, transparent 75%)' }} />
        <span aria-hidden="true" className="eco-stars absolute inset-0 -z-10 opacity-60" />
        <span aria-hidden="true" className="absolute bottom-[-30%] left-[55%] -z-10 h-[60%] w-[70%] -translate-x-1/2 rounded-[50%] bg-[#F9DB5B]/10 blur-[120px]" />
        <div className="frame grid items-center gap-14 pb-20 pt-14 lg:min-h-[min(calc(100svh-72px),868px)] lg:grid-cols-[1.02fr_.98fr] lg:pb-16 lg:pt-6 lg:[&>*:first-child]:self-start lg:[&>*:first-child]:pt-[calc(var(--h1t)-168px)]">
          <div>
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }} className="block"><img src="assets/7box-logo.svg" alt="7Box" className="bx-logo-d h-8 w-auto md:h-9" /><img src="assets/7box-logo-light.svg" alt="7Box" className="bx-logo-l h-8 w-auto md:h-9" /></motion.span>
            <h1 id="h-bx" className="mt-9 text-[clamp(38px,min(5.3vw,10vh),72px)] font-semibold leading-[1] tracking-[-0.045em]">
              <Words text="Software jurídico para" className="block" delay={0.15} />
              <motion.span className="block text-[color:var(--bx-acc)]" initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}>escritórios de advocacia.</motion.span>
            </h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.65 }} className="mt-7 max-w-[50ch] text-[18px] leading-relaxed text-[color:var(--bx-ink2)]">
              <b className="font-medium text-[color:var(--bx-ink)]">Pare de operar no escuro.</b> O 7Box reúne processos, prazos, intimações, clientes e financeiro num só painel e mostra onde o escritório ganha e perde dinheiro. Nasceu para quem advoga por famílias.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.8 }} className="mt-10 flex flex-wrap gap-3">
              <a href={SITE} target="_blank" rel="noopener" className="group inline-flex h-[56px] items-center gap-2 rounded-full bg-[#F9DB5B] pl-7 pr-2 text-[16px] font-semibold text-[#0A1022] transition hover:brightness-105 active:scale-[.98]">Conhecer o 7Box<span className="grid size-10 place-items-center rounded-full bg-[#0A1022] text-[#F9DB5B] transition-transform duration-500 group-hover:translate-x-0.5"><ArrowUpRight className="size-4" /></span></a>
              <a href="https://app.7bx.com.br" target="_blank" rel="noopener" className="inline-flex h-[56px] items-center rounded-full border border-[color:var(--bx-line2)] px-7 text-[16px] font-medium transition hover:bg-[color:var(--bx-chip)]">Já sou cliente, entrar</a>
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-5 text-[14px] text-[color:var(--bx-mut)]">Teste grátis por 15 dias, sem cartão. Planos e cadastro no site oficial do 7Box.</motion.p>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}><Tela /></motion.div>
        </div>
      </section>
      {/* o que ele organiza: texto para quem pesquisa e para quem decide */}
      <section aria-labelledby="h-bx2" className="relative border-t border-[color:var(--bx-line)] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <h2 id="h-bx2" className="text-[clamp(30px,3.6vw,52px)] font-semibold leading-[1.04] tracking-[-0.04em]">Tudo o que o escritório precisa enxergar, <span className="text-[color:var(--bx-acc)]">num lugar só.</span></h2>
            <p className="max-w-[48ch] text-[16.5px] leading-relaxed text-[color:var(--bx-ink2)]">Do primeiro contato ao honorário recebido. Os tipos de ação de Família e Sucessões já vêm mapeados por fase, prazo e documento.</p>
          </div>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[26px] border border-[color:var(--bx-line)] bg-[color:var(--bx-line)] sm:grid-cols-2 lg:grid-cols-3">
            {MODS.map(({ I, n, d }, j) => (
              <motion.li key={n} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.6, ease: EASE, delay: (j % 3) * 0.06 }} className="group bg-[color:var(--bx-card)] p-7 transition-colors duration-500 hover:bg-[color:var(--bx-card-h)]">
                <span className="grid size-10 place-items-center rounded-xl bg-[color:var(--bx-chip)] text-[color:var(--bx-ic)] transition-transform duration-500 group-hover:-translate-y-0.5"><I className="size-5" /></span>
                <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.02em]">{n}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[color:var(--bx-ink2)]">{d}</p>
              </motion.li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[26px] border border-[color:var(--bx-line)] p-7 md:p-9" style={{ background: 'var(--bx-cta)' }}>
            <p className="text-[20px] font-semibold tracking-[-0.02em] md:text-[24px]">Teste o 7Box por 15 dias, <span className="text-[color:var(--bx-acc)]">sem cartão.</span></p>
            <a href={SITE} target="_blank" rel="noopener" className="group inline-flex h-[52px] items-center gap-2 rounded-full bg-[#F9DB5B] px-6 text-[15.5px] font-semibold text-[#0A1022] transition hover:brightness-105">Conhecer o 7Box<ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
          </div>
        </div>
      </section>
      <div className="text-ink"><OtherFronts current="bx" /></div>
    </div>
  )
}
