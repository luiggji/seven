import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { NumberTicker } from '@/components/ui/number-ticker'
import { DOORS, ORDER } from '@/components/doors'
import { DoorArt } from '@/components/DoorArt'
import { GH_TOTAL } from '@/data/github'
import { LANC, dEnd, lancOn } from '@/data/catalog'
import type { Door } from '@/data/quiz'

type R = { total: number; low: { n: string } } | null
const WORDS = [['organizado', 'bx'], ['encontrado', 'pr'], ['produtivo', 'tc'], ['estratégico', 'ed']] as const

// HERO: foto real (a Justiça, o notebook e o tablet na mesma mesa) e a palavra que troca com a frente correspondente
export function Hero({ R, rec, onRaioX }: { R: R; rec: Door | null; onRaioX: () => void }) {
  const [w, setW] = useState(0)
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t = setInterval(() => setW(x => (x + 1) % WORDS.length), 2600); return () => clearInterval(t) }, [])
  return (
    <section id="inicio" aria-labelledby="h-hero" className="relative flex min-h-[100svh] flex-col pt-[72px]">
      <div className="mx-auto grid w-full max-w-[1400px] flex-1 items-center gap-10 px-5 pb-8 pt-6 md:px-10 lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:pt-4">
        <div className="relative z-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="eyebrow">Aceleradora de Negócios Jurídicos · para advogados</motion.p>
          <h1 id="h-hero" className="mt-6 text-[clamp(44px,5.7vw,90px)] font-medium leading-[0.98] tracking-[-0.05em] text-ink">
            <motion.span className="block" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}>Seu escritório mais</motion.span>
            <span className="relative block h-[1.1em] overflow-hidden" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={w} className="serif absolute left-0 top-0 block text-[1.08em] leading-[1.02] text-acc" initial={{ y: '100%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.55, ease: EASE }}>{WORDS[w][0]}.</motion.span>
              </AnimatePresence>
            </span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.5 }} className="mt-7 max-w-[44ch] text-[17px] leading-relaxed text-ink2 md:text-[18px]">
            {R ? <>Seu Raio-X deu <b className="font-medium text-ink">{R.total}/100</b> e o ponto que mais trava é <b className="font-medium text-ink">{R.low.n.toLowerCase()}</b>. Abaixo, a porta indicada para você já vem aberta.</>
              : <>Educação com Ellen Conrado, o software jurídico 7Box, tecnologia sob medida e presença digital. Uma equipe só, do diagnóstico à entrega, com preço na tela.</>}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.62 }} className="mt-9 flex flex-wrap items-center gap-3">
            {R ? <a href="#portas" className="btn-ink group inline-flex h-[52px] items-center gap-3 rounded-full pl-6 pr-2 text-[15px] font-medium">Ver por onde começar<span className="grid size-9 place-items-center rounded-full bg-bg text-ink transition-transform duration-500 ease-out-expo group-hover:rotate-45"><ArrowDownRight className="size-4" /></span></a>
              : <button type="button" onClick={onRaioX} className="btn-ink group inline-flex h-[52px] items-center gap-3 rounded-full pl-6 pr-2 text-[15px] font-medium">Fazer o Raio-X grátis<span className="grid size-9 place-items-center rounded-full bg-bg text-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5"><ArrowRight className="size-4" /></span></button>}
            <a href="#precos" className="inline-flex h-[52px] items-center rounded-full border border-line2 px-6 text-[15px] font-medium text-ink transition hover:bg-card">Ver preços</a>
          </motion.div>
          {lancOn() && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.8 }} className="mt-5 font-mono text-[12px] text-mut">Lançamento: {LANC.pct}% nos pagamentos únicos até {dEnd()} · Pix ou cartão</motion.p>}
        </div>
        <motion.figure initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
          className="relative h-[46svh] min-h-[320px] overflow-hidden rounded-[32px] bg-card lg:h-[min(calc(100svh-230px),720px)] lg:min-h-[480px]">
          <motion.img src="assets/img/ed-laptop.webp" srcSet="assets/img/ed-laptop-m.webp 1000w, assets/img/ed-laptop.webp 2000w" sizes="(min-width: 1024px) 54vw, 100vw" alt="Ellen Conrado no notebook, com a estátua da Justiça e um tablet sobre a mesa"
            className="absolute inset-0 size-full object-cover" style={{ objectPosition: '30% 55%' }} initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: EASE }} fetchPriority="high" />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white md:p-6" style={{ background: 'linear-gradient(180deg, transparent, rgba(12,8,24,.62))' }}>
            <span><span className="block text-[15px] font-medium">Ellen Conrado</span><span className="block text-[13px] opacity-75">Fundadora · advogada e mentora de advogados</span></span>
            <span className="hidden rounded-full bg-white/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] backdrop-blur md:inline">desde 2025</span>
          </figcaption>
        </motion.figure>
      </div>
      {/* índice das quatro frentes na base do hero */}
      <motion.nav aria-label="As quatro frentes" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.9 }} className="mx-auto grid w-full max-w-[1400px] grid-cols-2 px-5 md:grid-cols-4 md:px-10">
        {ORDER.map((k, j) => {
          const D = DOORS[k], on = WORDS[w][1] === k
          return (
            <a key={k} href={D.anchor} className="group relative flex items-center justify-between gap-3 border-t border-line py-5 pr-4 md:border-l md:pl-5 md:first:border-l-0 md:first:pl-0">
              <span><span className="block font-mono text-[11.5px] text-mut">0{j + 1}{rec === k ? ' · indicada' : ''}</span><span className="mt-1 block text-[16px] font-medium text-ink">{D.n}</span></span>
              <ArrowUpRight className="size-4 text-mut transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              <span className={`absolute left-0 right-0 -top-px h-px origin-left bg-ink ${j ? "md:left-5" : ""}`} style={{ transform: on ? 'scaleX(1)' : 'scaleX(0)', transition: on ? 'transform 2600ms linear' : 'none' }} />
            </a>
          )
        })}
      </motion.nav>
    </section>
  )
}

