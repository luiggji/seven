import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import { AnimatedCircularProgressBar } from '@/components/ui/circular-progress'
import { Logo } from '@/components/Logo'
import { QuizCard } from '@/components/QuizCard'
import { Result } from '@/components/Result'
import { FR, QS, level, rx } from '@/data/quiz'
import { EASE } from '@/components/ui/kit'

export type Phase = 'quiz' | 'result' | 'site'

// Ajusta o conteúdo à altura da tela no desktop: nada de rolagem no Raio-X
function Fit({ children, pad = 0 }: { children: ReactNode; pad?: number }) {
  const box = useRef<HTMLDivElement>(null), inner = useRef<HTMLDivElement>(null)
  const [s, setS] = useState(1), [h, setH] = useState<number | undefined>()
  useLayoutEffect(() => {
    const calc = () => {
      const b = box.current, el = inner.current; if (!b || !el) return
      if (innerWidth < 1024) { setS(1); setH(undefined); return }
      const avail = b.clientHeight - pad, nat = el.scrollHeight
      const k = Math.min(1, avail / nat); setS(k); setH(nat * k)
    }
    calc()
    const ro = new ResizeObserver(calc); if (inner.current) ro.observe(inner.current); if (box.current) ro.observe(box.current)
    addEventListener('resize', calc); return () => { ro.disconnect(); removeEventListener('resize', calc) }
  }, [pad])
  return (
    <div ref={box} className="flex w-full flex-1 items-start justify-center lg:min-h-0 lg:items-center">
      <div style={{ height: h, width: '100%' }} className="flex items-start justify-center">
        <div ref={inner} style={{ transform: s < 1 ? `scale(${s})` : undefined, transformOrigin: 'top center' }} className="w-full shrink-0">{children}</div>
      </div>
    </div>
  )
}

