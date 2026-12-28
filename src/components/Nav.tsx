import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, ChevronRight, CreditCard, FileText, Globe, GraduationCap, LayoutDashboard, LogIn, MapPin, Moon, Palette, PlayCircle, Search, ShoppingBag, Smartphone, Sparkle, Sun, Users, Workflow, X } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { EASE } from '@/components/ui/kit'
import { FRONTS, FrontArt } from '@/components/fronts'
import { cart, useCart } from '@/data/cart'
import { PK } from '@/data/catalog'
import { nm } from '@/data/catalog'
import { href, type Route } from '@/lib/router'

type R = { total: number; low: { n: string } } | null
const FRONT_ROUTES: Route[] = ['educacao', '7box', 'tecnologia', 'presenca']
const MENU_TINT = { ed: '#E8B9A6', bx: '#F9DB5B', tc: '#B9A3FF', pr: '#9C8CFF' }
const EC = 'https://ellenconrado.com'
type It = { n: string; s: string; href: string; I: typeof GraduationCap; ext?: boolean }
const MENU: Record<'ed' | 'bx' | 'tc' | 'pr', { t: string; d: string; items: It[] }> = {
  ed: { t: 'Educação · com Ellen Conrado', d: 'A compra é feita no site da Ellen, no Pix ou no cartão.', items: [
    { n: 'Mentoria Virada Estratégica', s: '12 semanas em turma pequena, com a Ellen de perto', href: `${EC}/mentoria/`, I: Users, ext: true },
    { n: 'Caixa Forte', s: 'Um tema de gestão por mês, encontro ao vivo toda semana', href: `${EC}/caixa-forte/`, I: CalendarDays, ext: true },
    { n: 'A consulta que fecha contrato', s: 'Curso rápido de uma hora', href: `${EC}/curso/a-consulta-que-fecha-contrato`, I: PlayCircle, ext: true },
    { n: 'Seu escritório no Google', s: 'Curso rápido, dentro das regras da OAB', href: `${EC}/seu-escritorio-no-google/`, I: PlayCircle, ext: true },
    { n: 'Aula e diagnóstico grátis', s: 'Com a conta grátis na área do aluno', href: `${EC}/gratis/`, I: GraduationCap, ext: true },
  ] },
  bx: { t: '7Box · software jurídico', d: 'Planos, teste grátis e cadastro no site oficial do 7Box.', items: [
    { n: 'Conhecer o 7Box', s: 'Operação, financeiro e inteligência num painel só', href: 'https://www.7bx.com.br', I: LayoutDashboard, ext: true },
    { n: 'Planos', s: 'Quatro planos mensais, sem fidelidade', href: 'https://www.7bx.com.br/#planos', I: CreditCard, ext: true },
    { n: 'Testar 15 dias grátis', s: 'Tudo liberado, sem cartão', href: 'https://www.7bx.com.br', I: Sparkle, ext: true },
    { n: 'Já sou cliente', s: 'Entrar no 7Box', href: 'https://app.7bx.com.br', I: LogIn, ext: true },
  ] },
  tc: { t: 'Tecnologia', d: 'Contratação e pagamento aqui mesmo, na Seven.', items: [
    { n: 'Estagiário de IA', s: 'Minutas no padrão do seu escritório', href: '#/tecnologia/montar', I: FileText },
    { n: 'Automações sob medida', s: 'O que se repete passa a acontecer sozinho', href: '#/tecnologia/sob-medida', I: Workflow },
    { n: 'Aplicativo sob medida', s: 'Uma ferramenta só do seu escritório', href: '#/tecnologia/sob-medida', I: Smartphone },
    { n: 'Como funciona', s: 'Do seu modelo à minuta pronta', href: '#/tecnologia/como', I: ArrowRight },
  ] },
  pr: { t: 'Presença digital', d: 'Contratação e pagamento aqui mesmo, na Seven.', items: [
    { n: 'Perfil da Empresa no Google', s: 'A ficha que aparece quando pesquisam você', href: '#/presenca/pacotes', I: MapPin },
    { n: 'Google + landing page', s: 'Os dois juntos, um levando ao outro', href: '#/presenca/pacotes', I: Globe },
    { n: 'Site profissional', s: 'Páginas por área de atuação', href: '#/presenca/pacotes', I: Globe },
    { n: 'Identidade visual', s: 'Logo, cores e papelaria do escritório', href: '#/presenca/pacotes', I: Palette },
    { n: 'Como a pessoa encontra você', s: 'Do Google ao WhatsApp', href: '#/presenca/caminho', I: Search },
  ] },
}

