import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, FileDown, Gift, Lock, Timer } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Beam, Words } from '@/components/ui/fx'
import { GlassSeven } from '@/components/GlassSeven'
import { FRONTS, FR_BY, SolutionCard } from '@/components/fronts'
import { Faq } from '@/components/Faq'
import { Como } from '@/components/Home3'
import { Result } from '@/components/Result'
import { AnimatedCircularProgressBar } from '@/components/ui/circular-progress'
import { FR, level, recommend, rx } from '@/data/quiz'
import { IA, LANC, PK, brl, dEnd, lancOn, lp, today } from '@/data/catalog'
import { href, type Route } from '@/lib/router'

const WORDS = ['estratégico', 'organizado', 'encontrado', 'produtivo']
const go = (id: string) => { const el = document.getElementById(id); el?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

/* ───────── Hero da Seven: o símbolo em vidro 3D e uma promessa só ───────── */
function Hero({ done, onRaioX }: { done: number[][] | null; onRaioX: () => void }) {
  const [w, setW] = useState(0)
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t = setInterval(() => setW(x => (x + 1) % WORDS.length), 2800); return () => clearInterval(t) }, [])
  const R = done ? rx(done) : null
  return (
    <section id="inicio" aria-labelledby="h-hero" className="relative isolate min-h-[100svh] overflow-hidden">
      <GlassSeven className="-z-10" />
      <div className="mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-14 pt-[50svh] md:px-10 lg:justify-center lg:pb-20 lg:pt-[96px]">
        <div className="max-w-[640px] lg:max-w-[50%]">
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="inline-flex items-center gap-2.5 rounded-full border border-line2 bg-card/60 py-1.5 pl-2 pr-4 text-[13px] font-medium text-ink2 backdrop-blur">
            <span className="relative grid size-5 place-items-center"><span className="absolute size-2 animate-ping rounded-full bg-acc opacity-60" /><span className="size-2 rounded-full bg-acc" /></span>
            {lancOn() ? `Lançamento: ${LANC.pct}% nos pagamentos únicos até ${dEnd()}` : 'Aceleradora de Negócios Jurídicos'}
          </motion.p>
          <h1 id="h-hero" className="mt-7 text-[clamp(46px,5.6vw,92px)] font-medium leading-[0.96] tracking-[-0.055em] text-ink">
            <Words text="Seu escritório" className="block" delay={0.35} />
            <span className="flex items-baseline gap-[0.24em] whitespace-nowrap">
              <Words text="mais" delay={0.47} />
              <span className="relative inline-flex h-[1.16em] items-end overflow-hidden pr-[0.06em]" aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={w} className="serif block text-[1.1em] leading-[1.05] text-acc" initial={{ y: '105%', filter: 'blur(6px)' }} animate={{ y: '0%', filter: 'blur(0px)' }} exit={{ y: '-105%', filter: 'blur(6px)' }} transition={{ duration: 0.65, ease: EASE }}>{WORDS[w]}.</motion.span>
                </AnimatePresence>
              </span>
            </span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: 0.7 }} className="mt-7 max-w-[46ch] text-[17px] leading-relaxed text-ink2 md:text-[18.5px]">
            {R ? <>Seu Raio-X deu <b className="font-medium text-ink">{R.total}/100</b> e o ponto que mais trava é <b className="font-medium text-ink">{R.low.n.toLowerCase()}</b>. O seu plano está logo abaixo.</>
              : <>A Seven junta educação, software, tecnologia e presença digital para advogados. Uma equipe só, do diagnóstico à entrega, com preço na tela.</>}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.85 }} className="mt-9 flex flex-wrap items-center gap-3">
            <button type="button" onClick={R ? () => go('seu-raiox') : onRaioX} className="btn-ink group relative inline-flex h-[54px] items-center gap-3 overflow-hidden rounded-full pl-6 pr-2 text-[15.5px] font-medium">
              {R ? 'Ver o meu plano' : 'Fazer o Raio-X grátis'}
              <span className="grid size-10 place-items-center rounded-full bg-bg text-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5">{R ? <ArrowDown className="size-4" /> : <ArrowRight className="size-4" />}</span>
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-white/25 blur-md" style={{ animation: 'shine 4.5s ease-in-out infinite' }} />
            </button>
            <button type="button" onClick={() => go('solucoes')} className="inline-flex h-[54px] items-center gap-2 rounded-full border border-line2 bg-card/50 px-6 text-[15.5px] font-medium text-ink backdrop-blur transition hover:bg-card">Conhecer as soluções</button>
          </motion.div>
          <motion.ul initial="h" animate="v" variants={{ v: { transition: { staggerChildren: 0.08, delayChildren: 1 } } }} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-ink2">
            {[[Timer, 'Raio-X em 1 minuto'], [Gift, 'Diagnóstico gratuito'], [FileDown, 'Plano em PDF']].map(([I, t]) => { const Ic = I as typeof Timer; return <motion.li key={t as string} variants={{ h: { opacity: 0, y: 6 }, v: { opacity: 1, y: 0 } }} className="flex items-center gap-2"><Ic className="size-4 text-acc" />{t as string}</motion.li> })}
          </motion.ul>
        </div>
      </div>
      <motion.button type="button" onClick={() => go('solucoes')} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[12px] font-medium text-mut lg:flex" aria-label="Rolar para as soluções">
        <span className="relative h-9 w-[22px] rounded-full border border-line2"><motion.span className="absolute left-1/2 top-1.5 h-2 w-[3px] -translate-x-1/2 rounded-full bg-ink2" animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }} transition={{ duration: 1.8, repeat: Infinity }} /></span>
      </motion.button>
    </section>
  )
}