// Painel escuro do Raio-X: as 7 etapas e a leitura parcial, que muda a cada resposta
function Aside({ step, answers, onEnter }: { step: number; answers: number[][]; onEnter: () => void }) {
  const answered = answers.filter(a => a && a.length).length
  const R = answered ? rx(answers) : null
  return (
    <aside className="relative hidden w-[40%] max-w-[580px] shrink-0 flex-col overflow-hidden bg-[#15122B] px-10 pb-14 pt-10 text-[#EDEBFA] lg:flex xl:px-12 xl:pb-16 xl:pt-12 [@media(max-height:800px)]:[&_.rx-lead]:hidden [@media(max-height:790px)]:[&_.rx-who]:hidden [@media(max-height:720px)]:[&_.rx-part]:hidden" data-mode="dark">
      <img src="assets/seven-symbol.webp" alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 w-[420px] rotate-[-8deg] opacity-[.07]" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.35]" style={{ backgroundImage: 'radial-gradient(rgba(180,167,255,.25) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(180deg, #000, transparent 70%)' }} />
      <motion.span aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 size-[520px] rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(124,93,255,.45), transparent 65%)' }} animate={{ x: [0, 40, 0], y: [0, 30, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} />
      <button type="button" onClick={onEnter} className="relative w-fit shrink-0 text-white transition-opacity hover:opacity-80" aria-label="Ir para o site da Seven"><Logo h={30} /></button>
      <div className="relative mt-[clamp(16px,3vh,48px)]">
        <p className="tag text-[#EDEBFA]/55">Raio-X do escritório</p>
        <h1 className="mt-3 text-[clamp(30px,2.6vw,42px)] font-medium leading-[1.05] tracking-[-0.035em]">Descubra onde o seu escritório <span className="serif text-[#B4A7FF]">trava.</span></h1>
        <p className="rx-lead mt-3 max-w-[40ch] text-[15px] leading-relaxed text-white/60">Sete perguntas sobre o seu dia a dia. No final você recebe a nota de cada frente, o ponto que mais trava e o plano para começar.</p>
      </div>
      {/* as etapas de um lado, a nota do escritório do outro */}
      <div className="relative mt-[clamp(16px,3.4vh,40px)] grid grid-cols-[1fr_auto] items-start gap-6">
        <ol className="grid gap-0.5">
          {QS.map((q, j) => {
            const done = !!(answers[j] && answers[j].length) && j !== step, cur = j === step
            return (
              <li key={q.k} className="relative flex items-center gap-3 py-1.5 [@media(max-height:820px)]:py-[3px]">
                <span className={`grid size-6 shrink-0 place-items-center rounded-full border text-[11px] transition-all duration-500 ${cur ? 'border-[#B4A7FF] bg-[#B4A7FF] text-[#15122B]' : done ? 'border-[#B4A7FF]/60 text-[#B4A7FF]' : 'border-white/15 text-white/40'}`}>{done ? <Check className="size-3" /> : j + 1}</span>
                <span className={`text-[14.5px] transition-colors duration-500 ${cur ? 'font-medium text-white' : done ? 'text-white/70' : 'text-white/40'}`}>{q.k}</span>
                {cur && <motion.span layoutId="aside-cur" className="ml-auto h-px w-8 bg-[#B4A7FF]" />}
              </li>
            )
          })}
        </ol>
        <div className="grid justify-items-center gap-2 text-center">
          <AnimatedCircularProgressBar value={R ? R.total : 0} className="size-[112px]" gaugePrimaryColor={R ? level(R.total).c : 'rgba(255,255,255,.2)'} gaugeSecondaryColor="rgba(255,255,255,.08)">
            <span className="text-[30px] font-medium tracking-[-0.04em] text-white">{R ? R.total : '?'}</span>
          </AnimatedCircularProgressBar>
          <span className="max-w-[12ch] text-[12.5px] leading-snug text-white/50">{R ? 'nota parcial do escritório' : 'a sua nota aparece aqui'}</span>
        </div>
      </div>
      <div className="rx-part relative mb-6 mt-[clamp(12px,2.4vh,32px)] rounded-2xl border border-white/10 bg-white/[.04] p-5">
        <div className="flex items-center justify-between"><p className="tag text-[#EDEBFA]/55">Leitura parcial</p><p className="text-[12px] text-[#EDEBFA]/40">{R ? 'muda a cada resposta' : 'começa na primeira resposta'}</p></div>
        <div className="mt-4 grid gap-3">
          {FR.map(f => {
            const v = R ? R.s[f.k] : 0, c = R ? level(v).c : 'rgba(255,255,255,.2)'
            return (
              <div key={f.k} className="grid grid-cols-[110px_1fr_28px] items-center gap-3 text-[13px]">
                <span className={R ? 'text-white/75' : 'text-white/45'}>{f.n}</span>
                <span className="relative h-1.5 overflow-hidden rounded-full bg-white/10">
                  {R ? <motion.span className="block h-full rounded-full" style={{ background: c }} initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 0.9, ease: EASE }} />
                    : <span className="absolute inset-y-0 -left-1/3 w-1/3 rounded-full bg-white/15" style={{ animation: 'rxshim 2.4s ease-in-out infinite' }} />}
                </span>
                <motion.span key={v} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-right text-white/80">{R ? v : '–'}</motion.span>
              </div>
            )
          })}
        </div>
      </div>
      {/* quem está por trás e o cuidado com as respostas */}
      <div className="rx-who relative mt-auto flex items-center gap-3 border-t border-white/10 pt-5">
        <span className="flex -space-x-2.5">
          <img src="assets/ellen-founder.webp" alt="" className="size-9 rounded-full border-2 border-[#15122B] bg-[#3A1E2A] object-cover object-top" />
          <img src="assets/luiggi.webp" alt="" className="size-9 rounded-full border-2 border-[#15122B] object-cover" />
        </span>
        <p className="text-[13px] leading-snug text-white/55">Feito pela Ellen Conrado e pelo Luiggi. As respostas ficam só no seu navegador.</p>
      </div>
    </aside>
  )
}

