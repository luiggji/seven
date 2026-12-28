import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import Lenis from 'lenis'
import { ArrowRight, Moon, Sun } from 'lucide-react'
import { QuizCard } from '@/components/QuizCard'
import { Result } from '@/components/Result'
import { Site } from '@/components/Site'
import { References } from '@/components/References'
import { Wordmark } from '@/components/Wordmark'
import { QS, rx } from '@/data/quiz'

type Phase = 'quiz' | 'result' | 'site'
const EASE = [0.16, 1, 0.3, 1] as const
const KEY = 'seven-v3-raiox'

function useMode() {
  const [mode, setMode] = useState<'light' | 'dark'>(() => {
    try { const m = localStorage.getItem('seven-mode'); if (m === 'dark' || m === 'light') return m } catch { /* sem armazenamento */ }
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => { document.documentElement.dataset.mode = mode; try { localStorage.setItem('seven-mode', mode) } catch { /* sem armazenamento */ } }, [mode])
  // Magic UI · Theme Toggler: troca com revelação circular (View Transitions)
  const toggle = useCallback((e: React.MouseEvent) => {
    const next = mode === 'dark' ? 'light' : 'dark'
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { setMode(next); return }
    const x = e.clientX, y = e.clientY, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const vt = doc.startViewTransition(() => { document.documentElement.dataset.mode = next; setMode(next) })
    vt.ready.then(() => document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)', pseudoElement: '::view-transition-new(root)' }))
  }, [mode])
  return { mode, toggle }
}

export default function App() {
  const { mode, toggle } = useMode()
  const [route, setRoute] = useState(() => location.hash)
  const [answers, setAnswers] = useState<number[][]>([])
  const [phase, setPhase] = useState<Phase>('quiz')
  const done = answers.length === QS.length && answers.every(a => a && a.length)

  useEffect(() => { const f = () => setRoute(location.hash); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(answers)) } catch { /* sem armazenamento */ } }, [answers])
  useEffect(() => {
    if (phase !== 'site') return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    let raf = 0; const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop) }; raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy() }
  }, [phase])

  const refs = route === '#referencias'
  if (refs) return <References onBack={() => { history.pushState('', '', location.pathname); setRoute('') }} />

  const toSite = () => { scrollTo({ top: 0 }); setPhase('site') }
  const R = done ? rx(answers) : null

  return (
    <LayoutGroup>
      <button type="button" onClick={toggle} aria-label={mode === 'dark' ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'}
        className="fixed bottom-4 left-4 z-[60] grid size-11 place-items-center rounded-full border border-line bg-card text-ink transition hover:border-line2">
        {mode === 'dark' ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
      </button>

      <AnimatePresence mode="popLayout">
        {phase !== 'site' && (
          <motion.main key="test" exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="relative min-h-svh">
            <header className="mx-auto flex max-w-[1240px] items-center justify-between px-5 pt-6 md:px-10">
              <Wordmark className="h-[15px] w-auto text-ink" />
              <button type="button" onClick={toSite} className="group inline-flex h-10 items-center gap-2 text-[14px] font-medium text-ink2 hover:text-ink">
                Pular para o site<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </header>

            <div className={`mx-auto px-5 pb-20 pt-10 md:px-10 ${phase === 'quiz' ? 'max-w-[720px] md:pt-8' : 'max-w-[1120px] md:pt-10'}`}>
              <AnimatePresence mode="popLayout" initial={false}>
                {phase === 'quiz' && (
                  <motion.div key="intro" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.7, ease: EASE }} className="mb-7">
                    <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-mut">Raio-X do escritório · 7 perguntas · 1 minuto</p>
                    <h1 className="mt-3 text-[clamp(32px,4.2vw,50px)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">
                      Antes do site, <span className="serif text-acc">um olhar no seu escritório.</span>
                    </h1>
                  </motion.div>
                )}
              </AnimatePresence>
              {phase === 'quiz' && <QuizCard answers={answers} setAnswers={setAnswers} onDone={() => setPhase('result')} />}
              {phase === 'result' && done && <Result answers={answers} onContinue={toSite} onReset={() => { setAnswers([]); setPhase('quiz') }} />}
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {phase === 'site' && (
        <motion.div key="site" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
          <Site answers={done ? answers : null} mode={mode} />
        </motion.div>
      )}

      {phase === 'site' && R && (
        <motion.button layoutId="raiox" type="button" onClick={() => { scrollTo({ top: 0 }); setPhase('result') }}
          transition={{ duration: 0.8, ease: EASE }}
          className="fixed bottom-4 right-4 z-[60] flex items-center gap-3 overflow-hidden rounded-full border border-line bg-card py-2 pl-2 pr-4 text-left"
          style={{ boxShadow: '0 1px 2px rgba(21,18,43,.05), 0 10px 30px -18px rgba(21,18,43,.35)' }}>
          <span className="grid size-9 place-items-center rounded-full font-mono text-[13px] font-medium text-bg" style={{ background: 'var(--ink)' }}>{R.total}</span>
          <span className="leading-tight"><span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-mut">Seu Raio-X</span><span className="block text-[13.5px] font-medium text-ink">Trava em {R.low.n.toLowerCase()}</span></span>
        </motion.button>
      )}
    </LayoutGroup>
  )
}
