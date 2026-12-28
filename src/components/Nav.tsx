import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, MapPin, Moon, ShoppingBag, Sparkles, Sun, Tag, X } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { Dock, DockIcon } from '@/components/ui/dock'
import { EASE } from '@/components/ui/kit'
import { FrontArt } from '@/components/fronts'
import type { Door } from '@/data/quiz'
import { useCart } from '@/data/cart'
import { cart } from '@/data/cart'

type R = { total: number; low: { n: string } } | null

const LINKS: { n: string; t: string; href: string; art?: Door; note: string }[] = [
  { n: '01', t: 'Educação', href: '#/educacao', art: 'ed', note: 'Mentoria, Caixa Forte e cursos com Ellen Conrado' },
  { n: '02', t: '7Box', href: '#/7box', art: 'bx', note: 'O software jurídico que mostra onde o escritório ganha e perde dinheiro' },
  { n: '03', t: 'Tecnologia', href: '#/tecnologia', art: 'tc', note: 'Estagiários de IA, agenda, automações e aplicativos' },
  { n: '04', t: 'Presença digital', href: '#/presenca', art: 'pr', note: 'Google, sites, identidade visual e campanhas' },
  { n: '05', t: 'Preços', href: '#/precos', note: 'A tabela completa, com o lançamento de 40%' },
  { n: '06', t: 'Contato', href: '#/contato', note: 'Conte o momento do seu escritório' },
]

