import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, CornerDownLeft } from 'lucide-react'
import { QS } from '@/data/quiz'
import { SlidingNumber } from '@/components/ui/sliding-number'
import { EASE } from '@/components/ui/kit'

function Check({ on }: { on: boolean }) {
  return (
    <span className="relative grid size-[22px] shrink-0 place-items-center rounded-full border transition-colors duration-300"
      style={{ borderColor: on ? 'var(--acc)' : 'var(--line2)', background: on ? 'var(--acc)' : 'transparent' }} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="var(--on-acc)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <motion.path d="M5 12.5l4.2 4.2L19 7" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.3, ease: EASE }} />
      </svg>
    </span>
  )
}

// O teste: um componente só, limpo, com teclado, barra de etapas e troca de pergunta com direção
export function QuizCard({ answers, setAnswers, onDone, onStep }: { answers: number[][]; setAnswers: (a: number[][]) => void; onDone: (a: number[][]) => void; onStep?: (i: number) => void }) {
  const [i, setI] = useState(() => Math.min(answers.length, QS.length - 1))
  useEffect(() => { onStep?.(i) }, [i, onStep])
  const [dir, setDir] = useState(1)
  const [busy, setBusy] = useState(false)
  const q = QS[i], sel = answers[i] || [], n = QS.length

  const go = useCallback((next: number, a: number[][]) => {
    if (next < 0) return
    if (next >= n) { onDone(a); return }
    setDir(next > i ? 1 : -1); setI(next)
  }, [i, n, onDone])

  const pick = useCallback((j: number) => {
    if (busy || !q.o[j]) return
    const a = answers.slice()
    if (q.m) { const cur = a[i] || []; a[i] = cur.includes(j) ? cur.filter(x => x !== j) : cur.length >= q.m ? cur : [...cur, j]; setAnswers(a); return }
    a[i] = [j]; setAnswers(a); setBusy(true)
    setTimeout(() => { setBusy(false); go(i + 1, a) }, 360)
  }, [answers, busy, go, i, q, setAnswers])

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target instanceof HTMLInputElement) return
      const d = parseInt(e.key, 10)
      if (d >= 1 && d <= q.o.length) { e.preventDefault(); pick(d - 1) }
      else if (e.key === 'Enter' && q.m && sel.length) { e.preventDefault(); go(i + 1, answers) }
      else if ((e.key === 'Backspace' || e.key === 'ArrowLeft') && i > 0) { e.preventDefault(); go(i - 1, answers) }
    }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [answers, go, i, pick, q, sel.length])

  return (
    <motion.div layoutId="raiox" className="relative w-full overflow-hidden rounded-[28px] border border-line bg-card" style={{ boxShadow: 'var(--shadow)' }} transition={{ duration: 0.7, ease: EASE }}>
      <div className="px-6 pt-6 md:px-9 md:pt-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[15px] font-medium tracking-[-0.01em] text-ink">Raio-X do escritório</p>
            <p className="mt-0.5 text-[13px] text-mut">7 perguntas · cerca de 1 minuto · gratuito</p>
          </div>
          <span className="flex items-center font-mono text-[13px] text-ink2 tnum" aria-label={`Pergunta ${i + 1} de ${n}`}>
            <span className="inline-flex w-[2ch] justify-end"><SlidingNumber value={i + 1} padStart /></span><span className="mx-1 text-mut">/</span>0{n}
          </span>
        </div>
        <div className="mt-5 grid grid-cols-7 gap-1.5" aria-hidden="true">
          {QS.map((_, j) => (
            <span key={j} className="relative h-[3px] overflow-hidden rounded-full bg-line">
              <motion.span className="absolute inset-y-0 left-0 rounded-full bg-ink" initial={false}
                animate={{ width: j < i ? '100%' : j === i ? (sel.length ? '100%' : '34%') : '0%' }} transition={{ duration: 0.6, ease: EASE }} />
            </span>
          ))}
        </div>
      </div>

      <div className="relative px-6 pb-6 pt-8 md:px-9 md:pb-8">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div key={i} custom={dir}
            variants={{ enter: (d: number) => ({ opacity: 0, x: d * 32, filter: 'blur(6px)' }), center: { opacity: 1, x: 0, filter: 'blur(0px)' }, exit: (d: number) => ({ opacity: 0, x: d * -20, filter: 'blur(4px)' }) }}
            initial="enter" animate="center" exit="exit" transition={{ duration: 0.4, ease: EASE }}>
            <p className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-mut">{q.k}</p>
            <h2 className="mt-2 text-[25px] font-medium leading-[1.14] tracking-[-0.03em] text-ink md:text-[30px]">{q.q}</h2>
            {q.h && <p className="mt-2 text-[14.5px] text-ink2">{q.h}</p>}
            <div className="mt-6 grid gap-2" role={q.m ? 'group' : 'radiogroup'} aria-label={q.q}>
              {q.o.map((o, j) => {
                const on = sel.includes(j)
                return (
                  <motion.button key={j} type="button" onClick={() => pick(j)} data-on={on} role={q.m ? 'checkbox' : 'radio'} aria-checked={on}
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE, delay: 0.05 + j * 0.03 }} whileTap={{ scale: 0.985 }}
                    className="group flex w-full items-center gap-4 rounded-2xl border px-4 py-3 text-left transition-[border-color,background-color] duration-200 hover:border-line2 md:px-5 md:py-3.5"
                    style={{ borderColor: on ? 'var(--acc)' : undefined, background: on ? 'var(--accs)' : undefined }}>
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-bg font-mono text-[12px] text-ink2 transition-colors duration-200 group-hover:text-ink">{j + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15.5px] font-medium leading-snug text-ink">{o.t}</span>
                      {o.s && <span className="mt-0.5 block text-[13.5px] leading-snug text-ink2">{o.s}</span>}
                    </span>
                    <Check on={on} />
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 flex items-center justify-between gap-4">
          <button type="button" onClick={() => go(i - 1, answers)} disabled={i === 0}
            className="inline-flex h-10 items-center gap-2 rounded-full px-2 text-[14px] font-medium text-ink2 transition hover:text-ink disabled:pointer-events-none disabled:opacity-0">
            <ArrowLeft className="size-4" />Voltar
          </button>
          {q.m ? (
            <button type="button" onClick={() => go(i + 1, answers)} disabled={!sel.length}
              className="btn-ink inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-medium transition active:scale-[.97] disabled:opacity-30">
              Continuar <CornerDownLeft className="size-4 opacity-60" />
            </button>
          ) : <span className="hidden font-mono text-[11.5px] text-mut md:inline">Responda com as teclas 1 a {q.o.length}</span>}
        </div>
      </div>
    </motion.div>
  )
}
