import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, CornerDownLeft } from 'lucide-react'
import { QS } from '@/data/quiz'
import { SlidingNumber } from '@/components/ui/sliding-number'

const EASE = [0.16, 1, 0.3, 1] as const

function Check({ on }: { on: boolean }) {
  return (
    <span className="relative grid size-6 shrink-0 place-items-center rounded-full border transition-colors duration-300"
      style={{ borderColor: on ? 'var(--acc)' : 'var(--line2)', background: on ? 'var(--acc)' : 'transparent' }} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="var(--on-acc)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <motion.path d="M5 12.5l4.2 4.2L19 7" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.35, ease: EASE }} />
      </svg>
    </span>
  )
}

export function QuizCard({ answers, setAnswers, onDone }: { answers: number[][]; setAnswers: (a: number[][]) => void; onDone: (a: number[][]) => void }) {
  const [i, setI] = useState(() => Math.min(answers.length, QS.length - 1))
  const [dir, setDir] = useState(1)
  const [busy, setBusy] = useState(false)
  const q = QS[i]
  const sel = answers[i] || []
  const n = QS.length

  const go = useCallback((next: number, a: number[][]) => {
    if (next >= n) { onDone(a); return }
    setDir(next > i ? 1 : -1); setI(next)
  }, [i, n, onDone])

  const pick = useCallback((j: number) => {
    if (busy || !q.o[j]) return
    const a = answers.slice()
    if (q.m) {
      const cur = a[i] || []
      a[i] = cur.includes(j) ? cur.filter(x => x !== j) : cur.length >= q.m ? cur : [...cur, j]
      setAnswers(a); return
    }
    a[i] = [j]; setAnswers(a); setBusy(true)
    setTimeout(() => { setBusy(false); go(i + 1, a) }, 380)
  }, [answers, busy, go, i, q, setAnswers])

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const d = parseInt(e.key, 10)
      if (d >= 1 && d <= q.o.length) { e.preventDefault(); pick(d - 1) }
      else if (e.key === 'Enter' && q.m && sel.length) { e.preventDefault(); go(i + 1, answers) }
      else if ((e.key === 'Backspace' || e.key === 'ArrowLeft') && i > 0 && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); go(i - 1, answers) }
    }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [answers, go, i, pick, q, sel.length])

  return (
    <motion.div layoutId="raiox" className="relative w-full overflow-hidden rounded-[28px] border border-line bg-card"
      style={{ boxShadow: '0 1px 2px rgba(21,18,43,.04), 0 12px 32px -20px rgba(21,18,43,.18)' }} transition={{ duration: 0.7, ease: EASE }}>
      <motion.div layout="position" className="flex items-center justify-between gap-4 px-6 pt-6 md:px-8 md:pt-7">
        <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-mut">{q.k}</span>
        <span className="flex items-center font-mono text-[13px] text-ink2 tnum" aria-label={`Pergunta ${i + 1} de ${n}`}>
          <span className="inline-flex w-[2ch] justify-end"><SlidingNumber value={i + 1} padStart /></span>
          <span className="mx-1 text-mut">/</span>0{n}
        </span>
      </motion.div>
      <div className="mt-4 grid grid-cols-7 gap-1.5 px-6 md:px-8" aria-hidden="true">
        {QS.map((_, j) => (
          <span key={j} className="relative h-[3px] overflow-hidden rounded-full bg-line">
            <motion.span className="absolute inset-y-0 left-0 rounded-full bg-acc" initial={false}
              animate={{ width: j < i ? '100%' : j === i ? (sel.length ? '100%' : '38%') : '0%' }} transition={{ duration: 0.6, ease: EASE }} />
          </span>
        ))}
      </div>

      <div className="relative px-6 pb-5 pt-6 md:px-8 md:pb-6">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div key={i} custom={dir}
            variants={{ enter: (d: number) => ({ opacity: 0, x: d * 36, filter: 'blur(6px)' }), center: { opacity: 1, x: 0, filter: 'blur(0px)' }, exit: (d: number) => ({ opacity: 0, x: d * -24, filter: 'blur(4px)' }) }}
            initial="enter" animate="center" exit="exit" transition={{ duration: 0.42, ease: EASE }}>
            <h2 className="text-[24px] font-medium leading-[1.15] tracking-[-0.025em] text-ink md:text-[28px]">{q.q}</h2>
            {q.h && <p className="mt-2 text-[15px] text-ink2">{q.h}</p>}
            <div className="mt-5 grid gap-2" role={q.m ? 'group' : 'radiogroup'} aria-label={q.q}>
              {q.o.map((o, j) => {
                const on = sel.includes(j)
                return (
                  <motion.button key={j} type="button" onClick={() => pick(j)} data-on={on} role={q.m ? 'checkbox' : 'radio'} aria-checked={on}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE, delay: 0.06 + j * 0.035 }}
                    whileTap={{ scale: 0.985 }}
                    className="group flex w-full items-center gap-4 rounded-2xl border px-4 py-3 text-left transition-[border-color,background-color] duration-200 md:px-5 md:py-3.5"
                    style={{ borderColor: on ? 'var(--acc)' : 'var(--line)', background: on ? 'var(--accs)' : 'transparent' }}>
                    <kbd className="grid size-7 shrink-0 place-items-center rounded-md border border-line font-mono text-[12px] text-ink2 transition-colors duration-200 group-hover:border-[var(--acc)] group-hover:text-acc">{j + 1}</kbd>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15.5px] font-medium leading-snug text-ink md:text-[16px]">{o.t}</span>
                      {o.s && <span className="mt-0.5 block text-[13.5px] leading-snug text-ink2">{o.s}</span>}
                    </span>
                    <Check on={on} />
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex items-center justify-between gap-4">
          <button type="button" onClick={() => go(i - 1, answers)} disabled={i === 0}
            className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-[14px] font-medium text-ink2 transition hover:text-ink disabled:pointer-events-none disabled:opacity-30">
            <ArrowLeft className="size-4" />Voltar
          </button>
          {q.m ? (
            <button type="button" onClick={() => go(i + 1, answers)} disabled={!sel.length}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[14.5px] font-medium text-bg transition active:scale-[.97] disabled:opacity-30">
              Continuar <CornerDownLeft className="size-4 opacity-60" />
            </button>
          ) : (
            <span className="hidden font-mono text-[12px] text-mut md:inline">Teclas 1 a {q.o.length} para responder</span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