/* ───────── Soluções: as quatro frentes, cada uma levando à sua página ───────── */
function Solucoes({ rec }: { rec: string | null }) {
  return (
    <Section id="solucoes" label="Soluções">
      <SH k="Soluções" title={<>Quatro frentes. <span className="serif text-acc">Uma equipe só.</span></>} lead="Escolha por onde começar. Cada frente tem página própria, com o que está incluso, o preço e o próximo passo." />
      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {FRONTS.map((f, i) => <SolutionCard key={f.k} f={f} i={i} rec={rec === f.k} />)}
      </div>
    </Section>
  )
}

/* ───────── Seu Raio-X: o resultado completo na própria início, ou o convite com uma prévia ───────── */
const DEMO = [[34, 61, 22, 48], [52, 28, 71, 39], [41, 56, 33, 64]]
function RaioX({ done, onRaioX, onReset }: { done: number[][] | null; onRaioX: () => void; onReset: () => void }) {
  const [d, setD] = useState(0)
  useEffect(() => { if (done) return; const t = setInterval(() => setD(x => (x + 1) % DEMO.length), 2600); return () => clearInterval(t) }, [done])
  if (done) return (
    <Section id="seu-raiox" label="Seu Raio-X">
      <SH k="Seu Raio-X" title={<>O plano do seu escritório, <span className="serif text-acc">em uma tela.</span></>} lead="O resultado fica salvo neste navegador. Baixe o PDF, refaça quando quiser ou siga pela porta indicada." />
      <motion.div {...reveal(0.05)} className="mt-12"><Result inline answers={done} onContinue={() => go('solucoes')} cta="Ver todas as soluções" onReset={onReset} onGo={h => { location.hash = h }} /></motion.div>
    </Section>
  )
  return (
    <Section id="seu-raiox" label="Raio-X do escritório">
      <motion.div {...reveal()} className="relative grid overflow-hidden rounded-[36px] bg-[#15122B] text-[#EDEBFA] lg:grid-cols-[1fr_1.05fr]" data-mode="dark">
        <Beam size={160} duration={9} from="#B4A7FF" to="#F9DB5B" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(rgba(180,167,255,.22) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'radial-gradient(circle at 80% 50%, #000, transparent 70%)' }} />
        <div className="relative flex flex-col p-8 md:p-14">
          <p className="font-mono text-[11.5px] uppercase tracking-[0.18em] text-white/55">Raio-X do escritório</p>
          <h2 className="mt-5 max-w-[16ch] text-[clamp(34px,4vw,58px)] font-medium leading-[1.02] tracking-[-0.045em]">Antes de contratar, descubra <span className="serif text-[#B4A7FF]">onde trava.</span></h2>
          <p className="mt-5 max-w-[44ch] text-[16.5px] leading-relaxed text-white/70">Sete perguntas medem o escritório em quatro frentes e montam o seu plano, com a porta indicada para começar e o PDF para guardar.</p>
          <div className="mt-6 flex flex-wrap gap-2 text-[13px] text-white/75">{['1 minuto', 'Gratuito', 'PDF no final'].map(t => <span key={t} className="rounded-full border border-white/12 px-3 py-1.5">{t}</span>)}</div>
          <button type="button" onClick={onRaioX} className="group mt-10 inline-flex h-14 w-fit items-center gap-3 rounded-full bg-white pl-7 pr-2 text-[16px] font-medium text-[#15122B]">Começar o Raio-X<span className="grid size-10 place-items-center rounded-full bg-[#15122B] text-white transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5"><ArrowRight className="size-4" /></span></button>
        </div>
        <div className="relative p-6 md:p-10 lg:pl-0">
          <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-white/[.04] p-6 md:p-8">
            <div className="flex items-start justify-between">
              <div><p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">Prévia · exemplo</p><p className="mt-3 flex items-baseline gap-1 text-[64px] font-medium leading-none tracking-[-0.06em] text-white/90 blur-[5px]">??<span className="text-[15px] tracking-normal text-white/40">/100</span></p></div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[12.5px]"><Lock className="size-3.5" />Seu resultado aparece aqui</span>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {FR.map((f, j) => {
                const v = DEMO[d][j], L = level(v)
                return (
                  <div key={f.k} className="rounded-2xl border border-white/10 p-3 text-center">
                    <AnimatedCircularProgressBar value={v} className="mx-auto size-[72px]" gaugePrimaryColor={L.c} gaugeSecondaryColor="rgba(255,255,255,.1)"><span className="font-mono text-[15px] text-white/85">{v}</span></AnimatedCircularProgressBar>
                    <p className="mt-2 text-[13px] text-white/75">{f.n}</p>
                  </div>
                )
              })}
            </div>
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-white/[.06] px-4 py-3 text-[13.5px] text-white/70"><span>Por onde começar</span><span className="font-medium text-white">a porta indicada para você</span></div>
          </div>
        </div>
      </motion.div>
    </Section>
  )
}

