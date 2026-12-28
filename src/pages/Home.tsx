import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Lock, MousePointerClick } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Beam, Words } from '@/components/ui/fx'
import { AnimatedBeam } from '@/components/ui/beams'
import { GlassSeven } from '@/components/GlassSeven'
import { FRONTS, FR_BY, FrontArt, SolutionCard } from '@/components/fronts'
import { Faq } from '@/components/Faq'
import { Como } from '@/components/Home3'
import { Result } from '@/components/Result'
import { AnimatedCircularProgressBar } from '@/components/ui/circular-progress'
import { FR, level, recommend, rx, type Door } from '@/data/quiz'
import { href, type Route } from '@/lib/router'

const WORDS = ['estratégico', 'organizado', 'encontrado', 'produtivo']
const go = (id: string) => { const el = document.getElementById(id); el?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

/* ───────── A Seven por dentro: o 7 se desmonta e as frentes saem de dentro dele ───────── */
const DENTRO: { k: Door; n: string; d: string; r: Route; pos: string; from: [number, number] }[] = [
  { k: 'ed', n: 'Educação', d: 'O método da Ellen', r: 'educacao', pos: 'left-[2%] top-[10%] lg:left-[0%] lg:top-[12%]', from: [60, 50] },
  { k: 'bx', n: '7Box', d: 'Software de gestão', r: '7box', pos: 'right-[2%] top-[10%] lg:right-[2%] lg:top-[8%]', from: [-60, 50] },
  { k: 'tc', n: 'Tecnologia', d: 'IA e automação', r: 'tecnologia', pos: 'left-[2%] top-[54%] lg:left-[4%] lg:top-[58%]', from: [60, -50] },
  { k: 'pr', n: 'Presença digital', d: 'Google e site', r: 'presenca', pos: 'right-[2%] top-[54%] lg:right-[0%] lg:top-[56%]', from: [-60, -50] },
]
function Dentro({ open }: { open: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[76px] z-10 h-[44svh] lg:bottom-[6%] lg:left-auto lg:right-0 lg:top-[96px] lg:h-auto lg:w-[52%]">
      <AnimatePresence>
        {open && DENTRO.map((c, j) => (
          <motion.a key={c.k} href={href(c.r)} initial={{ opacity: 0, scale: 0.4, x: c.from[0], y: c.from[1], filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, x: 0, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 0.5, x: c.from[0] * 0.6, y: c.from[1] * 0.6, filter: 'blur(8px)', transition: { duration: 0.35, delay: (3 - j) * 0.03 } }} transition={{ type: 'spring', stiffness: 170, damping: 20, delay: 0.12 + j * 0.07 }}
            className={`group pointer-events-auto absolute w-[46%] max-w-[230px] overflow-hidden rounded-[18px] border border-white/15 bg-[#0E0E18]/90 text-[#EDEBFA] shadow-[0_30px_60px_-25px_rgba(10,8,30,.7)] backdrop-blur-md ${c.pos}`}>
            <span className="relative block aspect-[16/9] overflow-hidden"><FrontArt k={c.k} small zoom /></span>
            <span className="flex items-center justify-between gap-2 px-3.5 py-3">
              <span><span className="block text-[14.5px] font-medium leading-tight">{c.n}</span><span className="block text-[12px] text-white/55">{c.d}</span></span>
              <ArrowUpRight className="size-4 shrink-0 text-white/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </span>
          </motion.a>
        ))}
      </AnimatePresence>
    </div>
  )
}

/* ───────── Hero da Seven: o símbolo em vidro 3D e uma promessa só ───────── */
function Hero({ done, onRaioX }: { done: number[][] | null; onRaioX: () => void }) {
  const [w, setW] = useState(0)
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t = setInterval(() => setW(x => (x + 1) % WORDS.length), 2800); return () => clearInterval(t) }, [])
  const R = done ? rx(done) : null
  const [open, setOpen] = useState(false)
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  return (
    <section id="inicio" aria-labelledby="h-hero" className="relative isolate min-h-[100svh] overflow-hidden">
      <GlassSeven className="-z-10" open={open} onToggle={() => setOpen(o => !o)} />
      <Dentro open={open} />
      <div className="mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-14 pt-[50svh] md:px-10 lg:justify-center lg:pb-20 lg:pt-[96px]">
        <div className="max-w-[640px] lg:max-w-[50%]">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="font-mono text-[11.5px] uppercase tracking-[0.2em] text-mut">Aceleradora de negócios jurídicos</motion.p>
          <h1 id="h-hero" className="mt-6 text-[clamp(46px,5.6vw,92px)] font-medium leading-[0.96] tracking-[-0.055em] text-ink">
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
              : <>Para o advogado que quer parar de improvisar. A gente olha onde o seu escritório trava e resolve com educação, software, tecnologia e presença, do diagnóstico à entrega.</>}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.85 }} className="mt-9 flex flex-wrap items-center gap-3">
            <button type="button" onClick={R ? () => go('seu-raiox') : onRaioX} className="btn-ink group relative inline-flex h-[54px] items-center gap-3 overflow-hidden rounded-full pl-6 pr-2 text-[15.5px] font-medium">
              {R ? 'Ver o meu plano' : 'Fazer o Raio-X grátis'}
              <span className="grid size-10 place-items-center rounded-full bg-bg text-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5">{R ? <ArrowDown className="size-4" /> : <ArrowRight className="size-4" />}</span>
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-white/25 blur-md" style={{ animation: 'shine 4.5s ease-in-out infinite' }} />
            </button>
            <button type="button" onClick={() => go('solucoes')} className="inline-flex h-[54px] items-center gap-2 rounded-full border border-line2 bg-card/50 px-6 text-[15.5px] font-medium text-ink backdrop-blur transition hover:bg-card">Conhecer as soluções</button>
          </motion.div>
          <motion.button type="button" onClick={() => { if (!open && innerWidth < 1024) scrollTo({ top: 0, behavior: 'smooth' }); setOpen(o => !o) }} aria-pressed={open} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 1.05 }} className="group mt-12 flex items-center gap-4 text-left">
            <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-line2 bg-card/60 backdrop-blur">
              <span className="absolute inset-0 animate-ping rounded-full border border-acc/40 [animation-duration:2.6s]" />
              <MousePointerClick className="size-[18px] text-ink" />
            </span>
            <span className="text-[14.5px] leading-snug text-ink2"><b className="block font-medium text-ink">{open ? 'Montar a Seven de novo' : 'Veja a Seven por dentro'}</b>{open ? 'Escolha uma frente para conhecer.' : 'Clique no 7 e ele se desmonta nas quatro frentes.'}</span>
          </motion.button>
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