export function Header({ R, mode, onToggle, onRaioX, onMenu, menuOpen, onDark, darkTop }: { R: R; mode: 'light' | 'dark'; onToggle: (e: React.MouseEvent) => void; onRaioX: () => void; onMenu: () => void; menuOpen: boolean; route?: string; onDark?: boolean; darkTop?: boolean }) {
  const [solid, setSolid] = useState(false)
  const { items } = useCart()
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return (
    <header data-mode={onDark || (darkTop && !solid) ? 'dark' : undefined} className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${solid ? 'border-b border-line backdrop-blur-xl' : 'border-b border-transparent'}`}
      style={{ background: solid ? 'color-mix(in srgb, var(--bg) 82%, transparent)' : 'transparent' }}>
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-5 md:px-10">
        <a href="#/" aria-label="Seven, início" className="text-ink"><Logo h={28} /></a>
        <div className="flex items-center gap-1.5 md:gap-2">
          {R ? (
            <motion.button layoutId="raiox" type="button" onClick={onRaioX} transition={{ duration: 0.8, ease: EASE }}
              className="hidden h-10 items-center gap-2.5 rounded-full border border-line2 bg-card py-1 pl-1 pr-3.5 text-left md:flex" aria-label={`Seu Raio-X: ${R.total} de 100. Abrir resultado`}>
              <span className="btn-ink grid size-8 place-items-center rounded-full font-mono text-[12.5px] font-medium">{R.total}</span>
              <span className="text-[13px] font-medium leading-tight text-ink">Seu Raio-X</span>
            </motion.button>
          ) : (
            <button type="button" onClick={onRaioX} className="hidden h-10 items-center rounded-full border border-line2 px-4 text-[14px] font-medium text-ink transition hover:bg-card md:inline-flex">Fazer o Raio-X</button>
          )}
          <button type="button" onClick={() => cart.open(true)} aria-label={`Pedido, ${items.length} ${items.length === 1 ? 'item' : 'itens'}`}
            className="relative grid size-10 place-items-center rounded-full text-ink transition hover:bg-card">
            <ShoppingBag className="size-[18px]" />
            {items.length > 0 && <span className="absolute right-0.5 top-0.5 grid size-[17px] place-items-center rounded-full bg-acc font-mono text-[10px] text-onacc">{items.length}</span>}
          </button>
          <button type="button" onClick={onToggle} aria-label={mode === 'dark' ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'} className="grid size-10 place-items-center rounded-full text-ink transition hover:bg-card">
            {mode === 'dark' ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
          </button>
          <a href="#/contato" className="btn-ink hidden h-10 items-center rounded-full px-4 text-[14px] font-medium transition hover:opacity-90 lg:inline-flex">Falar com a Seven</a>
          <button type="button" onClick={onMenu} aria-expanded={menuOpen} aria-controls="menu" className="group inline-flex h-10 items-center gap-2.5 rounded-full px-3 text-[14px] font-medium text-ink transition hover:bg-card">
            <span className="relative block h-[10px] w-[18px]" aria-hidden="true">
              <span className="absolute left-0 top-0 h-[1.5px] w-full rounded bg-current transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5" />
              <span className="absolute bottom-0 left-0 h-[1.5px] w-2/3 rounded bg-current transition-[width] duration-500 ease-out-expo group-hover:w-full" />
            </span>Menu
          </button>
        </div>
      </div>
    </header>
  )
}

// Menu em tela cheia: lista grande à esquerda e a foto da frente à direita
export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [hi, setHi] = useState(0)
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); document.documentElement.classList.add('lock'); return () => { removeEventListener('keydown', k); document.documentElement.classList.remove('lock') } }, [open, onClose])
  const cur = LINKS[hi]
  return (
    <AnimatePresence>
      {open && (
        <motion.div id="menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[90] overflow-y-auto bg-bg"
          initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}>
          <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 md:px-10">
            <a href="#/" onClick={onClose} className="text-ink"><Logo h={28} /></a>
            <button type="button" onClick={onClose} className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-[14px] font-medium text-ink hover:bg-card"><X className="size-4" />Fechar</button>
          </div>
          <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-16 pt-6 md:grid-cols-[1.1fr_.9fr] md:px-10 md:pt-10">
            <nav aria-label="Principal" className="flex flex-col">
              {LINKS.map((l, j) => (
                <motion.a key={l.href} href={l.href} onClick={onClose} onMouseEnter={() => setHi(j)} onFocus={() => setHi(j)}
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 0.25 + j * 0.045 }}
                  className="group flex items-baseline gap-5 border-b border-line py-3 md:py-3.5">
                  <span className="w-8 font-mono text-[12px] text-mut">{l.n}</span>
                  <span className={`text-[clamp(30px,4.4vw,58px)] font-medium leading-none tracking-[-0.04em] transition-colors duration-300 ${hi === j ? 'text-ink' : 'text-ink/40'}`}>{l.t}</span>
                  <ArrowUpRight className={`ml-auto size-6 self-center text-ink transition-all duration-500 ease-out-expo ${hi === j ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`} />
                </motion.a>
              ))}
            </nav>
            <div className="relative hidden overflow-hidden rounded-[28px] border border-line bg-card md:block">
              <AnimatePresence mode="popLayout">
                <motion.div key={hi} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: EASE }} className="absolute inset-0">
                  {cur.art ? <FrontArt k={cur.art} /> : <div className="size-full" style={{ background: 'linear-gradient(160deg, var(--bg2), var(--card))' }} />}
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(10,10,14,.75) 100%)' }} />
                  <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                    <p className="font-mono text-[12px] uppercase tracking-[0.16em] opacity-70">{cur.n}</p>
                    <p className="mt-2 text-[28px] font-medium tracking-[-0.03em]">{cur.t}</p>
                    <p className="mt-1 text-[15px] opacity-80">{cur.note}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="mx-auto flex max-w-[1400px] flex-wrap gap-3 px-5 pb-10 md:px-10">
            <a href="https://www.7bx.com.br" target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-2 rounded-full border border-line2 px-4 text-[14px] font-medium text-ink hover:bg-card">7bx.com.br<ArrowUpRight className="size-4" /></a>
            <a href="https://ellenconrado.com" target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-2 rounded-full border border-line2 px-4 text-[14px] font-medium text-ink hover:bg-card">ellenconrado.com<ArrowUpRight className="size-4" /></a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Dock (Magic UI) com as quatro portas: aparece depois do hero e acompanha a página
export function SiteDock({ R, onRaioX }: { R: R; onRaioX: () => void }) {
  const [show, setShow] = useState(false)
  const { items } = useCart()
  useEffect(() => { let last = scrollY, acc = 0; const f = () => { const y = scrollY, d = y - last; last = y; acc = Math.sign(d) === Math.sign(acc) ? acc + d : d; const zone = y > innerHeight * 0.7 && y < document.documentElement.scrollHeight - innerHeight * 1.6; if (!zone) setShow(false); else if (acc < -40) setShow(true); else if (acc > 60) setShow(false) }; addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  const ring = 'bg-card border border-line hover:border-line2'
  return (
    <AnimatePresence>
      {show && (
        <motion.nav key="dock" aria-label="Atalhos" initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 90, opacity: 0 }} transition={{ duration: 0.6, ease: EASE }}
          className="fixed inset-x-0 bottom-4 z-40 hidden justify-center md:flex">
          <Dock iconMagnification={58} iconDistance={120} className="border-line" style={{ background: 'color-mix(in srgb, var(--card) 78%, transparent)' }}>
            <DockIcon label={R ? `Seu Raio-X: ${R.total}` : 'Fazer o Raio-X'} onClick={onRaioX} className="btn-ink">
              {R ? <span className="font-mono text-[13px] font-medium">{R.total}</span> : <img src="assets/seven-symbol.png" alt="" className="size-[60%] object-contain" />}
            </DockIcon>
            <span className="mx-1 h-8 w-px self-center bg-line" aria-hidden="true" />
            <DockIcon label="Educação · Ellen Conrado" href="#/educacao" className={ring}><img src="assets/ellen-founder.webp" alt="" className="size-full object-cover object-top" /></DockIcon>
            <DockIcon label="7Box" href="#/7box" className="bg-[#120B33]"><img src="assets/7box-icon.svg" alt="" className="size-[58%]" /></DockIcon>
            <DockIcon label="Tecnologia" href="#/tecnologia" className="bg-[#0E1838]"><Sparkles className="size-[44%] text-[#8FA6FF]" /></DockIcon>
            <DockIcon label="Presença digital" href="#/presenca" className={ring}><MapPin className="size-[46%] text-ink" /></DockIcon>
            <span className="mx-1 h-8 w-px self-center bg-line" aria-hidden="true" />
            <DockIcon label="Preços" href="#/precos" className={ring}><Tag className="size-[44%] text-ink" /></DockIcon>
            <DockIcon label="Seu pedido" onClick={() => cart.open(true)} badge={items.length} className={ring}><ShoppingBag className="size-[44%] text-ink" /></DockIcon>
          </Dock>
        </motion.nav>
      )}
      {show && (
        <motion.div key="mbar" initial={{ y: 90 }} animate={{ y: 0 }} exit={{ y: 90 }} transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-x-3 bottom-3 z-40 flex items-center gap-2 rounded-full border border-line p-1.5 backdrop-blur-xl md:hidden" style={{ background: 'color-mix(in srgb, var(--card) 86%, transparent)' }}>
          <button type="button" onClick={onRaioX} className="flex h-11 flex-1 items-center gap-2 rounded-full pl-1.5 pr-3 text-left text-[14px] font-medium text-ink">
            <span className="btn-ink grid size-8 place-items-center rounded-full font-mono text-[12px]">{R ? R.total : <img src="assets/seven-symbol.png" alt="" className="size-[60%] object-contain" />}</span>{R ? 'Seu Raio-X' : 'Fazer o Raio-X'}
          </button>
          <button type="button" onClick={() => cart.open(true)} aria-label={`Pedido, ${items.length} ${items.length === 1 ? 'item' : 'itens'}`} className="relative grid size-11 place-items-center rounded-full text-ink"><ShoppingBag className="size-[18px]" />{items.length > 0 && <span className="absolute right-1 top-1 grid size-[16px] place-items-center rounded-full bg-acc font-mono text-[10px] text-onacc">{items.length}</span>}</button>
          <a href="#/precos" className="btn-ink inline-flex h-11 items-center rounded-full px-5 text-[14px] font-medium">Ver preços</a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