/* ───────── Quem faz ───────── */
function QuemFaz() {
  return (
    <Section id="quem-faz" label="Quem faz">
      <SH k="Quem faz" title={<>Uma advogada que aplica. <span className="serif text-acc">Um desenvolvedor que constrói.</span></>} />
      <div className="mt-14 grid gap-4 md:grid-cols-2">
        <motion.article {...reveal()} className="ed-scope group relative flex flex-col overflow-hidden rounded-[30px] p-8 md:p-10" style={{ background: 'var(--e-bg)', color: 'var(--e-ink)' }}>
          <p className="font-mono text-[11.5px] uppercase tracking-[0.16em]" style={{ color: 'var(--e-ink2)' }}>Educação e método</p>
          <h3 className="mt-5 text-[46px] leading-none" style={{ fontFamily: 'var(--font-ellen)', fontStyle: 'italic', fontWeight: 500 }}>Ellen Conrado</h3>
          <p className="mt-2 text-[15px]" style={{ color: 'var(--e-ink2)' }}>Advogada e mentora de advogados</p>
          <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed">Conhece a gestão de um escritório por dentro: atendimento, proposta, honorários, equipe e números. Transformou essa rotina no 7Box e em método, e ensina outros advogados a fazer o mesmo.</p>
          <a href={href('educacao')} className="mt-auto inline-flex w-fit items-center gap-2 pt-8 text-[15px] font-medium"><span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">Conhecer a educação</span><ArrowUpRight className="size-4" /></a>
        </motion.article>
        <motion.article {...reveal(0.06)} className="group relative flex flex-col overflow-hidden rounded-[30px] bg-[#15122B] p-8 text-[#EDEBFA] md:p-10">
          <p className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-white/55">Tecnologia e produto</p>
          <h3 className="mt-5 text-[46px] font-medium leading-none tracking-[-0.04em]">Luiggi</h3>
          <p className="mt-2 text-[15px] text-white/65">Desenvolvedor Full-Stack e Mobile</p>
          <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-white/85">Construiu o 7Box e é quem monta cada Estagiário de IA, automação e aplicativo da Seven. Você explica o problema do escritório e conversa direto com quem vai resolver.</p>
          <a href={href('tecnologia')} className="mt-auto inline-flex w-fit items-center gap-2 pt-8 text-[15px] font-medium"><span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">Ver a tecnologia</span><ArrowUpRight className="size-4" /></a>
        </motion.article>
      </div>
    </Section>
  )
}