/* ───────── A Seven no meio: o que trava de um lado, a frente certa do outro ───────── */
const TRAVAS: { t: string; k: Door }[] = [
  { t: 'A consulta não vira contrato', k: 'ed' },
  { t: 'Prazos e financeiro espalhados', k: 'bx' },
  { t: 'Peças repetidas tomando a semana', k: 'tc' },
  { t: 'Ninguém te encontra no Google', k: 'pr' },
]
function Conecta() {
  const box = useRef<HTMLDivElement>(null), hub = useRef<HTMLDivElement>(null)
  const L = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)]
  const Rr = [useRef<HTMLAnchorElement>(null), useRef<HTMLAnchorElement>(null), useRef<HTMLAnchorElement>(null), useRef<HTMLAnchorElement>(null)]
  const [hi, setHi] = useState<number | null>(null)
  return (
    <Section id="conecta" label="A Seven no meio">
      <SH k="Como a Seven entra" title={<>De um lado, o que trava. <span className="serif text-acc">Do outro, a saída.</span></>} lead="A Seven fica no meio: olha o problema do seu escritório e liga você à frente que resolve. Passe o mouse num problema para ver o caminho." />
      <motion.div {...reveal()} ref={box} data-mode="dark" className="relative mt-14 overflow-hidden rounded-[32px] p-6 text-[#EDEBFA] md:p-12" style={{ background: 'radial-gradient(60% 80% at 50% 50%, #1A1640, #0B0A16 75%)' }}>
        <span aria-hidden="true" className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-10">
          <div className="grid gap-3 md:gap-5">
            {TRAVAS.map((x, j) => (
              <div key={x.t} ref={L[j]} onMouseEnter={() => setHi(j)} onMouseLeave={() => setHi(null)} className={`relative z-10 rounded-2xl border px-3 py-3 text-[12.5px] leading-snug transition-all duration-300 md:px-5 md:py-4 md:text-[15px] ${hi === j ? 'border-[#B9A3FF]/60 bg-white/[.08] text-white' : hi === null ? 'border-white/10 bg-white/[.04] text-white/80' : 'border-white/5 bg-white/[.02] text-white/40'}`}>{x.t}</div>
            ))}
          </div>
          <div ref={hub} className="relative z-10 grid size-20 place-items-center rounded-[26px] border border-white/15 bg-[#15122B] shadow-[0_0_60px_rgba(124,92,255,.45)] md:size-28">
            <span className="absolute inset-0 animate-ping rounded-[26px] border border-[#7C5CFF]/30 [animation-duration:3s]" />
            <img src="assets/seven-symbol.png" alt="Seven" className="w-[52%]" />
          </div>
          <div className="grid gap-3 md:gap-5">
            {TRAVAS.map((x, j) => {
              const f = FR_BY[x.k]
              return (
                <a key={x.k} ref={Rr[j]} href={href(f.r)} onMouseEnter={() => setHi(j)} onMouseLeave={() => setHi(null)} className={`group relative z-10 flex items-center gap-3 rounded-2xl border p-2 pr-3 transition-all duration-300 ${hi === j ? 'border-[#B9A3FF]/60 bg-white/[.08]' : hi === null ? 'border-white/10 bg-white/[.04]' : 'border-white/5 bg-white/[.02] opacity-50'}`}>
                  <span className="relative hidden size-11 shrink-0 overflow-hidden rounded-xl md:block"><FrontArt k={x.k} small /></span>
                  <span className="min-w-0 flex-1"><span className="block text-[13px] font-medium leading-tight md:text-[15px]">{f.n}</span><span className="hidden text-[12.5px] text-white/50 md:block">{f.tag}</span></span>
                  <ArrowUpRight className="size-4 shrink-0 text-white/40 transition group-hover:text-white" />
                </a>
              )
            })}
          </div>
        </div>
        {TRAVAS.map((_, j) => <AnimatedBeam key={'l' + j} container={box} from={L[j]} to={hub} curvature={(j - 1.5) * -30} duration={3.2 + j * 0.3} delay={j * 0.25} dim={hi !== null && hi !== j} />)}
        {TRAVAS.map((_, j) => <AnimatedBeam key={'r' + j} container={box} from={hub} to={Rr[j]} curvature={(j - 1.5) * 30} duration={3.2 + j * 0.3} delay={0.8 + j * 0.25} dim={hi !== null && hi !== j} c1="#B9A3FF" c2="#F9DB5B" />)}
      </motion.div>
    </Section>
  )
}