// Fatos reais, sem número inventado
export function Facts() {
  const F: [React.ReactNode, string][] = [
    [<span key="a">4</span>, 'frentes com uma equipe só: educação, software, tecnologia e presença'],
    [<NumberTicker key="b" value={GH_TOTAL} />, 'contribuições do Luiggi no GitHub nos últimos 12 meses'],
    [<span key="c">15 dias</span>, 'de teste grátis do 7Box, com tudo liberado e sem cartão'],
    [<span key="d">{LANC.pct}%</span>, `de desconto de lançamento nos pagamentos únicos até ${dEnd()}`],
  ]
  return (
    <section aria-label="Em números" className="border-y border-line px-5 md:px-10">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 md:grid-cols-4">
        {F.map(([v, t], j) => (
          <motion.div key={j} {...reveal(j * 0.06)} className="border-line py-8 pr-5 md:border-l md:py-10 md:pl-6 md:first:border-l-0 md:first:pl-0 [&:nth-child(2n)]:border-l [&:nth-child(2n)]:pl-5 md:[&:nth-child(2n)]:pl-6">
            <p className="text-[40px] font-medium leading-none tracking-[-0.045em] text-ink md:text-[52px]">{v}</p>
            <p className="mt-3 max-w-[26ch] text-[14px] leading-snug text-ink2">{t}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// "Você se reconhece?": cada dor se abre e mostra quem resolve
const PAINS: [string, string, string, Door][] = [
  ['Não sei quanto o escritório realmente fatura.', 'O 7Box junta entradas, honorários e despesas no mesmo painel; a mentoria da Ellen ensina a ler esses números.', '#setebox', 'bx'],
  ['Peças parecidas tomam horas da minha semana.', 'Um Estagiário de IA escreve a minuta no padrão do seu escritório, a partir dos seus modelos. Você revisa e assina.', '#tecnologia', 'tc'],
  ['Quem procura advogado não me encontra.', 'Perfil da Empresa no Google e uma página que leva direto ao seu WhatsApp, implantados juntos.', '#presenca', 'pr'],
  ['Atendo bem, mas o cliente some depois da consulta.', 'A Mentoria Virada Estratégica trabalha o caminho do contato à proposta, em turma pequena com a Ellen.', '#educacao', 'ed'],
  ['Prazos e processos vivem espalhados.', 'No 7Box, cada caso de Família e Sucessões já vem mapeado por fase, prazo e documento.', '#setebox', 'bx'],
  ['Não sei por onde começar.', 'O Raio-X de 1 minuto mostra onde o escritório trava e qual é o primeiro passo.', '#raiox', 'ed'],
]
export function Pains({ onRaioX }: { onRaioX: () => void }) {
  const [open, setOpen] = useState(0)
  return (
    <Section id="reconhece" label="Você se reconhece">
      <SH k="Começamos pelo problema" title={<>Você se reconhece em <span className="serif text-acc">alguma destas frases?</span></>} lead="Passe o mouse ou toque em cada uma. A solução e quem entrega aparecem na hora." />
      <div className="mt-14 border-t border-line">
        {PAINS.map(([p, s, href, d], j) => {
          const on = open === j, D = DOORS[d]
          return (
            <motion.div key={p} {...reveal(j * 0.04)} onMouseEnter={() => setOpen(j)} className="border-b border-line">
              <button type="button" onClick={() => setOpen(j)} aria-expanded={on} className="flex w-full items-center gap-6 py-6 text-left md:py-7">
                <span className="w-8 shrink-0 font-mono text-[12px] text-mut">0{j + 1}</span>
                <span className={`flex-1 text-[clamp(22px,2.6vw,36px)] font-medium leading-tight tracking-[-0.03em] transition-colors duration-300 ${on ? 'text-ink' : 'text-ink/45'}`}>{p}</span>
                <span className={`hidden shrink-0 rounded-full border border-line2 bg-card px-3 py-1.5 font-mono text-[11.5px] text-ink2 md:inline transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0'}`}>{D.n}</span>
              </button>
              <motion.div initial={false} animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.55, ease: EASE }} className="overflow-hidden">
                <div className="flex flex-col gap-4 pb-7 pl-14 md:flex-row md:items-center md:justify-between">
                  <p className="max-w-[60ch] text-[16px] leading-relaxed text-ink2">{s}</p>
                  {href === '#raiox' ? <button type="button" onClick={onRaioX} className="btn-ink inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full px-5 text-[14px] font-medium">Fazer o Raio-X<ArrowRight className="size-4" /></button>
                    : <a href={href} className="btn-ink inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full px-5 text-[14px] font-medium">Ver a solução<ArrowDownRight className="size-4" /></a>}
                </div>
              </motion.div>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}

// Portas: painéis que se abrem, cada um com a foto e o tom da sua marca
export function Doors({ rec }: { rec: Door | null }) {
  const [open, setOpen] = useState<Door>(rec || 'ed')
  useEffect(() => { if (rec) setOpen(rec) }, [rec])
  return (
    <Section id="portas" label="Escolha por onde começar" className="pt-8 md:pt-10">
      <SH k="Escolha pelo que você precisa" title={<>Quatro portas. <span className="serif text-acc">Cada uma com a sua casa.</span></>} lead="Educação, software, tecnologia e presença digital têm gente, jeito e comunidade próprios. A porta indicada pelo seu Raio-X já vem aberta." />
      <div className="mt-14 flex flex-col gap-3 md:h-[600px] md:flex-row">
        {ORDER.map(k => {
          const D = DOORS[k], isOpen = open === k
          return (
            <a key={k} href={D.anchor} onMouseEnter={() => setOpen(k)} onFocus={() => setOpen(k)}
              className="group relative flex min-h-[380px] flex-col overflow-hidden rounded-[28px] p-6 text-white md:min-h-0 md:p-8"
              style={{ background: D.bg, flex: isOpen ? 3.2 : 1, transition: 'flex 900ms cubic-bezier(.16,1,.3,1)' }}>
              <DoorArt d={D} zoom={isOpen} />
              <div className="relative flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.14em] opacity-80">
                <span>0{ORDER.indexOf(k) + 1}</span>
                {rec === k && <span className={`rounded-full bg-white/15 px-2.5 py-1 normal-case tracking-normal backdrop-blur ${isOpen ? '' : 'md:hidden'}`}>Indicada pelo seu Raio-X</span>}
              </div>
              <div className="relative mt-auto">
                <p className={`font-mono text-[12px] uppercase tracking-[0.14em] opacity-80 ${isOpen ? '' : 'md:hidden'}`}>{D.label}</p>
                <p className={`hidden text-[22px] font-medium leading-tight tracking-[-0.02em] ${isOpen ? '' : 'md:block'}`} style={k === 'ed' ? D.titleStyle : undefined}>{D.n}</p>
                <div className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[1fr] opacity-100 md:grid-rows-[0fr] md:opacity-0'}`}>
                  <div className="overflow-hidden md:min-w-[440px]">
                    <h3 className="mt-3 max-w-[15ch] text-[32px] font-medium leading-[1.04] tracking-[-0.035em] md:text-[44px]" style={k === 'ed' ? D.titleStyle : undefined}>{D.title}</h3>
                    <p className="mt-4 max-w-[42ch] text-[15.5px] leading-relaxed opacity-85">{D.d}</p>
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[14px] opacity-85">{D.items.map(t => <li key={t}>{t}</li>)}</ul>
                    <span className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14.5px] font-medium" style={{ background: k === 'bx' ? D.btn : '#FFFFFF', color: k === 'bx' ? D.btnInk : '#15122B' }}>{D.cta}<ArrowDownRight className="size-4" /></span>
                  </div>
                </div>
              </div>
            </a>
          )
        })}
      </div>
    </Section>
  )
}
