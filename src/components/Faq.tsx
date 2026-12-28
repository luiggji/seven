import { useState } from 'react'
import { motion } from 'motion/react'
import { Minus, Plus } from 'lucide-react'
import { EASE, reveal } from '@/components/ui/kit'
import { FAQS, FAQ_TABS, type FaqGroup } from '@/data/faq'

// Perguntas: com abas por frente na início; numa página de frente, só o grupo dela
export function Faq({ group, k = 'Perguntas', title }: { group?: FaqGroup; k?: string; title?: React.ReactNode }) {
  const [tab, setTab] = useState<FaqGroup>(group || 'geral')
  const [open, setOpen] = useState(0)
  const list = FAQS[tab]
  return (
    <section id="perguntas" aria-label="Perguntas frequentes" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.p {...reveal()} className="eyebrow">{k}</motion.p>
          <motion.h2 {...reveal(0.05)} className="mt-4 max-w-[12ch] text-[clamp(34px,4.4vw,60px)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">{title || <>O que perguntam <span className="serif text-acc">antes de contratar.</span></>}</motion.h2>
        </div>
        <div>
          {!group && (
            <div role="tablist" aria-label="Assunto" className="mb-6 flex flex-wrap gap-1.5">
              {FAQ_TABS.map(t => (
                <button key={t.k} role="tab" aria-selected={tab === t.k} onClick={() => { setTab(t.k); setOpen(0) }} className="relative h-9 rounded-full px-4 text-[13.5px] font-medium">
                  {tab === t.k && <motion.span layoutId="faq-pill" className="btn-ink absolute inset-0 rounded-full" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                  <span className={`relative ${tab === t.k ? 'text-[var(--btn-ink)]' : 'text-ink2 hover:text-ink'}`}>{t.t}</span>
                </button>
              ))}
            </div>
          )}
          <div className="border-t border-line" role="tabpanel">
            {list.map(([q, a], j) => {
              const on = open === j
              return (
                <div key={tab + q} className="border-b border-line">
                  <h3><button type="button" onClick={() => setOpen(on ? -1 : j)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 py-5 text-left text-[18px] font-medium tracking-[-0.01em] text-ink md:text-[20px]">
                    {q}<span className={`grid size-9 shrink-0 place-items-center rounded-full border transition-colors ${on ? 'btn-ink border-transparent' : 'border-line2'}`}>{on ? <Minus className="size-4" /> : <Plus className="size-4" />}</span>
                  </button></h3>
                  <motion.div initial={false} animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.45, ease: EASE }} className="overflow-hidden">
                    <p className="max-w-[62ch] pb-6 text-[16px] leading-relaxed text-ink2">{a}</p>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
