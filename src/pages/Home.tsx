import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { FRONTS, FR_BY, FrontTile } from '@/components/fronts'
import { Faq } from '@/components/Faq'
import { Como } from '@/components/Home3'
import { AnimatedCircularProgressBar } from '@/components/ui/circular-progress'
import { FR, OF, level, recommend, rx, type Door } from '@/data/quiz'
import { IA, LANC, PK, brl, dEnd, lancOn, lp, today } from '@/data/catalog'
import { href, type Route } from '@/lib/router'

const WORDS: [string, Door][] = [['organizado', 'bx'], ['encontrado', 'pr'], ['produtivo', 'tc'], ['estratégico', 'ed']]

/* ───────── Hero: a entrada do site. Texto à esquerda, as quatro portas vivas à direita ───────── */
function Hero({ done, onRaioX }: { done: number[][] | null; onRaioX: () => void }) {
  const [w, setW] = useState(0)
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t = setInterval(() => setW(x => (x + 1) % WORDS.length), 2800); return () => clearInterval(t) }, [])
  const R = done ? rx(done) : null, rec = done ? recommend(done).door : null
  return (
    <section id="inicio" aria-labelledby="h-hero" className="relative pt-[72px]">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-14 pt-8 md:px-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1fr_1.02fr] lg:items-center lg:gap-14 lg:pb-10">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="eyebrow">Aceleradora de Negócios Jurídicos · para advogados</motion.p>
          <h1 id="h-hero" className="mt-6 text-[clamp(44px,5vw,82px)] font-medium leading-[0.98] tracking-[-0.055em] text-ink">
            <motion.span className="block" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}>Seu escritório</motion.span>
            <motion.span className="flex items-baseline gap-[0.24em] whitespace-nowrap" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.28 }}>
              mais
              <span className="relative inline-flex h-[1.16em] items-end overflow-hidden pr-[0.06em]" aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={w} className="serif block text-[1.1em] leading-[1.05] text-acc" initial={{ y: '105%' }} animate={{ y: '0%' }} exit={{ y: '-105%' }} transition={{ duration: 0.6, ease: EASE }}>{WORDS[w][0]}.</motion.span>
                </AnimatePresence>
              </span>
            </motion.span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.45 }} className="mt-7 max-w-[44ch] text-[17px] leading-relaxed text-ink2 md:text-[18px]">
            {R ? <>Seu Raio-X deu <b className="font-medium text-ink">{R.total}/100</b> e o ponto que mais trava é <b className="font-medium text-ink">{R.low.n.toLowerCase()}</b>. A porta indicada para você já está marcada.</>
              : <>Educação, software, tecnologia e presença digital para advogados. Quatro portas, uma equipe só, do diagnóstico à entrega e com preço na tela.</>}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.56 }} className="mt-9 flex flex-wrap items-center gap-3">
            {rec ? <a href={href(FR_BY[rec].r)} className="btn-ink group inline-flex h-[52px] items-center gap-3 rounded-full pl-6 pr-2 text-[15px] font-medium">{FR_BY[rec].cta}<span className="grid size-9 place-items-center rounded-full bg-bg text-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5"><ArrowRight className="size-4" /></span></a>
              : <button type="button" onClick={onRaioX} className="btn-ink group inline-flex h-[52px] items-center gap-3 rounded-full pl-6 pr-2 text-[15px] font-medium">Fazer o Raio-X grátis<span className="grid size-9 place-items-center rounded-full bg-bg text-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5"><ArrowRight className="size-4" /></span></button>}
            <a href={href('precos')} className="inline-flex h-[52px] items-center rounded-full border border-line2 px-6 text-[15px] font-medium text-ink transition hover:bg-card">Ver preços</a>
          </motion.div>
          {lancOn() && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.75 }} className="mt-6 font-mono text-[12px] text-mut">Lançamento: {LANC.pct}% nos pagamentos únicos até {dEnd()} · Pix ou cartão</motion.p>}
        </div>
        <nav aria-label="As quatro frentes" className="grid h-[min(80svh,720px)] min-h-[460px] grid-cols-2 grid-rows-2 gap-3 max-lg:h-[520px] max-sm:h-[420px]">
          {FRONTS.map((f, j) => <FrontTile key={f.k} f={f} rec={rec === f.k} hi={WORDS[w][1] === f.k} delay={0.2 + j * 0.08} />)}
        </nav>
      </div>
    </section>
  )
}

