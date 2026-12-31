import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import Lenis from 'lenis'
import { QS, recommend, rx } from '@/data/quiz'
import { track } from '@/data/cart'
import { QuizLayer, type Phase } from '@/components/QuizLayer'
import { CartToast, Header } from '@/components/Nav'
import { CartSheet } from '@/components/Shop'
import { PrecosPage } from '@/pages/Precos'
import { Footer } from '@/components/Home3'
import { Faq } from '@/components/Faq'
import { HomePage } from '@/pages/Home'
import { SeteBoxPage } from '@/pages/SeteBox'
import { EducacaoPage, PresencaPage, TecnologiaPage } from '@/pages/Fronts'
import { ContatoPage } from '@/pages/Contato'
import { CookieBar } from '@/components/Cookies'
import { OrcLayer } from '@/components/Orcamento'
import { META, readRoute, useRoute, type Route } from '@/lib/router'

const KEY = 'seven-raiox'
const valid = (a: unknown): a is number[][] => Array.isArray(a) && a.length === QS.length && a.every((x, i) => Array.isArray(x) && x.length > 0 && x.every(j => Number.isInteger(j) && QS[i].o[j]))
const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function App({ initialRoute = '' as Route }: { initialRoute?: Route }) {
  const route = useRoute(initialRoute)
  const [answers, setAnswers] = useState<number[][]>([])
  const [done, setDone] = useState<number[][] | null>(null)
  const [phase, setPhase] = useState<Phase>(initialRoute ? 'site' : 'quiz')
  const [mode, setMode] = useState<'light' | 'dark'>('dark')
  const [tomBox, setTomBox] = useState<'light' | 'dark' | undefined>('dark')
  const lenis = useRef<Lenis | null>(null)

  useIso(() => {
    setMode(document.documentElement.getAttribute('data-mode') === 'dark' ? 'dark' : 'light')
    let saved: unknown = null
    try { saved = JSON.parse(localStorage.getItem(KEY) || 'null') } catch { /* sem armazenamento */ }
    if (valid(saved)) { setDone(saved); setAnswers(saved) }
    const r = readRoute(), h = location.hash
    if (h === '#raiox') setPhase('quiz')
    else if (valid(saved) || r) setPhase('site')
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('lock', phase !== 'site')
    if (phase === 'site') lenis.current?.start(); else lenis.current?.stop()
    // a cortina do Raio-X sobe antes de a camada sumir de vez
    if (phase !== 'site') { root.classList.remove('rx-done'); return }
    const t = setTimeout(() => root.classList.add('rx-done'), 1100)
    return () => clearTimeout(t)
  }, [phase])

  // Troca de página: título e descrição da página, e volta ao topo
  const first = useRef(true)
  useEffect(() => {
    document.title = META[route].t
    document.querySelector('meta[name="description"]')?.setAttribute('content', META[route].d)
    if (first.current) { first.current = false; return }
    if (route) setPhase('site')
    if (lenis.current) lenis.current.scrollTo(0, { immediate: true, force: true }); else scrollTo(0, 0)
    track('page_view', { page: route || 'inicio' })
  }, [route])

  // Rolagem suave e âncoras dentro da página (as páginas usam #/rota)
  useEffect(() => {
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let id = 0
    if (!rm) {
      const l = new Lenis({ lerp: 0.12, smoothWheel: true })
      lenis.current = l
      const raf = (t: number) => { l.raf(t); id = requestAnimationFrame(raf) }
      id = requestAnimationFrame(raf)
    }
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return
      const h = a.getAttribute('href') || ''
      if (h.startsWith('#/')) return // troca de página: o navegador cuida do histórico
      e.preventDefault()
      if (h === '#raiox') { setPhase(p => (p === 'site' ? 'quiz' : p)); return }
      const el = document.querySelector(h)
      if (!el) return
      setTimeout(() => { if (lenis.current) lenis.current.scrollTo(el as HTMLElement, { offset: -76, force: true, duration: 1.1 }); else (el as HTMLElement).scrollIntoView({ behavior: rm ? 'auto' : 'smooth' }) }, 60)
    }
    document.addEventListener('click', click)
    // #/rota/secao: abre a página e desce até a seção
    const sub = () => {
      const a = location.hash.slice(2).split('/')[1]
      if (!a) return
      setTimeout(() => { const el = document.getElementById(a); if (!el) return; if (lenis.current) lenis.current.scrollTo(el, { offset: -76, force: true, duration: 1.1 }); else el.scrollIntoView({ behavior: rm ? 'auto' : 'smooth' }) }, 450)
    }
    sub(); addEventListener('hashchange', sub)
    return () => { cancelAnimationFrame(id); lenis.current?.destroy(); lenis.current = null; document.removeEventListener('click', click); removeEventListener('hashchange', sub) }
  }, [])

  useEffect(() => {
    const f = (e: Event) => setTomBox((e as CustomEvent<'light' | 'dark' | undefined>).detail ?? undefined)
    addEventListener('seven:tom', f)
    return () => removeEventListener('seven:tom', f)
  }, [])
  // ao abrir a página, o cabeçalho já começa no tom da noite, antes de a cena carregar
  useEffect(() => { if (route === '7box') setTomBox('dark') }, [route])

  const onDone = useCallback((a: number[][]) => {
    setDone(a); setAnswers(a); setPhase('result')
    try { localStorage.setItem(KEY, JSON.stringify(a)) } catch { /* sem armazenamento */ }
    const r = rx(a), rec = recommend(a)
    track('raiox_concluido', { total: r.total, trava: r.low.k, porta: rec.door, oferta: rec.offer })
  }, [])
  const onReset = useCallback(() => { setAnswers([]); setDone(null); setPhase('quiz'); try { localStorage.removeItem(KEY) } catch { /* sem armazenamento */ } }, [])
  const openRaioX = useCallback(() => setPhase(done ? 'result' : 'quiz'), [done])
  const toSite = useCallback(() => { setPhase('site'); if (done) track('raiox_continuar') }, [done])
  const onGo = useCallback((h: string) => { setPhase('site'); setTimeout(() => { location.hash = h }, 450) }, [])

  const toggle = useCallback((e: React.MouseEvent) => {
    const next = mode === 'dark' ? 'light' : 'dark'
    const apply = () => { document.documentElement.setAttribute('data-mode', next); try { localStorage.setItem('seven-tema', next) } catch { /* sem armazenamento */ } setMode(next) }
    const d = document as Document & { startViewTransition?: (f: () => void) => { ready: Promise<void> } }
    if (!d.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()
    const x = e.clientX || innerWidth - 60, y = e.clientY || 36, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    d.startViewTransition(() => flushSync(apply)).ready.then(() => {
      document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)', pseudoElement: '::view-transition-new(root)' })
    }).catch(() => {})
  }, [mode])

  const R = useMemo(() => (done ? rx(done) : null), [done])
  const chip = phase === 'site' ? R : null
  // no 7Box a cena vai do escuro ao dia: a hero diz qual cabeçalho combina com o que está atrás dele (undefined depois que ela sai da tela)
  const tone = route === '7box' ? tomBox : route === '' || route === 'presenca' || route === 'tecnologia' ? 'dark' : undefined
  const lock = route === '7box' ? tomBox !== undefined : route === 'presenca'

  return (
    <LayoutGroup>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:text-ink">Pular para o conteúdo</a>
      <Header R={chip} mode={mode} onToggle={toggle} onRaioX={openRaioX} route={route} tone={tone} lock={lock} />
      <main id="conteudo">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={route || 'inicio'} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
            {route === '' && <HomePage live={phase === 'site'} done={done} onRaioX={openRaioX} onReset={onReset} />}
            {route === 'educacao' && <EducacaoPage />}
            {route === '7box' && <SeteBoxPage />}
            {route === 'tecnologia' && <TecnologiaPage />}
            {route === 'presenca' && <PresencaPage />}
            {route === 'precos' && <PrecosPage />}
            {route === 'contato' && <ContatoPage done={done} />}
          </motion.div>
        </AnimatePresence>
      </main>
      {route !== 'contato' && <Footer onRaioX={openRaioX} />}
      <CartSheet />
      {phase === 'site' && <CartToast />}
      {phase === 'site' && <CookieBar />}
      {phase === 'site' && <OrcLayer />}
      <QuizLayer phase={phase} answers={answers} setAnswers={setAnswers} onDone={onDone} onContinue={toSite} onReset={onReset} onGo={onGo} />
    </LayoutGroup>
  )
}
