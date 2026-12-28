import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Lock, MousePointerClick } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Beam, Words } from '@/components/ui/fx'
import { AnimatedBeam } from '@/components/ui/beams'
import { SevenStage } from '@/components/SevenStage'
import { Ecossistema } from '@/components/Ecossistema'
import { MenuIcon } from '@/components/MenuIcons'
import { FR_BY, FrontArt, FrontSelector } from '@/components/fronts'
import { Faq } from '@/components/Faq'
import { Como } from '@/components/Home3'
import { Result } from '@/components/Result'
import { AnimatedCircularProgressBar } from '@/components/ui/circular-progress'
import { FR, level, recommend, rx, type Door } from '@/data/quiz'
import { href, type Route } from '@/lib/router'
import { IA, LANC, PK, brl, lancOn, lp } from '@/data/catalog'

const WORDS = ['estratégico', 'organizado', 'encontrado', 'produtivo']
const go = (id: string) => { const el = document.getElementById(id); el?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

/* ───────── Hero da Seven: o 7 em vidro, montado lâmina por lâmina num set escuro ───────── */
const LAMINAS = ['Educação', '7Box', 'Tecnologia', 'Presença digital']
function Hero({ done, onRaioX, live }: { done: number[][] | null; onRaioX: () => void; live: boolean }) {
  const [w, setW] = useState(0)
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t = setInterval(() => setW(x => (x + 1) % WORDS.length), 2800); return () => clearInterval(t) }, [])
  const R = done ? rx(done) : null
  const [nonce, setNonce] = useState(0), [step, setStep] = useState(-1)
  const sec = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sec, offset: ['start start', 'end start'] })
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]), lift = useTransform(scrollYProgress, [0, 1], [0, -90])
  const built = step > LAMINAS.length
  return (
    <section ref={sec} id="inicio" aria-labelledby="h-hero" data-mode="dark" className="relative isolate min-h-[100svh] overflow-hidden bg-[#07070D] text-ink">
      <SevenStage className="-z-10" nonce={nonce} onStep={setStep} onPick={() => setNonce(n => n + 1)} />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block" style={{ background: 'linear-gradient(90deg, rgba(7,7,13,.9) 0%, rgba(7,7,13,.55) 34%, rgba(7,7,13,0) 58%)' }} />
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40" style={{ background: 'linear-gradient(180deg, transparent, var(--bg))' }} />
      <motion.div style={{ opacity: fade, y: lift }} className="mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-12 pt-[48svh] md:px-10 lg:justify-center lg:pb-24 lg:pt-[96px]">
        <div className="max-w-[640px] lg:max-w-[48%]">
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.25 }} className="serif text-[clamp(22px,2.1vw,31px)] leading-none text-[#C4B2FF]">Aceleradora de negócios jurídicos</motion.p>
          <h1 id="h-hero" className="mt-6 text-[clamp(46px,6vw,100px)] font-medium leading-[0.95] tracking-[-0.058em] text-white">
            <Words text="Seu escritório" className="block" delay={0.35} />
            <span className="flex items-baseline gap-[0.22em] whitespace-nowrap">
              <Words text="mais" delay={0.47} />
              <span className="relative inline-flex h-[1.18em] items-end overflow-hidden pr-[0.08em] [clip-path:inset(0_-0.3em)]" aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={w} className="serif block text-[1.06em] leading-[1.05] text-[#C4B2FF]" initial={{ y: '105%', filter: 'blur(6px)' }} animate={{ y: '0%', filter: 'blur(0px)' }} exit={{ y: '-105%', filter: 'blur(6px)' }} transition={{ duration: 0.65, ease: EASE }}>{WORDS[w]}.</motion.span>
                </AnimatePresence>
              </span>
            </span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: 0.7 }} className="mt-7 max-w-[44ch] text-[17px] leading-relaxed text-white/70 md:text-[18.5px]">
            {R ? <>Seu Raio-X deu <b className="font-medium text-white">{R.total}/100</b> e o ponto que mais trava é <b className="font-medium text-white">{R.low.n.toLowerCase()}</b>. O seu plano está logo abaixo.</>
              : <>Para o advogado que quer parar de improvisar. A gente olha onde o seu escritório trava e resolve com educação, software, tecnologia e presença, do diagnóstico à entrega.</>}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.85 }} className="mt-9 flex flex-wrap items-center gap-3">
            <button type="button" onClick={R ? () => go('seu-raiox') : onRaioX} className="group relative inline-flex h-[54px] items-center gap-3 overflow-hidden rounded-full bg-white pl-6 pr-2 text-[15.5px] font-medium text-[#0B0A16]">
              {R ? 'Ver o meu plano' : 'Fazer o Raio-X grátis'}
              <span className="grid size-10 place-items-center rounded-full bg-[#0B0A16] text-white transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5">{R ? <ArrowDown className="size-4" /> : <ArrowRight className="size-4" />}</span>
            </button>
            <button type="button" onClick={() => go('solucoes')} className="inline-flex h-[54px] items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-6 text-[15.5px] font-medium text-white backdrop-blur transition hover:bg-white/10">Conhecer as soluções</button>
          </motion.div>
        </div>
      </motion.div>
      {/* a montagem: antes do clique, o convite; durante, as quatro lâminas acendem; no fim, montar de novo */}
      <motion.div style={{ opacity: fade }} className="absolute inset-x-5 top-[38svh] flex justify-center md:inset-x-10 lg:inset-x-auto lg:bottom-[9%] lg:right-[7%] lg:top-auto lg:w-[40%]">
        <AnimatePresence mode="wait" initial={false}>
          {step < 0 ? (
            <motion.button key="go" type="button" onClick={() => setNonce(n => n + 1)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.5, ease: EASE, delay: 0.6 }}
              className="group flex items-center gap-4 text-left">
              <span className="relative grid size-12 place-items-center rounded-full border border-white/20 bg-white/[.04] text-white backdrop-blur transition group-hover:border-white/40">
                <span aria-hidden="true" className="absolute inset-0 rounded-full border border-[#C4B2FF]/50 [animation:ping_2.4s_cubic-bezier(0,0,.2,1)_infinite]" />
                <MousePointerClick className="size-[18px]" />
              </span>
              <span><span className="block text-[15px] font-medium text-white">Clique no 7 para montar a Seven</span><span className="block text-[13.5px] text-white/55">Quatro frentes, uma lâmina de cada vez.</span></span>
            </motion.button>
          ) : (
            <motion.button key="hud" type="button" onClick={() => setNonce(n => n + 1)} disabled={!built} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="group flex w-full max-w-[460px] flex-col items-center gap-3 text-center disabled:cursor-default">
              <span className="hidden w-full items-center gap-2 sm:flex" aria-hidden="true">
                {LAMINAS.map((n, j) => (
                  <span key={n} className="flex flex-1 flex-col items-center gap-2">
                    <span className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10"><motion.span className="absolute inset-0 origin-left rounded-full bg-[#C4B2FF]" initial={false} animate={{ scaleX: step > j ? 1 : 0 }} transition={{ duration: 0.45, ease: EASE }} /></span>
                    <motion.span animate={{ color: step > j ? '#FFFFFF' : 'rgba(255,255,255,.3)', y: step === j + 1 && !built ? [-3, 0] : 0 }} transition={{ duration: 0.35 }} className="text-[12.5px] md:text-[13px]">{n}</motion.span>
                  </span>
                ))}
              </span>
              <span className={`inline-flex items-center gap-2 text-[13.5px] transition-all duration-700 ${built ? 'translate-y-0 text-white/70 opacity-100 group-hover:text-white' : 'translate-y-1 opacity-0'}`}>
                <MousePointerClick className="size-4" />Clique no 7 para montar de novo
              </span>
              <span className="sr-only">{built ? 'A Seven está montada com as quatro frentes. Clique para ver a montagem de novo.' : 'Montando a Seven.'}</span>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

/* ───────── Soluções: as quatro frentes, cada uma levando à sua página ───────── */
function Solucoes({ rec }: { rec: string | null }) {
  return (
    <Section id="solucoes" label="Soluções">
      <SH k="Soluções" title={<>Quatro frentes. <span className="serif text-acc">Uma equipe só.</span></>} lead="Passe o mouse em cada frente para abrir. Cada uma tem página própria, com o que está incluso e o próximo passo." />
      <FrontSelector rec={rec as Door | null} />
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
          <p className="tag text-white/55">Raio-X do escritório</p>
          <h2 className="mt-5 max-w-[16ch] text-[clamp(34px,4vw,58px)] font-medium leading-[1.02] tracking-[-0.045em]">Antes de contratar, descubra <span className="serif text-[#B4A7FF]">onde trava.</span></h2>
          <p className="mt-5 max-w-[44ch] text-[16.5px] leading-relaxed text-white/70">Sete perguntas medem o escritório em quatro frentes e montam o seu plano, com a porta indicada para começar e o PDF para guardar.</p>
          <div className="mt-6 flex flex-wrap gap-2 text-[13px] text-white/75">{['1 minuto', 'Gratuito', 'PDF no final'].map(t => <span key={t} className="rounded-full border border-white/12 px-3 py-1.5">{t}</span>)}</div>
          <button type="button" onClick={onRaioX} className="group mt-10 inline-flex h-14 w-fit items-center gap-3 rounded-full bg-white pl-7 pr-2 text-[16px] font-medium text-[#15122B]">Começar o Raio-X<span className="grid size-10 place-items-center rounded-full bg-[#15122B] text-white transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5"><ArrowRight className="size-4" /></span></button>
        </div>
        <div className="relative p-6 md:p-10 lg:pl-0">
          <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-white/[.04] p-6 md:p-8">
            <div className="flex items-start justify-between">
              <div><p className="tag text-white/45">Prévia · exemplo</p><p className="mt-3 flex items-baseline gap-1 text-[64px] font-medium leading-none tracking-[-0.06em] text-white/90 blur-[5px]">??<span className="text-[15px] tracking-normal text-white/40">/100</span></p></div>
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

/* ───────── Por onde começar: o caminho muda conforme o momento do escritório ───────── */
const MOMENTOS: { k: string; t: string; d: string; trava: string; passos: { f: 'ed' | 'bx' | 'tc' | 'pr'; n: string; why: string; to: string }[] }[] = [
  { k: 'comecando', t: 'Estou começando', d: 'Primeiros clientes, estrutura em construção.', trava: 'Pouca gente sabe que você advoga, e a consulta nem sempre vira contrato.',
    passos: [
      { f: 'pr', n: 'Perfil da Empresa no Google', why: 'Quem pesquisa a sua área na cidade encontra você e chega pelo WhatsApp.', to: '#/presenca/pacotes' },
      { f: 'ed', n: 'Mentoria Virada Estratégica', why: '12 semanas com a Ellen para destravar do primeiro contato ao contrato assinado.', to: '#/educacao/caminhos' },
      { f: 'bx', n: '7Box Caixa Essencial', why: 'Quando os casos crescerem, prazos e financeiro saem da planilha.', to: '#/7box' },
    ] },
  { k: 'estrutura', t: 'Tenho clientes, mas falta estrutura', d: 'Atendo bem, mas tudo depende de mim.', trava: 'Prazos, propostas e recebimentos ficam espalhados, e o seu tempo some na operação.',
    passos: [
      { f: 'bx', n: '7Box', why: 'Processos, prazos, clientes e financeiro num painel só. 15 dias grátis.', to: '#/7box' },
      { f: 'tc', n: 'Estagiário de IA', why: 'As peças parecidas saem no padrão do escritório, para você revisar e assinar.', to: '#/tecnologia/montar' },
      { f: 'ed', n: 'Caixa Forte', why: 'Um tema de gestão por mês, com encontro ao vivo toda semana.', to: '#/educacao/caminhos' },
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
const TINT: Record<'ed' | 'bx' | 'tc' | 'pr', string> = { ed: '#8A4A5E', bx: '#1E3A8A', tc: '#5B3FE0', pr: '#4C3FD0' }
const FNAME: Record<'ed' | 'bx' | 'tc' | 'pr', string> = { ed: 'Educação', bx: '7Box', tc: 'Tecnologia', pr: 'Presença digital' }
function Momentos({ onRaioX }: { onRaioX: () => void }) {
  const [i, setI] = useState(0)
  const m = MOMENTOS[i], [first, ...next] = m.passos
  const box = useRef<HTMLDivElement>(null), card = useRef<HTMLDivElement>(null)
  const rows = useRef(MOMENTOS.map(() => ({ current: null as HTMLButtonElement | null })))
  return (
    <Section id="por-onde" label="Por onde começar">
      <SH k="Por onde começar" title={<>O caminho certo depende <span className="serif text-acc">do seu momento.</span></>} lead="Escolha a frase que mais parece com o seu escritório hoje. A gente mostra por onde começar e o que vem depois." />
      <div ref={box} className="relative mt-12 grid gap-4 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-16">
        {/* os momentos, como uma escolha só */}
        <div role="radiogroup" aria-label="Momento do escritório" className="grid content-start gap-2">
          {MOMENTOS.map((x, j) => {
            const on = i === j
            return (
              <button key={x.k} ref={el => { rows.current[j].current = el }} role="radio" aria-checked={on} type="button" onClick={() => setI(j)}
                className="group relative flex items-start gap-4 rounded-[20px] p-5 text-left transition-colors">
                {on ? <motion.span layoutId="mom-row" className="absolute inset-0 rounded-[20px] border border-line2 bg-card shadow-[var(--shadow)]" transition={{ type: 'spring', stiffness: 420, damping: 38 }} /> : <span className="absolute inset-0 rounded-[20px] transition-colors group-hover:bg-card/60" />}
                <span className={`relative mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-[1.5px] transition-colors duration-300 ${on ? 'border-acc' : 'border-line2 group-hover:border-mut'}`}>
                  <motion.span initial={false} animate={{ scale: on ? 1 : 0 }} transition={{ type: 'spring', stiffness: 500, damping: 26 }} className="size-3 rounded-full bg-acc" />
                </span>
                <span className="relative">
                  <span className={`block text-[18px] font-medium leading-snug tracking-[-0.015em] transition-colors ${on ? 'text-ink' : 'text-ink2'}`}>{x.t}</span>
                  <span className="mt-1 block text-[14.5px] text-mut">{x.d}</span>
                </span>
              </button>
            )
          })}
        </div>
        {/* a recomendação: por onde começar, em destaque; o que vem depois, em seguida */}
        <div ref={card} className="relative overflow-hidden rounded-[30px] border border-line bg-card" style={{ boxShadow: 'var(--shadow)' }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={m.k} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: EASE }} className="relative">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[260px] opacity-[.14] transition-colors duration-700" style={{ background: `radial-gradient(80% 100% at 80% 0%, ${TINT[first.f]}, transparent 70%)` }} />
              <div className="relative grid gap-6 p-7 md:grid-cols-[1fr_200px] md:p-9">
                <div>
                  <p className="text-[14.5px] text-mut">Onde costuma travar</p>
                  <p className="mt-1.5 max-w-[42ch] text-[16px] leading-relaxed text-ink2">{m.trava}</p>
                  <p className="mt-7 text-[14.5px] text-acc">Comece por</p>
                  <h3 className="mt-1 text-[clamp(28px,2.8vw,40px)] font-medium leading-[1.04] tracking-[-0.035em] text-ink">{first.n}</h3>
                  <p className="mt-3 max-w-[44ch] text-[16px] leading-relaxed text-ink2">{first.why}</p>
                  <a href={first.to} className="group/b mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[var(--btn)] pl-5 pr-1.5 text-[15px] font-medium text-[var(--btn-ink)]">Ver como funciona<span className="grid size-9 place-items-center rounded-full bg-[var(--btn-ink)] text-[var(--btn)] transition-transform duration-500 group-hover/b:translate-x-0.5"><ArrowRight className="size-4" /></span></a>
                </div>
                <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[20px] md:block"><FrontArt k={first.f} small /><span className="absolute bottom-3 left-3"><MenuIcon id={first.f === 'bx' ? 'box7' : first.f} k={first.f} /></span></div>
              </div>
              <div className="relative border-t border-line p-7 md:px-9">
                <p className="text-[14.5px] text-mut">Depois, quando fizer sentido</p>
                <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                  {next.map((p, j) => (
                    <motion.li key={p.n} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: EASE, delay: 0.15 + j * 0.08 }}>
                      <a href={p.to} className="group/n flex h-full items-start gap-3 rounded-[18px] border border-line p-4 transition-colors hover:border-line2 hover:bg-bg">
                        <MenuIcon id={p.f === 'bx' ? 'box7' : p.f} k={p.f} size="sm" />
                        <span className="min-w-0 flex-1"><span className="block text-[13px] text-mut">{j === 0 ? 'Em seguida' : 'Mais adiante'} · {FNAME[p.f]}</span><span className="mt-0.5 block text-[15.5px] font-medium leading-snug text-ink">{p.n}</span><span className="mt-1 block text-[13.5px] leading-snug text-ink2">{p.why}</span></span>
                        <ArrowUpRight className="size-4 shrink-0 text-mut transition group-hover/n:-translate-y-0.5 group-hover/n:translate-x-0.5 group-hover/n:text-ink" />
                      </a>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="hidden lg:block">{MOMENTOS.map((x, j) => <AnimatedBeam key={x.k} container={box} from={rows.current[j]} to={card} fromSide="right" toSide="left" toDy={-120} active={i === j} hot={i === j} dots={false} rail={0} duration={2.2} />)}</div>
      </div>
      <button type="button" onClick={onRaioX} className="mt-8 inline-flex items-center gap-2 text-[14.5px] font-medium text-ink underline decoration-line2 underline-offset-[6px] transition hover:decoration-ink">Prefere um plano feito para o seu escritório? Faça o Raio-X<ArrowRight className="size-4" /></button>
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
    <motion.article ref={ref} {...reveal(i * 0.08)} className={`pc group relative flex flex-col overflow-hidden rounded-[32px] border border-[color:var(--pc-line)] ${ed ? 'pc-ed' : 'pc-tc'}`}>
      <div className="relative h-[320px] overflow-hidden md:h-[360px]">
        {img && cover ? (
          <>
            {/* o fundo da própria foto, ampliado e desfocado, ocupa a área inteira; a foto nítida fica no centro com as bordas se desfazendo */}
            <img src={img} alt="" aria-hidden="true" className="absolute inset-0 size-full scale-[1.5] object-cover object-[50%_35%] blur-[34px] brightness-[.8] saturate-[.85]" />
            <motion.div style={{ y }} className="absolute inset-x-0 bottom-0 top-[4%] flex justify-center">
              <img src={img} alt={`${nome}, ${papel.toLowerCase()}`} loading="lazy" className="h-full w-auto max-w-none object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.03]" style={{ maskImage: 'radial-gradient(56% 66% at 50% 44%, #000 40%, transparent 92%)' }} />
            </motion.div>
          </>
        ) : img ? (
          <motion.img style={{ y }} src={img} alt={`${nome}, ${papel.toLowerCase()}`} loading="lazy" className="absolute bottom-0 left-1/2 h-[104%] w-auto max-w-none -translate-x-1/2 origin-bottom object-contain transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.04]" />
        ) : null}
        <span className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: 'linear-gradient(180deg, transparent, var(--pc-fade))' }} />
      </div>
      <div className="relative p-7 pb-6 md:p-10 md:pb-6">
        <p className="tag opacity-60">{papel}</p>
        <h3 className="mt-4 text-[clamp(40px,4.4vw,60px)] leading-[0.95]" style={ed ? { fontFamily: 'var(--font-ellen)', fontStyle: 'italic', fontWeight: 500 } : { fontWeight: 500, letterSpacing: '-0.045em' }}>{nome}</h3>
        {full && <p className="mt-2 text-[13.5px] opacity-55">{full}</p>}
        <p className="mt-5 max-w-[40ch] text-[16px] leading-relaxed opacity-85">{texto}</p>
      </div>
      <div className="relative mt-auto p-7 pt-0 md:p-10 md:pt-0">
        <p className="tag opacity-55">O que faz por você</p>
        <ul className="mt-4 grid gap-2.5">{faz.map((t, j) => <motion.li key={t} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + j * 0.08 }} className="flex items-start gap-2.5 text-[15px]"><Check className="mt-0.5 size-4 shrink-0" style={{ color: 'var(--pc-acc)' }} /><span className="opacity-90">{t}</span></motion.li>)}</ul>
        <div className="mt-8 flex flex-wrap gap-2">
          {links.map(([t, h, ext], j) => (
            <a key={t} href={h} target={ext ? '_blank' : undefined} rel={ext ? 'noopener' : undefined} className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-medium transition hover:opacity-90 ${j === 0 ? '' : 'border border-[color:var(--pc-line)]'}`} style={j === 0 ? { background: 'var(--pc-btn)', color: 'var(--pc-btn-ink)' } : undefined}>{t}{ext ? <ArrowUpRight className="size-4" /> : <ArrowRight className="size-4" />}</a>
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
          texto="Você conta o que toma o seu tempo no escritório e ele transforma isso em ferramenta. Foi assim que nasceu o 7Box, para tirar prazos, processos e financeiro da planilha. Hoje ele monta Estagiários de IA com os seus modelos de peça e faz as automações e os sites do que só o seu escritório precisa."
          faz={['Criou o 7Box, o software de gestão jurídica da Seven', 'Monta o Estagiário de IA com as suas peças e o seu timbrado', 'Automações, aplicativos e sites sob medida, com preço fechado antes']}
          links={[['Contar o que toma o meu tempo', '#/contato'], ['Ver a tecnologia', '#/tecnologia']]} />
      </div>
    </Section>
  )
}

/* ───────── Quanto custa: os valores de partida aparecem já na início, para quem não abre o menu ───────── */
function ComoPaga() {
  const on = lancOn()
  const rows: { n: string; d: string; v: string; s: string; r: Route }[] = [
    { n: '7Box', d: 'Software de gestão, assinatura mensal sem fidelidade', v: 'R$ 397/mês', s: '15 dias grátis, sem cartão', r: '7box' },
    { n: 'Estagiário de IA', d: 'Implantação com uma área do direito, mais manutenção', v: brl(lp(IA.base)), s: `+ ${brl(IA.m)}/mês`, r: 'tecnologia' },
    { n: 'Perfil da Empresa no Google', d: 'Ficha criada ou otimizada, pronta para ser encontrada', v: brl(lp(PK.google.p)), s: 'pagamento único', r: 'presenca' },
    { n: 'Site profissional', d: 'Uma página para cada área de atuação', v: brl(lp(PK.site1.p)), s: `+ ${brl(PK.site1.m || 0)}/mês`, r: 'presenca' },
  ]
  return (
    <Section id="investimento" label="Quanto custa">
      <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
        <div>
          <SH className="md:grid-cols-1" k="Quanto custa" title={<>Você sabe o valor <span className="serif text-acc">antes de começar.</span></>} lead="Os valores de partida das frentes da Seven. Pix ou cartão, e sem “sob consulta”." />
          {on && <p className="mt-6 max-w-[40ch] text-[14.5px] leading-relaxed text-ink2">Até 28/02/2027, a implantação de Tecnologia e de Presença sai com {LANC.pct}% de desconto. Os valores ao lado já estão com o desconto.</p>}
          <p className="mt-4 max-w-[40ch] text-[14.5px] leading-relaxed text-mut">A Educação é da Ellen: turmas e valores ficam no site dela, ellenconrado.com.</p>
        </div>
        <div>
          <div className="border-t border-line">
            {rows.map((x, j) => (
              <motion.a key={x.n} href={href(x.r)} {...reveal(j * 0.05)} className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b border-line py-5">
                <span className="absolute inset-y-0 -left-4 -right-4 -z-10 origin-left scale-x-0 rounded-2xl bg-card transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                <span><span className="block text-[18.5px] font-medium tracking-[-0.01em] text-ink">{x.n}</span><span className="text-[14px] text-ink2">{x.d}</span></span>
                <span className="text-right"><span className="block text-[13px] text-mut">a partir de</span><span className="block text-[22px] font-medium tracking-[-0.03em] text-ink">{x.v}</span><span className="block text-[13px] text-ink2">{x.s}</span></span>
              </motion.a>
            ))}
          </div>
          <a href={href('precos')} className="btn-ink mt-6 inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium">Ver todos os preços<ArrowRight className="size-4" /></a>
        </div>
      </div>
    </Section>
  )
}

export function HomePage({ done, onRaioX, onReset, live = true }: { done: number[][] | null; onRaioX: () => void; onReset: () => void; live?: boolean }) {
  const rec = done ? recommend(done).door : null
  void FR_BY
  return (
    <>
      <Hero done={done} onRaioX={onRaioX} live={live} />
      <Solucoes rec={rec} />
      <Ecossistema />
      <Momentos onRaioX={onRaioX} />
      <RaioX done={done} onRaioX={onRaioX} onReset={onReset} />
      <QuemFaz />
      <Como />
      <ComoPaga />
      <Faq />
    </>
  )
}
