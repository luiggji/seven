import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Lock, MousePointerClick } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Beam, Words } from '@/components/ui/fx'
import { AnimatedBeam } from '@/components/ui/beams'
import { SevenStage } from '@/components/SevenStage'
import { Ecossistema } from '@/components/Ecossistema'
import { MenuIcon } from '@/components/MenuIcons'
import { FR_BY, FrontSelector } from '@/components/fronts'
import { Faq } from '@/components/Faq'
import { Como } from '@/components/Home3'
import { Result } from '@/components/Result'
import { AnimatedCircularProgressBar } from '@/components/ui/circular-progress'
import { FR, level, recommend, rx, type Door } from '@/data/quiz'
import { href, type Route } from '@/lib/router'

const WORDS = ['estratégico', 'organizado', 'encontrado', 'produtivo']
const go = (id: string) => { const el = document.getElementById(id); el?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

/* ───────── Hero da Seven: o 7 em vidro, montado lâmina por lâmina num set escuro ───────── */
const LAMINAS = ['Educação', '7Box', 'Tecnologia', 'Presença digital']
function Hero({ done, onRaioX, live }: { done: number[][] | null; onRaioX: () => void; live: boolean }) {
  const [w, setW] = useState(0)
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t = setInterval(() => setW(x => (x + 1) % WORDS.length), 2800); return () => clearInterval(t) }, [])
  const R = done ? rx(done) : null
  const [nonce, setNonce] = useState(0), [step, setStep] = useState(0)
  const sec = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sec, offset: ['start start', 'end start'] })
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]), lift = useTransform(scrollYProgress, [0, 1], [0, -90])
  const built = step > LAMINAS.length
  return (
    <section ref={sec} id="inicio" aria-labelledby="h-hero" data-mode="dark" className="relative isolate min-h-[100svh] overflow-hidden bg-[#07070D] text-ink">
      <SevenStage className="-z-10" live={live} nonce={nonce} onStep={setStep} onPick={() => setNonce(n => n + 1)} />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block" style={{ background: 'linear-gradient(90deg, rgba(7,7,13,.9) 0%, rgba(7,7,13,.55) 34%, rgba(7,7,13,0) 58%)' }} />
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40" style={{ background: 'linear-gradient(180deg, transparent, var(--bg))' }} />
      <motion.div style={{ opacity: fade, y: lift }} className="mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-12 pt-[48svh] md:px-10 lg:justify-center lg:pb-24 lg:pt-[96px]">
        <div className="max-w-[640px] lg:max-w-[48%]">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="eyebrow">Aceleradora de negócios jurídicos</motion.p>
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
      {/* a montagem: as quatro lâminas acendem conforme chegam; no fim, o convite para montar de novo */}
      <motion.div style={{ opacity: fade }} className="absolute inset-x-5 top-[38svh] flex justify-center md:inset-x-10 lg:inset-x-auto lg:bottom-[9%] lg:right-[7%] lg:top-auto lg:w-[40%]">
        <button type="button" onClick={() => setNonce(n => n + 1)} disabled={!built} className="group flex w-full max-w-[460px] flex-col items-center gap-3 text-center disabled:cursor-default">
          <span className="hidden w-full items-center gap-2 sm:flex" aria-hidden="true">
            {LAMINAS.map((n, j) => (
              <span key={n} className="flex flex-1 flex-col items-center gap-2">
                <span className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10"><motion.span className="absolute inset-0 origin-left rounded-full bg-[#C4B2FF]" initial={false} animate={{ scaleX: step > j ? 1 : 0 }} transition={{ duration: 0.5, ease: EASE }} /></span>
                <span className={`text-[12.5px] transition-colors duration-500 md:text-[13px] ${step > j ? 'text-white' : 'text-white/30'}`}>{n}</span>
              </span>
            ))}
          </span>
          <span className={`inline-flex items-center gap-2 text-[13.5px] transition-all duration-700 ${built ? 'translate-y-0 text-white/70 opacity-100 group-hover:text-white' : 'translate-y-1 opacity-0'}`}>
            <MousePointerClick className="size-4" />Clique no 7 para montar de novo
          </span>
          <span className="sr-only">{built ? 'A Seven está montada com as quatro frentes. Clique para ver a montagem de novo.' : 'Montando a Seven.'}</span>
        </button>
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
      <SH k="Por onde começar" title={<>O caminho certo depende <span className="serif text-acc">do seu momento.</span></>} lead="Escolha a frase que mais parece com o seu escritório hoje. A linha mostra a ordem que costuma funcionar, da primeira parada à última." />
      {/* os quatro momentos, lado a lado */}
      <div role="tablist" aria-label="Momento do escritório" className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {MOMENTOS.map((x, j) => (
          <button key={x.k} role="tab" aria-selected={i === j} type="button" onClick={() => setI(j)} className="group relative rounded-[20px] p-5 text-left">
            {i === j ? <motion.span layoutId="mom-hi" className="absolute inset-0 rounded-[20px] border border-acc/40 bg-card shadow-[var(--shadow)]" transition={{ type: 'spring', stiffness: 420, damping: 38 }} /> : <span className="absolute inset-0 rounded-[20px] border border-line transition-colors group-hover:border-line2" />}
            <span className="relative block">
              <span className={`block text-[17px] font-medium leading-snug tracking-[-0.015em] transition-colors ${i === j ? 'text-ink' : 'text-ink2'}`}>{x.t}</span>
              <span className="mt-1.5 block text-[14px] text-mut">{x.d}</span>
            </span>
          </button>
        ))}
      </div>
      {/* a linha: de onde você está até o escritório no ritmo, com três paradas */}
      <div data-mode="dark" className="relative mt-3 overflow-hidden rounded-[30px] bg-[#0B0A16] p-6 text-[#EDEBFA] md:p-10">
        <span aria-hidden="true" className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(rgba(185,163,255,.14) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent)' }} />
        <AnimatePresence mode="wait">
          <motion.div key={m.k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.15 } }} className="relative">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,.8fr)_minmax(0,2.2fr)] lg:items-center lg:gap-10">
              <div>
                <p className="tag text-white/45">Onde costuma travar</p>
                <p className="mt-3 max-w-[30ch] text-[clamp(20px,1.9vw,25px)] font-medium leading-snug tracking-[-0.02em]">{m.trava}</p>
              </div>
              <ol className="relative grid gap-4 lg:h-[350px] lg:grid-cols-3 lg:gap-5">
                {/* trilho */}
                <span aria-hidden="true" className="absolute left-[19px] top-4 bottom-4 w-px bg-white/10 lg:left-0 lg:right-0 lg:top-1/2 lg:bottom-auto lg:h-px lg:w-auto" />
                <motion.span aria-hidden="true" className="absolute left-[19px] top-4 bottom-4 w-px origin-top bg-gradient-to-b from-[#7C5CFF] to-[#E6DCFF] lg:hidden" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1, ease: EASE }} />
                <motion.span aria-hidden="true" className="absolute left-0 right-0 top-1/2 hidden h-px origin-left bg-gradient-to-r from-[#7C5CFF] via-[#B9A3FF] to-[#E6DCFF] lg:block" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, ease: EASE }} />
                {m.passos.map((p, j) => (
                  <motion.li key={p.n} initial={{ opacity: 0, y: j % 2 ? -14 : 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: EASE, delay: 0.25 + j * 0.22 }}
                    className={`relative pl-12 lg:flex lg:h-full lg:flex-col lg:pl-0 ${j % 2 ? 'lg:justify-end' : 'lg:justify-start'}`}>
                    {/* a parada no trilho */}
                    <motion.span aria-hidden="true" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 16, delay: 0.35 + j * 0.22 }} className="absolute left-[12px] top-5 grid size-[15px] place-items-center rounded-full border border-[#C4B2FF] bg-[#0B0A16] lg:left-6 lg:top-1/2 lg:-translate-y-1/2">
                      <span className="size-[5px] rounded-full bg-[#E6DCFF]" />
                    </motion.span>
                    <span aria-hidden="true" className={`absolute left-[31px] hidden h-[calc(50%-82px)] w-px bg-gradient-to-b from-white/20 to-transparent lg:block ${j % 2 ? 'top-1/2 rotate-180 origin-top' : 'bottom-1/2'}`} />
                    <a href={p.to} className="group relative block rounded-[18px] border border-white/[.08] bg-white/[.035] p-4 transition-colors hover:border-white/20 hover:bg-white/[.07] lg:min-h-[118px]">
                      <span className="flex items-start gap-3">
                        <MenuIcon id={p.f === 'bx' ? 'box7' : p.f} k={p.f} />
                        <span className="min-w-0 flex-1">
                          <span className="tag text-white/40">{['Primeira parada', 'Segunda parada', 'Terceira parada'][j]}</span>
                          <span className="mt-0.5 block text-[15.5px] font-medium leading-snug">{p.n}</span>
                        </span>
                        <ArrowUpRight className="size-4 shrink-0 text-white/35 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                      </span>
                      <span className="mt-2.5 block text-[13.5px] leading-snug text-white/60">{p.why}</span>
                    </a>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <button type="button" onClick={onRaioX} className="mt-6 inline-flex items-center gap-2 text-[14.5px] font-medium text-ink underline decoration-line2 underline-offset-[6px] transition hover:decoration-ink">Prefere um plano feito para o seu escritório? Faça o Raio-X<ArrowRight className="size-4" /></button>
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
          <motion.div style={{ y }} className="absolute inset-x-0 bottom-0 top-[6%] flex justify-center">
            {/* a foto inteira, sem zoom: um retrato com as laterais se misturando ao fundo do cartão */}
            <img src={img} alt={`${nome}, ${papel.toLowerCase()}`} loading="lazy" className="h-full w-auto max-w-none rounded-t-[28px] object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.03]" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent)' }} />
          </motion.div>
        ) : img ? (
          <motion.img style={{ y }} src={img} alt={`${nome}, ${papel.toLowerCase()}`} loading="lazy" className="absolute bottom-0 left-1/2 h-[104%] w-auto max-w-none -translate-x-1/2 origin-bottom object-contain transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.04]" />
        ) : (
          <motion.div style={{ y }} className="absolute bottom-0 left-1/2 grid h-[92%] w-[56%] -translate-x-1/2 place-items-center">
            <span className="absolute inset-0 rounded-t-[999px] border border-white/10 bg-gradient-to-b from-white/[.07] to-transparent" />
            <span className="relative text-[clamp(90px,12vw,170px)] font-medium leading-none tracking-[-0.06em] text-white/[.12]">LB</span>
            <span className="absolute bottom-6 rounded-full border border-white/15 px-3 py-1 tag text-white/40">foto em breve</span>
          </motion.div>
        )}
        <span className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: `linear-gradient(180deg, transparent, ${ed ? '#120B10' : '#0D0B1A'})` }} />
      </div>
      <div className="relative p-7 pb-6 md:p-10 md:pb-6">
        <p className="tag text-white/50">{papel}</p>
        <h3 className="mt-4 text-[clamp(40px,4.4vw,60px)] leading-[0.95]" style={ed ? { fontFamily: 'var(--font-ellen)', fontStyle: 'italic', fontWeight: 500 } : { fontWeight: 500, letterSpacing: '-0.045em' }}>{nome}</h3>
        {full && <p className="mt-2 text-[13.5px] text-white/45">{full}</p>}
        <p className="mt-5 max-w-[40ch] text-[16px] leading-relaxed text-white/80">{texto}</p>
      </div>
      <div className="relative mt-auto p-7 pt-0 md:p-10 md:pt-0">
        <p className="tag text-white/45">O que faz por você</p>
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
          texto="Você conta o que toma o seu tempo no escritório e ele transforma isso em ferramenta. Foi assim que nasceu o 7Box, para tirar prazos, processos e financeiro da planilha. Hoje ele monta Estagiários de IA com os seus modelos de peça e faz as automações e os sites do que só o seu escritório precisa."
          faz={['Criou o 7Box, o software de gestão jurídica da Seven', 'Monta o Estagiário de IA com as suas peças e o seu timbrado', 'Automações, aplicativos e sites sob medida, com preço fechado antes']}
          links={[['Contar o que toma o meu tempo', '#/contato'], ['Ver a tecnologia', '#/tecnologia']]} />
      </div>
    </Section>
  )
}

/* ───────── Como você paga: sem tabela na início, só o formato de cada frente ───────── */
function ComoPaga() {
  const rows: [string, string, string, Route][] = [
    ['Educação', 'Turma, comunidade e cursos rápidos', 'Valores no site da Ellen', 'educacao'],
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