// Cabeçalho no estilo de um site de produto: Soluções abre um painel com as quatro frentes
export function Header({ R, mode, onToggle, onRaioX, route, tone, lock }: { R: R; mode: 'light' | 'dark'; onToggle: (e: React.MouseEvent) => void; onRaioX: () => void; route: Route; tone?: 'light' | 'dark'; lock?: boolean }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [mob, setMob] = useState(false)
  const [hi, setHi] = useState(Math.max(0, FRONT_ROUTES.indexOf(route)))
  const { items } = useCart()
  const [bump, setBump] = useState(0)
  const t = useRef<number>(0)
  useEffect(() => { const f = () => setSolid(scrollY > 30); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => { setOpen(false); setMob(false) }, [route])
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setMob(false) } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  useEffect(() => { const f = () => setBump(b => b + 1); addEventListener('seven:added', f); return () => removeEventListener('seven:added', f) }, [])
  const click = () => setOpen(o => !o)
  const forced = lock ? tone : open || mob ? undefined : !solid ? tone : undefined
  const link = (r: Route, label: string) => (
    <a href={href(r)} className={`relative inline-flex h-9 items-center rounded-full border px-4 text-[14.5px] font-medium transition-colors ${route === r ? 'border-line2 text-ink' : 'border-line text-ink2 hover:border-line2 hover:text-ink'}`}>
      {label}{route === r && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-acc" />}
    </a>
  )
  return (
    <>
    <AnimatePresence>{open && <motion.button key="veil" type="button" aria-label="Fechar o menu" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="fixed inset-0 z-40 hidden cursor-default bg-[#07070D]/55 backdrop-blur-[3px] lg:block" />}</AnimatePresence>
    <header data-mode={forced} className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${solid || open || mob ? 'border-b border-line backdrop-blur-xl' : 'border-b border-transparent'}`}
      style={{ background: solid || open || mob ? 'color-mix(in srgb, var(--bg) 86%, transparent)' : 'transparent' }}>
      <div className="relative mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-5 md:px-10">
        <a href="#/" aria-label="Seven, início" className="text-ink"><Logo h={28} /></a>
        <nav aria-label="Principal" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
          <button type="button" onClick={click} aria-expanded={open} aria-controls="solucoes"
            className={`relative inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-[14.5px] font-medium transition-colors ${open ? 'border-ink/60 text-ink' : FRONT_ROUTES.includes(route) ? 'border-line2 text-ink' : 'border-line text-ink2 hover:border-line2 hover:text-ink'}`}>
            Soluções<ChevronDown className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            {FRONT_ROUTES.includes(route) && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-acc" />}
          </button>
          <span className="flex items-center gap-1">{link('precos', 'Preços')}{link('contato', 'Contato')}</span>
        </nav>
        <div className="flex items-center gap-1.5 md:gap-2">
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

      {/* painel Soluções (desktop), como o "Aprender" da Rocketseat: frentes, itens e destaque, em tamanho fixo */}
      <AnimatePresence>
        {open && (
          <motion.div id="solucoes" data-mode="dark" initial={{ opacity: 0, y: -8, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.99 }} transition={{ duration: 0.28, ease: EASE }}
            className="absolute left-1/2 top-[64px] hidden h-[452px] w-[min(1080px,calc(100vw-40px))] -translate-x-1/2 origin-top overflow-hidden rounded-[20px] border border-white/10 text-[#EDEBFA] shadow-[0_40px_120px_-30px_rgba(0,0,0,.8)] lg:grid lg:grid-rows-[1fr_auto]" style={{ background: '#0E0E18' }}>
            <div className="grid min-h-0 grid-cols-[230px_1fr_300px]">
              {/* coluna 1: frentes */}
              <div className="border-r border-white/[.07] p-3">
                <p className="px-3 pb-3 pt-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/40">Soluções</p>
                {FRONTS.map((f, j) => {
                  const on = hi === j
                  return (
                    <button key={f.k} type="button" onMouseEnter={() => setHi(j)} onFocus={() => setHi(j)} onClick={() => setHi(j)} className={`relative flex w-full items-center justify-between rounded-[12px] px-3 py-2.5 text-left text-[14.5px] font-medium transition-colors ${on ? 'text-white' : 'text-white/55 hover:text-white'}`}>
                      {on && <motion.span layoutId="mega-col1" className="absolute inset-0 rounded-[12px] bg-white/[.07]" transition={{ type: 'spring', stiffness: 520, damping: 42 }} />}
                      <span className="relative">{f.n}</span><ChevronRight className={`relative size-4 transition-opacity ${on ? 'opacity-80' : 'opacity-30'}`} />
                    </button>
                  )
                })}
              </div>
              {/* coluna 2: o que tem dentro */}
              <div className="flex min-h-0 flex-col border-r border-white/[.07]">
                <AnimatePresence mode="wait" initial={false}>
                  {(() => {
                    const f = FRONTS[Math.max(0, hi)], m = MENU[f.k]
                    return (
                      <motion.div key={f.k} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={{ duration: 0.2, ease: EASE }} className="flex min-h-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-4 px-6 pb-3 pt-5">
                          <div><p className="text-[16px] font-medium">{m.t}</p><p className="mt-1 text-[13px] text-white/50">{m.d}</p></div>
                          <a href={href(f.r)} className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-white/70 transition hover:text-white">Ver tudo</a>
                        </div>
                        <ul className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">
                          {m.items.map(it => {
                            const I = it.I
                            return (
                              <li key={it.n}>
                                <a href={it.href} target={it.ext ? '_blank' : undefined} rel={it.ext ? 'noopener' : undefined} className="group flex items-center gap-3.5 rounded-[12px] border-b border-white/[.05] px-3 py-3 transition-colors last:border-0 hover:bg-white/[.05]">
                                  <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-white/10" style={{ background: `${MENU_TINT[f.k]}1F`, color: MENU_TINT[f.k] }}><I className="size-[17px]" /></span>
                                  <span className="min-w-0 flex-1"><span className="block text-[14.5px] font-medium leading-tight">{it.n}</span><span className="mt-0.5 block truncate text-[12.5px] text-white/45">{it.s}</span></span>
                                  {it.ext ? <ArrowUpRight className="size-4 shrink-0 text-white/35 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" /> : <ArrowRight className="size-4 shrink-0 text-white/35 transition group-hover:translate-x-0.5 group-hover:text-white" />}
                                </a>
                              </li>
                            )
                          })}
                        </ul>
                      </motion.div>
                    )
                  })()}
                </AnimatePresence>
              </div>
              {/* coluna 3: destaque */}
              <div className="p-3">
                <AnimatePresence mode="wait" initial={false}>
                  {(() => {
                    const f = FRONTS[Math.max(0, hi)]
                    return (
                      <motion.a key={f.k} href={href(f.r)} initial={{ opacity: 0, filter: 'blur(6px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="group relative flex h-full flex-col overflow-hidden rounded-[16px] border border-white/10">
                        <span className="relative block h-[54%] overflow-hidden"><FrontArt k={f.k} zoom small /></span>
                        <span className="flex flex-1 flex-col p-4">
                          <span className="text-[17px] font-medium leading-tight" style={f.k === 'ed' ? { fontFamily: 'var(--font-ellen)', fontStyle: 'italic' } : undefined}>{f.n}</span>
                          <span className="mt-1.5 text-[13px] leading-snug text-white/55">{f.line}</span>
                          <span className="mt-auto inline-flex items-center gap-1.5 text-[13.5px] font-medium">{f.cta}<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
                        </span>
                      </motion.a>
                    )
                  })()}
                </AnimatePresence>
              </div>
            </div>
            <div className="flex items-center justify-between gap-6 border-t border-white/[.07] px-6 py-3.5">
              <p className="text-[13px] text-white/55"><span className="text-white">Não sabe por onde começar?</span> O Raio-X indica a frente certa para o seu escritório.</p>
              <div className="flex shrink-0 items-center gap-4">
                <a href={href('precos')} className="text-[13px] font-medium text-white/70 transition hover:text-white">Todos os preços</a>
                <button type="button" onClick={() => { setOpen(false); onRaioX() }} className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-[13px] font-medium text-[#0E0E18] transition hover:bg-white/90">{R ? 'Ver o meu Raio-X' : 'Fazer o Raio-X'}<ArrowRight className="size-3.5" /></button>
              </div>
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
    </>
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