/* ───────── Preço na tela ───────── */
function PrecoResumo() {
  const rows: [string, string, string, Route][] = [
    ['Educação', 'Mentoria, Caixa Forte e cursos', 'Valores no site da Ellen', 'educacao'],
    ['7Box', 'Software jurídico', '15 dias grátis', '7box'],
    ['Tecnologia', 'Estagiário de IA, a partir de', brl(lp(IA.base)), 'tecnologia'],
    ['Presença digital', 'Perfil da Empresa no Google', brl(today(PK.google)), 'presenca'],
  ]
  return (
    <Section id="preco" label="Preço na tela">
      <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
        <SH className="md:grid-cols-1" k="Preço na tela" title={<>Nada de <span className="serif text-acc">“sob consulta”.</span></>} lead={lancOn() ? `Os pacotes têm preço fechado, com ${LANC.pct}% de lançamento nos pagamentos únicos até ${dEnd()}.` : 'Os pacotes têm preço fechado, sempre informado antes da compra.'} />
        <div className="border-t border-line">
          {rows.map(([n, d, p, r], j) => (
            <motion.a key={n} href={href(r)} {...reveal(j * 0.06)} className="group relative grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-line py-5">
              <span className="absolute inset-y-0 -left-4 -right-4 -z-10 origin-left scale-x-0 rounded-2xl bg-card transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
              <span><span className="block text-[19px] font-medium tracking-[-0.01em] text-ink">{n}</span><span className="text-[14px] text-ink2">{d}</span></span>
              <span className="text-right text-[18px] font-medium tracking-[-0.02em] text-ink">{p}</span>
              <ArrowUpRight className="size-4 text-mut transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
            </motion.a>
          ))}
          <a href={href('precos')} className="btn-ink mt-6 inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium">Ver a tabela completa<ArrowRight className="size-4" /></a>
        </div>
      </div>
    </Section>
  )
}

export function HomePage({ done, onRaioX, onReset }: { done: number[][] | null; onRaioX: () => void; onReset: () => void }) {
  const rec = done ? recommend(done).door : null
  void FR_BY
  return (
    <>
      <Hero done={done} onRaioX={onRaioX} />
      <Solucoes rec={rec} />
      <RaioX done={done} onRaioX={onRaioX} onReset={onReset} />
      <Como />
      <QuemFaz />
      <PrecoResumo />
      <Faq />
    </>
  )
}
