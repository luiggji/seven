import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Cookie } from 'lucide-react'
import { EASE } from '@/components/ui/kit'

// Aviso de cookies: pequeno, no canto, com duas escolhas claras. A escolha fica guardada no navegador
// e vai para a camada de dados, para que qualquer medição só rode com permissão.
const KEY = 'seven-cookies'
export function CookieBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    let v: string | null = null
    try { v = localStorage.getItem(KEY) } catch { /* sem armazenamento */ }
    if (v) { push(v); return }
    const t = setTimeout(() => setShow(true), 1400)
    return () => clearTimeout(t)
  }, [])
  const push = (v: string) => { const w = window as unknown as { dataLayer?: unknown[] }; (w.dataLayer = w.dataLayer || []).push({ event: 'consent', analytics: v === 'all' ? 'granted' : 'denied' }) }
  const choose = (v: 'all' | 'essential') => { try { localStorage.setItem(KEY, v) } catch { /* sem armazenamento */ } push(v); setShow(false) }
  return (
    <AnimatePresence>
      {show && (
        <motion.div role="region" aria-label="Aviso de cookies" initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.55, ease: EASE }}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-[420px] rounded-[22px] border border-line2 bg-card/95 p-4 text-ink shadow-[0_24px_60px_-24px_rgba(10,6,30,.45)] backdrop-blur-xl md:inset-x-auto md:bottom-5 md:left-5 md:mx-0">
          <div className="flex gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accs text-acc"><Cookie className="size-[18px]" /></span>
            <p className="text-[13.5px] leading-snug text-ink2"><b className="font-medium text-ink">Cookies, só com a sua permissão.</b> Os essenciais fazem o site funcionar. Os de medição contam visitas de forma anônima, se você aceitar.</p>
          </div>
          <div className="mt-3.5 flex justify-end gap-2">
            <button type="button" onClick={() => choose('essential')} className="h-9 rounded-full border border-line2 px-4 text-[13.5px] font-medium text-ink transition hover:bg-bg">Só os essenciais</button>
            <button type="button" onClick={() => choose('all')} className="btn-ink h-9 rounded-full px-4 text-[13.5px] font-medium transition active:scale-[.97]">Aceitar</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
