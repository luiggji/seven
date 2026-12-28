import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Moon, ShoppingBag, Sun, X } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { EASE } from '@/components/ui/kit'
import { FRONTS, FrontArt } from '@/components/fronts'
import { cart, useCart } from '@/data/cart'
import { PK } from '@/data/catalog'
import { nm } from '@/data/catalog'
import { href, type Route } from '@/lib/router'

type R = { total: number; low: { n: string } } | null
const FRONT_ROUTES: Route[] = ['educacao', '7box', 'tecnologia', 'presenca']

// Cabeçalho no estilo de um site de produto: Soluções abre um painel com as quatro frentes
export function Header({ R, mode, onToggle, onRaioX, route, tone }: { R: R; mode: 'light' | 'dark'; onToggle: (e: React.MouseEvent) => void; onRaioX: () => void; route: Route; tone?: 'light' | 'dark' }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [mob, setMob] = useState(false)
  const [hi, setHi] = useState(0)
  const { items } = useCart()
  const [bump, setBump] = useState(0)
  const t = useRef<number>(0)
  useEffect(() => { const f = () => setSolid(scrollY > 30); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => { setOpen(false); setMob(false) }, [route])
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setMob(false) } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  useEffect(() => { const f = () => setBump(b => b + 1); addEventListener('seven:added', f); return () => removeEventListener('seven:added', f) }, [])
  const hov = useRef(0)
  const enter = () => { clearTimeout(t.current); if (!open) hov.current = Date.now(); setOpen(true) }
  // clique logo depois de o painel abrir pelo mouse não fecha de novo
  const click = () => { if (Date.now() - hov.current < 600) return; setOpen(o => !o) }
  const leave = () => { clearTimeout(t.current); t.current = window.setTimeout(() => setOpen(false), 160) }
  const forced = open || mob ? undefined : !solid ? tone : undefined
  const link = (r: Route, label: string) => (
    <a href={href(r)} className={`relative rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors ${route === r ? 'text-ink' : 'text-ink2 hover:text-ink'}`}>
      {label}{route === r && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-acc" />}
    </a>
  )
  return (
    <header data-mode={forced} onMouseLeave={leave} className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${solid || open || mob ? 'border-b border-line backdrop-blur-xl' : 'border-b border-transparent'}`}
      style={{ background: solid || open || mob ? 'color-mix(in srgb, var(--bg) 86%, transparent)' : 'transparent' }}>
      <div className="relative mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-5 md:px-10">
        <a href="#/" aria-label="Seven, início" className="text-ink"><Logo h={28} /></a>
        <nav aria-label="Principal" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
          <button type="button" onMouseEnter={enter} onClick={click} aria-expanded={open} aria-controls="solucoes"
            className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors ${open || FRONT_ROUTES.includes(route) ? 'text-ink' : 'text-ink2 hover:text-ink'}`}>
            Soluções<ChevronDown className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            {FRONT_ROUTES.includes(route) && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-acc" />}
          </button>
          <span onMouseEnter={leave} className="flex items-center gap-1">{link('precos', 'Preços')}{link('contato', 'Contato')}</span>
        </nav>
        <div className="flex items-center gap-1.5 md:gap-2" onMouseEnter={leave}>
          <button type="button" onClick={onToggle} aria-label={mode === 'dark' ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'} className="grid size-10 place-items-center rounded-full text-ink transition hover:bg-card">
            <AnimatePresence mode="wait" initial={false}><motion.span key={mode} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.25 }}>{mode === 'dark' ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}</motion.span></AnimatePresence>
          </button>
          <motion.button key={bump} type="button" onClick={() => cart.open(true)} aria-label={`Carrinho, ${items.length} ${items.length === 1 ? 'item' : 'itens'}`}
            animate={bump ? { scale: [1, 1.22, 1], rotate: [0, -8, 0] } : undefined} transition={{ duration: 0.5 }}
            className="relative grid size-10 place-items-center rounded-full text-ink transition hover:bg-card">
            <ShoppingBag className="size-[18px]" />
            {items.length > 0 && <span className="absolute right-0.5 top-0.5 grid size-[17px] place-items-center rounded-full bg-acc font-mono text-[10px] text-onacc">{items.length}</span>}
          </motion.button>
          {R ? (
            <motion.button layoutId="raiox" type="button" onClick={onRaioX} transition={{ duration: 0.8, ease: EASE }}
              className="hidden h-10 items-center gap-2.5 rounded-full border border-line2 bg-card py-1 pl-1 pr-4 text-left sm:flex" aria-label={`Seu Raio-X: ${R.total} de 100. Abrir resultado`}>
              <span className="btn-ink grid size-8 place-items-center rounded-full font-mono text-[12.5px] font-medium">{R.total}</span>
              <span className="text-[13.5px] font-medium leading-tight text-ink">Seu Raio-X</span>
            </motion.button>
          ) : (
            <button type="button" onClick={onRaioX} className="btn-ink group hidden h-10 items-center gap-2 rounded-full pl-4 pr-1.5 text-[14px] font-medium sm:inline-flex">
              Fazer o Raio-X<span className="grid size-7 place-items-center rounded-full bg-bg text-ink transition-transform duration-300 group-hover:translate-x-0.5"><ArrowRight className="size-3.5" /></span>
            </button>
          )}
          <button type="button" onClick={() => setMob(m => !m)} aria-expanded={mob} aria-label="Menu" className="grid size-10 place-items-center rounded-full text-ink hover:bg-card lg:hidden">
            {mob ? <X className="size-5" /> : <span className="relative block h-[10px] w-[18px]"><span className="absolute left-0 top-0 h-[1.5px] w-full rounded bg-current" /><span className="absolute bottom-0 left-0 h-[1.5px] w-2/3 rounded bg-current" /></span>}
          </button>
        </div>
      </div>

      {/* painel Soluções (desktop) */}
      <AnimatePresence>
        {open && (
          <motion.div id="solucoes" onMouseEnter={enter} initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.985 }} transition={{ duration: 0.28, ease: EASE }}
            className="absolute left-1/2 top-[64px] hidden w-[min(1000px,calc(100vw-40px))] -translate-x-1/2 origin-top overflow-hidden rounded-[26px] border border-line bg-card p-2.5 shadow-[0_40px_100px_-30px_rgba(21,18,43,.35)] lg:block">
            <div className="grid grid-cols-[1fr_300px] gap-2.5">
              <div className="grid grid-cols-2 gap-1" onMouseLeave={() => setHi(-1)}>
                {FRONTS.map((f, j) => (
                  <a key={f.k} href={href(f.r)} onMouseEnter={() => setHi(j)} className="relative flex items-center gap-4 rounded-[18px] p-3">
                    {hi === j && <motion.span layoutId="mega-hi" className="absolute inset-0 rounded-[18px] bg-bg" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                    <span className="relative size-[76px] shrink-0 overflow-hidden rounded-[14px]"><FrontArt k={f.k} small zoom={hi === j} /></span>
                    <span className="relative min-w-0">
                      <span className="flex items-center gap-1.5 text-[16px] font-medium text-ink">{f.n}<ArrowUpRight className={`size-3.5 transition-all duration-300 ${hi === j ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0'}`} /></span>
                      <span className="mt-0.5 block text-[13.5px] leading-snug text-ink2">{f.line}</span>
                    </span>
                  </a>
                ))}
              </div>
              <div className="btn-ink relative flex flex-col overflow-hidden rounded-[20px] p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-60">Não sabe por onde começar?</span>
                <span className="mt-3 text-[22px] font-medium leading-tight tracking-[-0.02em]">Faça o Raio-X do escritório.</span>
                <span className="mt-2 text-[14px] leading-snug opacity-70">7 perguntas, 1 minuto, com PDF do plano no final.</span>
                <button type="button" onClick={() => { setOpen(false); onRaioX() }} className="mt-auto inline-flex h-11 w-fit items-center gap-2 rounded-full bg-bg px-5 text-[14px] font-medium text-ink">{R ? 'Ver o meu resultado' : 'Começar agora'}<ArrowRight className="size-4" /></button>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between rounded-[16px] bg-bg px-5 py-3 text-[13.5px] text-ink2">
              <span>Preço na tela em todos os pacotes · Pix ou cartão</span>
              <a href={href('precos')} className="inline-flex items-center gap-1 font-medium text-ink hover:underline">Ver a tabela completa<ArrowUpRight className="size-3.5" /></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* menu do celular: compacto, abre logo abaixo do cabeçalho */}
      <AnimatePresence>
        {mob && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden border-t border-line lg:hidden">
            <div className="max-h-[calc(100svh-72px)] overflow-y-auto px-5 pb-6 pt-3" data-lenis-prevent>
              <p className="px-1 pb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mut">Soluções</p>
              <div className="grid gap-1">
                {FRONTS.map((f, j) => (
                  <motion.a key={f.k} href={href(f.r)} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + j * 0.04 }} className="flex items-center gap-3 rounded-2xl p-2 active:bg-card">
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-xl"><FrontArt k={f.k} small /></span>
                    <span><span className="block text-[15.5px] font-medium text-ink">{f.n}</span><span className="block text-[13px] text-ink2">{f.tag}</span></span>
                  </motion.a>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3">
                <a href={href('precos')} className="rounded-2xl border border-line px-4 py-3 text-[15px] font-medium text-ink">Preços</a>
                <a href={href('contato')} className="rounded-2xl border border-line px-4 py-3 text-[15px] font-medium text-ink">Contato</a>
              </div>
              <button type="button" onClick={() => { setMob(false); onRaioX() }} className="btn-ink mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-medium">{R ? `Seu Raio-X · ${R.total}/100` : 'Fazer o Raio-X grátis'}<ArrowRight className="size-4" /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

// Aviso discreto quando algo entra no carrinho (no lugar de abrir a gaveta)
export function CartToast() {
  const [id, setId] = useState<string | null>(null)
  const { items } = useCart()
  useEffect(() => {
    let t = 0
    const f = (e: Event) => { setId((e as CustomEvent).detail); clearTimeout(t); t = window.setTimeout(() => setId(null), 4200) }
    addEventListener('seven:added', f); return () => { removeEventListener('seven:added', f); clearTimeout(t) }
  }, [])
  const p = id ? PK[id] : null
  return (
    <AnimatePresence>
      {p && (
        <motion.div role="status" initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.4, ease: EASE }}
          className="fixed bottom-5 left-1/2 z-[60] flex w-[min(440px,calc(100vw-24px))] -translate-x-1/2 items-center gap-3 rounded-2xl border border-line bg-card p-3 pl-4 shadow-[0_30px_80px_-30px_rgba(21,18,43,.45)]">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--lv-hi)] text-white"><Check className="size-4" /></span>
          <span className="min-w-0 flex-1"><span className="block truncate text-[14.5px] font-medium text-ink">{nm(p)}</span><span className="text-[13px] text-ink2">No carrinho · {items.length} {items.length === 1 ? 'item' : 'itens'}</span></span>
          <button type="button" onClick={() => { setId(null); cart.open(true) }} className="btn-ink h-10 shrink-0 rounded-full px-4 text-[13.5px] font-medium">Ver carrinho</button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
