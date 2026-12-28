import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { QuizCard } from '@/components/QuizCard'
import { Result } from '@/components/Result'

export type Phase = 'quiz' | 'result' | 'site'
// Primeira tela: só o teste, por cima do site (o site já está no HTML para o Google e para as IAs)
export function QuizLayer({ phase, answers, setAnswers, onDone, onContinue, onReset, onGo }: {
  phase: Phase; answers: number[][]; setAnswers: (a: number[][]) => void; onDone: (a: number[][]) => void; onContinue: () => void; onReset: () => void; onGo: (h: string) => void
}) {
  return (
    <AnimatePresence initial={false}>
      {phase !== 'site' && (
        <motion.div key="layer" id="raiox-layer" role="dialog" aria-modal="true" aria-label="Raio-X do escritório" data-lenis-prevent
          className="fixed inset-0 z-[80] overflow-y-auto bg-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.55, delay: 0.1 } }} transition={{ duration: 0.4 }}>
          <div className="mx-auto flex min-h-full max-w-[1400px] flex-col px-5 md:px-10">
            <div className="flex h-[72px] shrink-0 items-center justify-between">
              <span className="text-ink"><Logo h={28} /></span>
              <button type="button" onClick={onContinue} className="group inline-flex h-10 items-center gap-2 rounded-full px-3 text-[14px] font-medium text-ink2 transition hover:text-ink">
                {phase === 'result' ? 'Ir para o site' : 'Pular para o site'}<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
            <div className="flex flex-1 items-center justify-center py-6 md:py-10">
              {phase === 'quiz'
                ? <div className="w-full max-w-[660px]"><QuizCard answers={answers} setAnswers={setAnswers} onDone={onDone} /></div>
                : <div className="w-full max-w-[1120px]"><Result answers={answers} onContinue={onContinue} onReset={onReset} onGo={onGo} /></div>}
            </div>
            <p className="shrink-0 pb-6 text-center text-[12.5px] text-mut">As respostas ficam só no seu navegador. O site completo está logo atrás.</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