/* ───────── Por onde começar: o caminho muda conforme o momento do escritório ───────── */
const MOMENTOS: { k: string; t: string; d: string; trava: string; passos: { f: 'ed' | 'bx' | 'tc' | 'pr'; n: string; why: string; to: string }[] }[] = [
  { k: 'comecando', t: 'Estou começando', d: 'Primeiros clientes, estrutura em construção.', trava: 'Pouca gente sabe que você advoga, e a consulta nem sempre vira contrato.',
    passos: [
      { f: 'pr', n: 'Perfil da Empresa no Google', why: 'Quem pesquisa a sua área na cidade encontra você e chega pelo WhatsApp.', to: '#/presenca/pacotes' },
      { f: 'ed', n: 'Mentoria Virada Estratégica', why: '12 semanas com a Ellen para destravar do primeiro contato ao contrato assinado.', to: '#/educacao/ofertas' },
      { f: 'bx', n: '7Box Caixa Essencial', why: 'Quando os casos crescerem, prazos e financeiro saem da planilha.', to: '#/7box' },
    ] },
  { k: 'estrutura', t: 'Tenho clientes, mas falta estrutura', d: 'Atendo bem, mas tudo depende de mim.', trava: 'Prazos, propostas e recebimentos ficam espalhados, e o seu tempo some na operação.',
    passos: [
      { f: 'bx', n: '7Box', why: 'Processos, prazos, clientes e financeiro num painel só. 15 dias grátis.', to: '#/7box' },
      { f: 'tc', n: 'Estagiário de IA', why: 'As peças parecidas saem no padrão do escritório, para você revisar e assinar.', to: '#/tecnologia/montar' },
      { f: 'ed', n: 'Caixa Forte', why: 'Um tema de gestão por mês, com encontro ao vivo toda semana.', to: '#/educacao/ofertas' },
    ] },
  { k: 'crescer', t: 'Tenho equipe e quero crescer', d: 'Preciso de processo, números e presença.', trava: 'A equipe cresce mais rápido que o processo, e falta número para decidir.',
    passos: [
      { f: 'bx', n: '7Box Caixa Estratégica ou Inteligente', why: 'Equipes, ranking, CRM com funil e previsão de receita.', to: '#/7box' },
      { f: 'pr', n: 'Site e tráfego pago', why: 'Mais de uma área de atuação, cada uma com a sua página e campanha.', to: '#/presenca/pacotes' },
      { f: 'tc', n: 'Automações sob medida', why: 'As tarefas repetidas da equipe passam a acontecer sozinhas.', to: '#/tecnologia/sob-medida' },
    ] },
  { k: 'modernizar', t: 'Quero modernizar o que já funciona', d: 'Ganhar tempo com tecnologia.', trava: 'O escritório anda, mas gasta horas em tarefas que um sistema faria.',
    passos: [
      { f: 'tc', n: 'Estagiário de IA', why: 'Treinado com os seus modelos, em qualquer área do direito.', to: '#/tecnologia/montar' },
      { f: 'tc', n: 'Automações e aplicativos', why: 'Integração entre as ferramentas que você usa, ou uma ferramenta só sua.', to: '#/tecnologia/sob-medida' },
      { f: 'bx', n: '7Box', why: 'Centro de Inteligência: onde o dinheiro escapa e o que fazer agora.', to: '#/7box' },
    ] },
]
function Momentos({ onRaioX }: { onRaioX: () => void }) {
  const [i, setI] = useState(0)
  const m = MOMENTOS[i]
  return (
    <Section id="por-onde" label="Por onde começar">
      <SH k="Por onde começar" title={<>O caminho certo depende <span className="serif text-acc">do seu momento.</span></>} lead="Escolha a frase que mais parece com o seu escritório hoje. A gente mostra a ordem que costuma funcionar." />
      <div className="mt-14 grid gap-3 lg:grid-cols-[.82fr_1.18fr]">
        <div role="tablist" aria-label="Momento do escritório" className="grid content-start gap-2">
          {MOMENTOS.map((x, j) => (
            <button key={x.k} role="tab" aria-selected={i === j} type="button" onClick={() => setI(j)} className="group relative rounded-[22px] p-5 text-left md:p-6">
              {i === j ? <motion.span layoutId="mom-hi" className="absolute inset-0 rounded-[22px] border border-line2 bg-card shadow-[var(--shadow)]" transition={{ type: 'spring', stiffness: 420, damping: 38 }} /> : <span className="absolute inset-0 rounded-[22px] border border-transparent transition-colors group-hover:border-line" />}
              <span className="relative flex items-start gap-4">
                <span className={`mt-1 grid size-5 shrink-0 place-items-center rounded-full border transition-colors ${i === j ? 'border-acc bg-acc' : 'border-line2'}`}>{i === j && <motion.span layoutId="mom-dot" className="size-2 rounded-full bg-onacc" />}</span>
                <span><span className={`block text-[18px] font-medium tracking-[-0.015em] transition-colors ${i === j ? 'text-ink' : 'text-ink2'}`}>{x.t}</span><span className="mt-1 block text-[14.5px] text-mut">{x.d}</span></span>
              </span>
            </button>
          ))}
          <button type="button" onClick={onRaioX} className="mt-3 inline-flex items-center gap-2 px-5 text-[14.5px] font-medium text-ink underline decoration-line2 underline-offset-[6px] transition hover:decoration-ink">Prefere um plano feito para você? Faça o Raio-X<ArrowRight className="size-4" /></button>
        </div>
        <div className="relative overflow-hidden rounded-[30px] bg-[#15122B] p-6 text-[#EDEBFA] md:p-10" data-mode="dark">
          <Beam size={170} duration={11} />
          <AnimatePresence mode="wait">
            <motion.div key={m.k} initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }} transition={{ duration: 0.4, ease: EASE }}>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">Onde costuma travar</p>
              <p className="mt-3 max-w-[40ch] text-[clamp(20px,2vw,26px)] font-medium leading-snug tracking-[-0.02em]">{m.trava}</p>
              <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">A ordem que a gente sugere</p>
              <ol className="relative mt-5 grid gap-3">
                <motion.span aria-hidden="true" className="absolute bottom-8 left-[27px] top-8 w-px origin-top bg-gradient-to-b from-[#B9A3FF] to-transparent" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.15 }} />
                {m.passos.map((p, j) => (
                  <motion.li key={p.n} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: EASE, delay: 0.15 + j * 0.12 }}>
                    <a href={p.to} className="group relative flex items-center gap-4 rounded-[18px] border border-white/[.07] bg-white/[.03] p-2.5 pr-4 transition-colors hover:bg-white/[.07]">
                      <span className="relative size-[38px] shrink-0 overflow-hidden rounded-[12px] border border-white/10 md:size-[58px]"><FrontArt k={p.f} small /></span>
                      <span className="min-w-0 flex-1"><span className="block text-[16px] font-medium leading-tight">{p.n}</span><span className="mt-1 block text-[13.5px] leading-snug text-white/60">{p.why}</span></span>
                      <ArrowUpRight className="size-4 shrink-0 text-white/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </a>
                  </motion.li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}

