import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight, Moon, ShoppingBag, Sun, X } from 'lucide-react'
import { MenuIcon } from '@/components/MenuIcons'
import { Logo } from '@/components/Logo'
import { EASE } from '@/components/ui/kit'
import { FRONTS } from '@/components/fronts'
import { cart, useCart } from '@/data/cart'
import { PK } from '@/data/catalog'
import { nm } from '@/data/catalog'
import { href, type Route } from '@/lib/router'

type R = { total: number; low: { n: string } } | null
const FRONT_ROUTES: Route[] = ['educacao', '7box', 'tecnologia', 'presenca']
const EC = 'https://ellenconrado.com'
type It = { id: string; n: string; s: string; href: string; ext?: boolean }
const MENU: Record<'ed' | 'bx' | 'tc' | 'pr', { t: string; sub: string; d: string; items: It[] }> = {
  ed: { t: 'Educação', sub: 'com Ellen Conrado', d: 'Programas, valores e inscrição ficam no site da Ellen.', items: [
    { id: 'mentoria', n: 'Mentoria Virada Estratégica', s: 'Turma pequena, com a Ellen olhando o seu caso de perto', href: `${EC}/mentoria/`, ext: true },
    { id: 'caixaforte', n: 'Caixa Forte', s: 'Um tema de gestão por mês e encontro ao vivo toda semana', href: `${EC}/caixa-forte/`, ext: true },
    { id: 'consulta', n: 'A consulta que fecha contrato', s: 'Curso rápido sobre a conversa que vira contrato', href: `${EC}/curso/a-consulta-que-fecha-contrato`, ext: true },
    { id: 'google', n: 'Seu escritório no Google', s: 'Curso rápido, dentro das regras da OAB', href: `${EC}/seu-escritorio-no-google/`, ext: true },
    { id: 'gratis', n: 'Aula e diagnóstico grátis', s: 'Para começar sem pagar nada', href: `${EC}/gratis/`, ext: true },
  ] },
  bx: { t: '7Box', sub: 'software jurídico', d: 'Planos, teste grátis e cadastro no site oficial do 7Box.', items: [
    { id: 'box7', n: 'Conhecer o 7Box', s: 'Operação, financeiro e inteligência num painel só', href: 'https://www.7bx.com.br', ext: true },
    { id: 'planos', n: 'Planos', s: 'Quatro planos mensais, sem fidelidade', href: 'https://www.7bx.com.br/#planos', ext: true },
    { id: 'teste', n: 'Testar 15 dias grátis', s: 'Tudo liberado, sem cartão de crédito', href: 'https://www.7bx.com.br', ext: true },
    { id: 'cliente', n: 'Já sou cliente', s: 'Entrar no painel do 7Box', href: 'https://app.7bx.com.br', ext: true },
  ] },
  tc: { t: 'Tecnologia', sub: 'IA e automação', d: 'Contratação e pagamento aqui mesmo, na Seven.', items: [
    { id: 'estagiario', n: 'Estagiário de IA', s: 'Minutas no padrão do seu escritório, para revisar e assinar', href: '#/tecnologia/montar' },
    { id: 'automacao', n: 'Automações sob medida', s: 'O que se repete toda semana passa a acontecer sozinho', href: '#/tecnologia/sob-medida' },
    { id: 'app', n: 'Aplicativo sob medida', s: 'Uma ferramenta feita só para o seu escritório', href: '#/tecnologia/sob-medida' },
    { id: 'como', n: 'Como funciona', s: 'Do seu modelo de peça à minuta pronta', href: '#/tecnologia/como' },
  ] },
  pr: { t: 'Presença digital', sub: 'Google, sites e marca', d: 'Contratação e pagamento aqui mesmo, na Seven.', items: [
    { id: 'perfil', n: 'Perfil da Empresa no Google', s: 'A ficha que aparece quando pesquisam a sua área', href: '#/presenca/pacotes' },
    { id: 'landing', n: 'Google + landing page', s: 'Os dois juntos, um levando ao outro', href: '#/presenca/pacotes' },
    { id: 'site', n: 'Site profissional', s: 'Uma página para cada área de atuação', href: '#/presenca/pacotes' },
    { id: 'marca', n: 'Identidade visual', s: 'Logo, cores e papelaria do escritório', href: '#/presenca/pacotes' },
    { id: 'caminho', n: 'Como a pessoa encontra você', s: 'Do Google ao seu WhatsApp, passo a passo', href: '#/presenca/caminho' },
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
  // links de texto: o fundo em cápsula só aparece no hover e desliza de um item para outro
  const [hov, setHov] = useState<string | null>(null)
  const cap = (k: string) => hov === k && <motion.span layoutId="nav-cap" className="absolute inset-0 -z-10 rounded-full bg-ink/[.07]" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />
  const link = (r: Route, label: string) => (
    <a href={href(r)} onMouseEnter={() => setHov(r)} className={`relative isolate inline-flex h-9 items-center rounded-full px-3.5 text-[14.5px] font-medium transition-colors ${route === r ? 'text-ink' : 'text-ink2 hover:text-ink'}`}>
      {cap(r)}{label}{route === r && <motion.span layoutId="nav-dot" className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-acc" />}
    </a>
  )
  return (
    <>
    <AnimatePresence>{open && <motion.button key="veil" type="button" aria-label="Fechar o menu" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="fixed inset-0 z-40 hidden cursor-default bg-[#07070D]/55 backdrop-blur-[3px] lg:block" />}</AnimatePresence>
    <header data-mode={forced} className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${solid || open || mob ? 'border-b border-line backdrop-blur-xl' : 'border-b border-transparent'}`}
      style={{ background: solid || open || mob ? 'color-mix(in srgb, var(--bg) 86%, transparent)' : 'transparent' }}>
      <div className="relative mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-5 md:px-10">
        <a href="#/" aria-label="Seven, início" className="text-ink"><Logo h={28} /></a>
        <nav aria-label="Principal" onMouseLeave={() => setHov(null)} className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex">
          <button type="button" onClick={click} onMouseEnter={() => setHov('sol')} aria-expanded={open} aria-controls="solucoes"
            className={`relative isolate inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[14.5px] font-medium transition-colors ${open || FRONT_ROUTES.includes(route) ? 'text-ink' : 'text-ink2 hover:text-ink'}`}>
            {(open && hov !== 'precos' && hov !== 'contato') ? <span className="absolute inset-0 -z-10 rounded-full bg-ink/[.07]" /> : cap('sol')}
            Soluções<ChevronDown className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            {FRONT_ROUTES.includes(route) && <motion.span layoutId="nav-dot" className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-acc" />}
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

      {/* painel Soluções (desktop), no espírito da Rocketseat: frentes à esquerda e todos os itens à vista, sem rolagem, em tamanho fixo */}
      <AnimatePresence>
        {open && (
          <motion.div id="solucoes" data-mode="dark" initial={{ opacity: 0, y: -8, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.99 }} transition={{ duration: 0.28, ease: EASE }}
            className="absolute left-1/2 top-[64px] hidden h-[404px] w-[min(940px,calc(100vw-40px))] -translate-x-1/2 origin-top overflow-hidden rounded-[22px] border border-white/10 text-[#EDEBFA] shadow-[0_40px_120px_-30px_rgba(0,0,0,.8)] lg:grid lg:grid-rows-[1fr_auto]" style={{ background: 'linear-gradient(180deg, #11101C, #0C0B15)' }}>
            <div className="grid min-h-0 grid-cols-[236px_1fr]">
              <div className="border-r border-white/[.07] p-3">
                <p className="tag px-3 pb-2.5 pt-2 text-white/40">Soluções</p>
                {FRONTS.map((f, j) => {
                  const on = hi === j
                  return (
                    <button key={f.k} type="button" onMouseEnter={() => setHi(j)} onFocus={() => setHi(j)} onClick={() => setHi(j)} className={`relative flex w-full items-center gap-3 rounded-[13px] p-2 pr-3 text-left text-[14.5px] font-medium transition-colors ${on ? 'text-white' : 'text-white/55 hover:text-white'}`}>
                      {on && <motion.span layoutId="mega-col1" className="absolute inset-0 rounded-[13px] bg-white/[.07]" transition={{ type: 'spring', stiffness: 520, damping: 42 }} />}
                      <span className={`relative transition-opacity ${on ? 'opacity-100' : 'opacity-60'}`}><MenuIcon id={f.k === 'bx' ? 'box7' : f.k} k={f.k} size="sm" /></span>
                      <span className="relative flex-1">{f.n}</span><ChevronRight className={`relative size-4 transition-opacity ${on ? 'opacity-80' : 'opacity-0'}`} />
                    </button>
                  )
                })}
              </div>
              <div className="relative min-h-0">
                <AnimatePresence mode="wait" initial={false}>
                  {(() => {
                    const f = FRONTS[Math.max(0, hi)], m = MENU[f.k]
                    return (
                      <motion.div key={f.k} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={{ duration: 0.2, ease: EASE }} className="flex h-full flex-col p-3">
                        <div className="flex items-end justify-between gap-4 px-3 pb-3 pt-2">
                          <div>
                            <p className="text-[19px] font-medium tracking-[-0.02em]">{m.t} <span className="serif text-[#C4B2FF]">{m.sub}</span></p>
                            <p className="mt-1 text-[13px] text-white/50">{m.d}</p>
                          </div>
                          <a href={href(f.r)} className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-1.5 text-[13px] font-medium text-white/80 transition hover:border-white/25 hover:text-white">Ver a página<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" /></a>
                        </div>
                        <ul className="grid grid-cols-2 gap-1">
                          {m.items.map((it, j) => (
                            <motion.li key={it.n} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.03 * j }}>
                              <a href={it.href} target={it.ext ? '_blank' : undefined} rel={it.ext ? 'noopener' : undefined} className="group flex h-full items-start gap-3.5 rounded-[14px] p-3 transition-colors hover:bg-white/[.05]">
                                <span className="transition-transform duration-300 group-hover:-translate-y-0.5"><MenuIcon id={it.id} k={f.k} /></span>
                                <span className="min-w-0 flex-1">
                                  <span className="flex items-center gap-1.5 text-[14.5px] font-medium leading-tight">{it.n}{it.ext ? <ArrowUpRight className="size-3.5 text-white/30 transition group-hover:text-white" /> : null}</span>
                                  <span className="mt-1 block text-[12.5px] leading-snug text-white/48">{it.s}</span>
                                </span>
                              </a>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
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
              <p className="px-1 pb-2 tag text-mut">Soluções</p>
              <div className="grid gap-1">
                {FRONTS.map((f, j) => (
                  <motion.a key={f.k} href={href(f.r)} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + j * 0.04 }} className="flex items-center gap-3 rounded-2xl p-2 active:bg-card">
                    <MenuIcon id={f.k === 'bx' ? 'box7' : f.k} k={f.k} />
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