// Primeira tela: só o teste, por cima do site (o site já está no HTML para o Google e para as IAs)
export function QuizLayer({ phase, answers, setAnswers, onDone, onContinue, onReset, onGo }: {
  phase: Phase; answers: number[][]; setAnswers: (a: number[][]) => void; onDone: (a: number[][]) => void; onContinue: () => void; onReset: () => void; onGo: (h: string) => void
}) {
  const [step, setStep] = useState(0)
  // a camada sobe como uma cortina e revela o site que já estava atrás dela
  const leaving = phase === 'site'
  const [gone, setGone] = useState(leaving)
  const [shown, setShown] = useState<Phase>(leaving ? 'quiz' : phase)
  if (!leaving && (gone || shown !== phase)) { setGone(false); setShown(phase) }
  const view = leaving ? shown : phase
  return (
    <>
      {!gone && (
        <motion.div key="layer" id="raiox-layer" data-mode="light" role="dialog" aria-modal="true" aria-label="Raio-X do escritório" aria-hidden={leaving || undefined} data-lenis-prevent
          className={`fixed inset-0 z-[80] flex overflow-y-auto bg-bg shadow-[0_40px_80px_-20px_rgba(7,7,13,.45)] lg:overflow-hidden ${leaving ? 'pointer-events-none' : ''}`}
          initial={{ opacity: 0 }}
          animate={leaving ? { y: '-100%', borderBottomLeftRadius: 56, borderBottomRightRadius: 56 } : { opacity: 1, y: '0%', borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}
          transition={leaving ? { duration: 0.95, ease: [0.76, 0, 0.24, 1] } : { duration: 0.4 }}
          onAnimationComplete={() => { if (leaving) setGone(true) }}>
          {view === 'quiz' && <Aside step={step} answers={answers} onEnter={onContinue} />}
          <div className="relative flex min-h-full min-w-0 flex-1 flex-col px-5 md:px-10 lg:h-full">
            {/* número grande da pergunta, ao fundo */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden opacity-70 lg:block" style={{ backgroundImage: 'radial-gradient(color-mix(in srgb, var(--ink) 14%, transparent) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'radial-gradient(ellipse 60% 55% at 50% 45%, transparent 40%, #000 75%, transparent 100%)' }} />
            {view === 'quiz' && (
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden"><AnimatePresence mode="popLayout">
                <motion.span key={step} aria-hidden="true" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.6, ease: EASE }}
                  className="pointer-events-none absolute -right-4 bottom-[-6vh] hidden select-none font-medium leading-none tracking-[-0.08em] lg:block" style={{ fontSize: '42vh', color: 'transparent', WebkitTextStroke: '1.5px color-mix(in srgb, var(--ink) 10%, transparent)' }}>0{step + 1}</motion.span>
              </AnimatePresence></span>
            )}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" style={{ background: 'radial-gradient(60% 50% at 50% 40%, color-mix(in srgb, var(--acc) 10%, transparent), transparent 70%)' }} />
            <div className="relative flex h-[72px] shrink-0 items-center justify-between">
              <button type="button" onClick={onContinue} className={`text-ink transition-opacity hover:opacity-70 ${view === 'quiz' ? 'lg:invisible' : ''}`} aria-label="Ir para o site da Seven"><Logo h={28} /></button>
              <button type="button" onClick={onContinue} className="group inline-flex h-10 items-center gap-2 rounded-full border border-line2 bg-card/60 px-4 text-[14px] font-medium text-ink2 backdrop-blur transition hover:text-ink">
                {view === 'result' ? 'Ir para o site' : 'Pular para o site'}<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
            <div className="relative flex flex-1 flex-col py-4 lg:min-h-0 lg:py-6">
              {view === 'quiz'
                ? <Fit pad={8}><div className="mx-auto w-full max-w-[640px]"><QuizCard answers={answers} setAnswers={setAnswers} onDone={onDone} onStep={setStep} /></div></Fit>
                : <Fit pad={8}><div className="mx-auto w-full max-w-[1120px]"><Result answers={answers} onContinue={onContinue} onReset={onReset} onGo={onGo} /></div></Fit>}
            </div>
            <p className="relative shrink-0 pb-5 text-center text-[12.5px] text-mut">As respostas ficam só no seu navegador. O site completo está logo atrás.</p>
          </div>
        </motion.div>
      )}
    </>
  )
}