/* ───────── Você se reconhece? Cada dor leva à página certa ───────── */
const PAINS: [string, string, Route | 'raiox', Door][] = [
  ['Não sei quanto o escritório realmente fatura.', 'O 7Box junta contratos, recebimentos e despesas num painel só, e a mentoria da Ellen ensina a ler esses números.', '7box', 'bx'],
  ['Peças parecidas tomam horas da minha semana.', 'Um Estagiário de IA escreve a minuta no padrão do seu escritório, a partir dos seus modelos. Você revisa e assina.', 'tecnologia', 'tc'],
  ['Quem procura advogado não me encontra.', 'Perfil da Empresa no Google e uma página que leva direto ao seu WhatsApp, implantados juntos.', 'presenca', 'pr'],
  ['Atendo bem, mas o cliente some depois da consulta.', 'A Mentoria Virada Estratégica trabalha o caminho do primeiro contato até a proposta, em turma pequena com a Ellen.', 'educacao', 'ed'],
  ['Prazos e processos vivem espalhados.', 'No 7Box, cada caso de Família e Sucessões já vem mapeado por fase, prazo e documento.', '7box', 'bx'],
  ['Não sei por onde começar.', 'O Raio-X de 1 minuto mostra onde o escritório trava e qual é o primeiro passo.', 'raiox', 'ed'],
]
function Pains({ onRaioX }: { onRaioX: () => void }) {
  const [open, setOpen] = useState(0)
  return (
    <Section id="reconhece" label="Você se reconhece">
      <SH k="Começamos pelo problema" title={<>Você se reconhece em <span className="serif text-acc">alguma destas frases?</span></>} lead="Toque em cada uma. A solução e a porta certa aparecem na hora." />
      <div className="mt-14 border-t border-line">
        {PAINS.map(([p, s, r, d], j) => {
          const on = open === j
          return (
            <div key={p} onMouseEnter={() => setOpen(j)} className="border-b border-line">
              <button type="button" onClick={() => setOpen(j)} aria-expanded={on} className="flex w-full items-center gap-5 py-6 text-left md:gap-8 md:py-7">
                <span className="w-8 shrink-0 font-mono text-[12px] text-mut">0{j + 1}</span>
                <span className={`flex-1 text-[clamp(21px,2.5vw,34px)] font-medium leading-tight tracking-[-0.03em] transition-colors duration-300 ${on ? 'text-ink' : 'text-ink/40'}`}>{p}</span>
                <span className={`hidden shrink-0 rounded-full border border-line2 bg-card px-3 py-1.5 text-[12.5px] font-medium text-ink2 transition-opacity duration-300 md:inline ${on ? 'opacity-100' : 'opacity-0'}`}>{r === 'raiox' ? 'Raio-X' : FR_BY[d].n}</span>
              </button>
              <motion.div initial={false} animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.5, ease: EASE }} className="overflow-hidden">
                <div className="flex flex-col gap-4 pb-7 pl-[52px] md:flex-row md:items-center md:justify-between md:pl-16">
                  <p className="max-w-[60ch] text-[16px] leading-relaxed text-ink2">{s}</p>
                  {r === 'raiox' ? <button type="button" onClick={onRaioX} className="btn-ink inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full px-5 text-[14px] font-medium">Fazer o Raio-X<ArrowRight className="size-4" /></button>
                    : <a href={href(r)} className="btn-ink inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full px-5 text-[14px] font-medium">{FR_BY[d].cta}<ArrowUpRight className="size-4" /></a>}
                </div>
              </motion.div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

/* ───────── Faixa do Raio-X: convite, ou o resultado resumido com a porta indicada ───────── */
function RaioXBand({ done, onRaioX, onReset }: { done: number[][] | null; onRaioX: () => void; onReset: () => void }) {
  if (!done) return (
    <section aria-label="Raio-X do escritório" className="px-5 md:px-10">
      <motion.div {...reveal()} className="btn-ink relative mx-auto flex max-w-[1240px] flex-col gap-8 overflow-hidden rounded-[32px] p-8 md:flex-row md:items-center md:justify-between md:p-14">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] opacity-60">Raio-X do escritório</p>
          <h2 className="mt-4 max-w-[16ch] text-[clamp(32px,4.2vw,58px)] font-medium leading-[1] tracking-[-0.045em]">7 perguntas. 1 minuto. <span className="serif opacity-80">Um plano.</span></h2>
          <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed opacity-70">Mostra em qual das quatro frentes o seu escritório mais trava e por onde começar. Gratuito, com PDF no final.</p>
        </div>
        <button type="button" onClick={onRaioX} className="group inline-flex h-14 shrink-0 items-center gap-3 rounded-full bg-bg pl-7 pr-2 text-[16px] font-medium text-ink">Começar agora<span className="btn-ink grid size-10 place-items-center rounded-full transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5"><ArrowRight className="size-4" /></span></button>
      </motion.div>
    </section>
  )
  const R = rx(done), rec = recommend(done), f = FR_BY[rec.door], o = OF[rec.offer], L = level(R.total)
  return (
    <Section id="seu-raiox" label="Seu Raio-X" className="pt-0 md:pt-0">
      <motion.div {...reveal()} className="grid gap-8 overflow-hidden rounded-[32px] border border-line bg-card p-6 md:grid-cols-[auto_1fr_auto] md:items-center md:p-10" style={{ boxShadow: 'var(--shadow)' }}>
        <div className="flex items-center gap-5">
          <AnimatedCircularProgressBar value={R.total} className="size-[92px]" gaugePrimaryColor={L.c} gaugeSecondaryColor="var(--line)"><span className="text-[26px] font-medium tracking-[-0.04em] text-ink">{R.total}</span></AnimatedCircularProgressBar>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-[12px] text-ink2">{FR.map(x => <span key={x.k}>{x.n} <b className="font-medium text-ink">{R.s[x.k]}</b></span>)}</div>
        </div>
        <div>
          <p className="eyebrow">Seu Raio-X</p>
          <p className="mt-2 text-[24px] font-medium leading-tight tracking-[-0.02em] text-ink">Trava em <span className="serif text-acc">{R.low.n.toLowerCase()}</span>. Comece por {o.n}.</p>
          <button type="button" onClick={onReset} className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] text-ink2 hover:text-ink"><RotateCcw className="size-3.5" />Refazer o Raio-X</button>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={href(f.r)} className="btn-ink inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium">{f.cta}<ArrowRight className="size-4" /></a>
          <button type="button" onClick={onRaioX} className="inline-flex h-12 items-center rounded-full border border-line2 px-5 text-[15px] font-medium text-ink hover:bg-bg">Ver o resultado</button>
        </div>
      </motion.div>
    </Section>
  )
}

/* ───────── Quem faz: sem fotos, sem detalhe técnico, só o que importa para o cliente ───────── */
function QuemFaz() {
  return (
    <Section id="quem-faz" label="Quem faz">
      <SH k="Quem faz" title={<>Uma advogada que aplica. <span className="serif text-acc">Um desenvolvedor que constrói.</span></>} />
      <div className="mt-14 grid gap-3 md:grid-cols-2">
        <motion.article {...reveal()} className="ed-scope flex flex-col rounded-[28px] p-8 md:p-10" style={{ background: 'var(--e-bg)', color: 'var(--e-ink)' }}>
          <p className="font-mono text-[11.5px] uppercase tracking-[0.16em]" style={{ color: 'var(--e-ink2)' }}>Educação e método</p>
          <h3 className="mt-5 text-[44px] leading-none" style={{ fontFamily: 'var(--font-ellen)', fontStyle: 'italic', fontWeight: 500 }}>Ellen Conrado</h3>
          <p className="mt-2 text-[15px]" style={{ color: 'var(--e-ink2)' }}>Advogada e mentora de advogados</p>
          <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed">Conhece a gestão de um escritório por dentro: atendimento, proposta, honorários, equipe e números. Transformou essa rotina no 7Box e em método, e ensina outros advogados a fazer o mesmo.</p>
          <a href={href('educacao')} className="mt-auto inline-flex w-fit items-center gap-2 pt-8 text-[15px] font-medium underline decoration-1 underline-offset-4">Conhecer a educação<ArrowUpRight className="size-4" /></a>
        </motion.article>
        <motion.article {...reveal(0.06)} className="flex flex-col rounded-[28px] bg-[#0E1838] p-8 text-[#E9EDFF] md:p-10">
          <p className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#E9EDFF]/55">Tecnologia e produto</p>
          <h3 className="mt-5 text-[44px] font-medium leading-none tracking-[-0.04em]">Luiggi</h3>
          <p className="mt-2 text-[15px] text-[#E9EDFF]/65">Desenvolvedor Full-Stack e Mobile</p>
          <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-[#E9EDFF]/85">Construiu o 7Box e é quem monta cada Estagiário de IA, automação e aplicativo da Seven. Você explica o problema do escritório e conversa direto com quem vai resolver.</p>
          <a href={href('tecnologia')} className="mt-auto inline-flex w-fit items-center gap-2 pt-8 text-[15px] font-medium underline decoration-1 underline-offset-4">Ver a tecnologia<ArrowUpRight className="size-4" /></a>
        </motion.article>
      </div>
    </Section>
  )
}

/* ───────── Preço na tela: um resumo, com a tabela completa numa página só ───────── */
function PrecoResumo() {
  const rows: [string, string, string, Route][] = [
    ['Educação', 'Mentoria, Caixa Forte e cursos', 'Valores no site da Ellen', 'educacao'],
    ['7Box', 'Software jurídico', '15 dias grátis', '7box'],
    ['Tecnologia', `Estagiário de IA, a partir de`, `${brl(lp(IA.base))}`, 'tecnologia'],
    ['Presença digital', 'Perfil da Empresa no Google', `${brl(today(PK.google))}`, 'presenca'],
  ]
  return (
    <Section id="preco" label="Preço na tela">
      <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
        <SH k="Preço na tela" title={<>Nada de <span className="serif text-acc">“sob consulta”.</span></>} lead={lancOn() ? `Os pacotes têm preço fechado, com ${LANC.pct}% de lançamento nos pagamentos únicos até ${dEnd()}.` : 'Os pacotes têm preço fechado, sempre informado antes da compra.'} />
        <div className="border-t border-line">
          {rows.map(([n, d, p, r], j) => (
            <motion.a key={n} href={href(r)} {...reveal(j * 0.05)} className="group grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-line py-5">
              <span><span className="block text-[19px] font-medium tracking-[-0.01em] text-ink">{n}</span><span className="text-[14px] text-ink2">{d}</span></span>
              <span className="text-right text-[18px] font-medium tracking-[-0.02em] text-ink">{p}</span>
              <ArrowUpRight className="size-4 text-mut transition group-hover:text-ink" />
            </motion.a>
          ))}
          <a href={href('precos')} className="btn-ink mt-6 inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium">Ver a tabela completa<ArrowRight className="size-4" /></a>
        </div>
      </div>
    </Section>
  )
}

export function HomePage({ done, onRaioX, onReset }: { done: number[][] | null; onRaioX: () => void; onReset: () => void }) {
  return (
    <>
      <Hero done={done} onRaioX={onRaioX} />
      <Pains onRaioX={onRaioX} />
      <RaioXBand done={done} onRaioX={onRaioX} onReset={onReset} />
      <Como />
      <QuemFaz />
      <PrecoResumo />
      <Faq />
    </>
  )
}