/* ───────── Quem faz: as duas pessoas por trás da Seven ───────── */
function Pessoa({ img, cover, nome, full, papel, texto, faz, links, tone, i }: { img?: string; cover?: boolean; nome: string; full?: string; papel: string; texto: string; faz: string[]; links: [string, string, boolean?][]; tone: 'ed' | 'tc'; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const ed = tone === 'ed'
  return (
    <motion.article ref={ref} {...reveal(i * 0.08)} className="group relative flex flex-col overflow-hidden rounded-[32px] text-[#EDEBFA]" style={{ background: ed ? 'radial-gradient(90% 70% at 70% 30%, #3A1E2A, #120B10 70%)' : 'radial-gradient(90% 70% at 70% 30%, #2C2063, #0D0B1A 70%)' }}>
      <div className="relative h-[320px] overflow-hidden md:h-[360px]">
        {img && cover ? (
          <motion.img style={{ y, scale: 1.12 }} src={img} alt={`${nome}, ${papel.toLowerCase()}`} loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_28%] transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.16]" />
        ) : img ? (
          <motion.img style={{ y }} src={img} alt={`${nome}, ${papel.toLowerCase()}`} loading="lazy" className="absolute bottom-0 left-1/2 h-[104%] w-auto max-w-none -translate-x-1/2 origin-bottom object-contain transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.04]" />
        ) : (
          <motion.div style={{ y }} className="absolute bottom-0 left-1/2 grid h-[92%] w-[56%] -translate-x-1/2 place-items-center">
            <span className="absolute inset-0 rounded-t-[999px] border border-white/10 bg-gradient-to-b from-white/[.07] to-transparent" />
            <span className="relative text-[clamp(90px,12vw,170px)] font-medium leading-none tracking-[-0.06em] text-white/[.12]">LB</span>
            <span className="absolute bottom-6 rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">foto em breve</span>
          </motion.div>
        )}
        <span className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: `linear-gradient(180deg, transparent, ${ed ? '#120B10' : '#0D0B1A'})` }} />
      </div>
      <div className="relative p-7 pb-6 md:p-10 md:pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">{papel}</p>
        <h3 className="mt-4 text-[clamp(40px,4.4vw,60px)] leading-[0.95]" style={ed ? { fontFamily: 'var(--font-ellen)', fontStyle: 'italic', fontWeight: 500 } : { fontWeight: 500, letterSpacing: '-0.045em' }}>{nome}</h3>
        {full && <p className="mt-2 text-[13.5px] text-white/45">{full}</p>}
        <p className="mt-5 max-w-[40ch] text-[16px] leading-relaxed text-white/80">{texto}</p>
      </div>
      <div className="relative mt-auto p-7 pt-0 md:p-10 md:pt-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">O que faz por você</p>
        <ul className="mt-4 grid gap-2.5">{faz.map((t, j) => <motion.li key={t} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + j * 0.08 }} className="flex items-start gap-2.5 text-[15px] text-white/85"><Check className="mt-0.5 size-4 shrink-0" style={{ color: ed ? '#E8B9A6' : '#B9A3FF' }} />{t}</motion.li>)}</ul>
        <div className="mt-8 flex flex-wrap gap-2">
          {links.map(([t, h, ext], j) => (
            <a key={t} href={h} target={ext ? '_blank' : undefined} rel={ext ? 'noopener' : undefined} className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-medium transition ${j === 0 ? 'bg-white text-[#15122B] hover:bg-white/90' : 'border border-white/20 hover:bg-white/10'}`}>{t}{ext ? <ArrowUpRight className="size-4" /> : <ArrowRight className="size-4" />}</a>
          ))}
        </div>
      </div>
    </motion.article>
  )
}
function QuemFaz() {
  return (
    <Section id="quem-faz" label="Quem faz">
      <SH k="Quem faz" title={<>Duas pessoas. <span className="serif text-acc">O escritório inteiro coberto.</span></>} lead="Uma advogada que vive a gestão de um escritório por dentro e um desenvolvedor que transforma o que se repete em ferramenta. Você fala direto com quem faz." />
      <div className="mt-14 grid gap-4 lg:grid-cols-2">
        <Pessoa i={0} tone="ed" img="assets/ellen-founder.webp" nome="Ellen Conrado" papel="Advogada e mentora de advogados"
          texto="Começou sem escritório, sem carro e sem padrinho. Organizou na prática o caminho do cliente, do primeiro contato ao contrato, e hoje ensina esse método a advogados que estão construindo o próprio escritório."
          faz={['Mentoria em turma pequena, com o seu caso olhado de perto', 'Comunidade de gestão com um tema por mês', 'Pós-graduada em Direito de Família, Imobiliário, Gestão de Escritório e Psicanálise']}
          links={[['Estudar com a Ellen', '#/educacao'], ['ellenconrado.com', 'https://ellenconrado.com', true]]} />
        <Pessoa i={1} tone="tc" img="assets/luiggi.webp" cover nome="Luiggi" full="Luiz Felipe Borges · desenvolvedor de sistemas e aplicativos" papel="Tecnologia e produto"
          texto="Transforma a rotina do escritório em software. Criou o 7Box, monta os Estagiários de IA e desenvolve automações, aplicativos e sites sob medida. Se uma tarefa se repete toda semana, ele faz uma ferramenta para ela."
          faz={['Sistemas e aplicativos feitos para o seu fluxo de trabalho', 'Automações entre as ferramentas que você já usa', 'Estagiário de IA treinado com os seus modelos de peça']}
          links={[['Ver a tecnologia', '#/tecnologia'], ['Conhecer o 7Box', '#/7box']]} />
      </div>
    </Section>
  )
}

/* ───────── Como você paga: sem tabela na início, só o formato de cada frente ───────── */
function ComoPaga() {
  const rows: [string, string, string, Route][] = [
    ['Educação', 'Turma, comunidade e cursos rápidos', 'Pix ou cartão em até 12x', 'educacao'],
    ['7Box', 'Assinatura mensal, sem fidelidade', '15 dias grátis, sem cartão', '7box'],
    ['Tecnologia', 'Implantação e manutenção mensal', 'Preço fechado antes de começar', 'tecnologia'],
    ['Presença digital', 'Pacotes de Google, site e marca', 'Preço fechado antes de começar', 'presenca'],
  ]
  return (
    <Section id="investimento" label="Investimento">
      <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
        <SH className="md:grid-cols-1" k="Investimento" title={<>Você sabe quanto custa <span className="serif text-acc">antes de começar.</span></>} lead="Cada frente tem o seu jeito de pagar. Os valores estão todos na página de preços, sem “sob consulta”." />
        <div className="border-t border-line">
          {rows.map(([n, d, p, r], j) => (
            <motion.a key={n} href={href(r)} {...reveal(j * 0.06)} className="group relative grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-5 md:grid-cols-[1fr_auto_auto]">
              <span className="absolute inset-y-0 -left-4 -right-4 -z-10 origin-left scale-x-0 rounded-2xl bg-card transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
              <span><span className="block text-[19px] font-medium tracking-[-0.01em] text-ink">{n}</span><span className="text-[14px] text-ink2">{d}</span></span>
              <span className="hidden text-right text-[14.5px] text-ink2 md:block">{p}</span>
              <ArrowUpRight className="size-4 text-mut transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
            </motion.a>
          ))}
          <a href={href('precos')} className="btn-ink mt-6 inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium">Ver todos os preços<ArrowRight className="size-4" /></a>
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
      <Conecta />
      <Momentos onRaioX={onRaioX} />
      <RaioX done={done} onRaioX={onRaioX} onReset={onReset} />
      <QuemFaz />
      <Como />
      <ComoPaga />
      <Faq />
    </>
  )
}
