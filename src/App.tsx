import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { LayoutGroup } from 'motion/react'
import Lenis from 'lenis'
import { QS, recommend, rx } from '@/data/quiz'
import { track } from '@/data/cart'
import { QuizLayer, type Phase } from '@/components/QuizLayer'
import { Header, MenuOverlay, SiteDock } from '@/components/Nav'
import { Doors, Facts, Hero, Pains } from '@/components/Home1'
import { Educacao, Presenca, SeteBox, Tecnologia } from '@/components/Home2'
import { CartSheet, Precos } from '@/components/Shop'
import { Como, Contato, Footer, Founders, Perguntas } from '@/components/Home3'

const KEY = 'seven-raiox'
const valid = (a: unknown): a is number[][] => Array.isArray(a) && a.length === QS.length && a.every((x, i) => Array.isArray(x) && x.length > 0 && x.every(j => Number.isInteger(j) && QS[i].o[j]))
const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function App() {
  const [answers, setAnswers] = useState<number[][]>([])
  const [done, setDone] = useState<number[][] | null>(null)
  const [phase, setPhase] = useState<Phase>('quiz')
  const [mode, setMode] = useState<'light' | 'dark'>('light')
  const [menu, setMenu] = useState(false)
  const lenis = useRef<Lenis | null>(null)

  // Lê o que ficou salvo antes de pintar (o HTML pré-renderizado já esconde o teste com html.rx-done)
  useIso(() => {
    setMode(document.documentElement.getAttribute('data-mode') === 'dark' ? 'dark' : 'light')
    let saved: unknown = null
    try { saved = JSON.parse(localStorage.getItem(KEY) || 'null') } catch { /* sem armazenamento */ }
    const h = location.hash
    if (valid(saved)) { setDone(saved); setAnswers(saved) }
    if (h === '#raiox') setPhase('quiz')
    else if (valid(saved) || (h && h !== '#')) setPhase('site')
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('rx-done', phase === 'site')
    root.classList.toggle('lock', phase !== 'site')
    if (phase === 'site') lenis.current?.start(); else lenis.current?.stop()
  }, [phase])

  // Rolagem suave (desligada para quem pede menos movimento) e âncoras com o cabeçalho fixo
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
      e.preventDefault()
      if (h === '#raiox') { setPhase(p => (p === 'site' ? 'quiz' : p)); return }
      const el = h === '#inicio' || h === '#' ? document.body : document.querySelector(h)
      if (!el) return
      setTimeout(() => {
        if (lenis.current) lenis.current.scrollTo(el as HTMLElement, { offset: h === '#inicio' ? 0 : -76, force: true, duration: 1.1 })
        else (el as HTMLElement).scrollIntoView({ behavior: rm ? 'auto' : 'smooth' })
        history.replaceState(null, '', h)
      }, 90)
    }
    document.addEventListener('click', click)
    return () => { cancelAnimationFrame(id); lenis.current?.destroy(); lenis.current = null; document.removeEventListener('click', click) }
  }, [])

  const onDone = useCallback((a: number[][]) => {
    setDone(a); setAnswers(a); setPhase('result')
    try { localStorage.setItem(KEY, JSON.stringify(a)) } catch { /* sem armazenamento */ }
    const r = rx(a), rec = recommend(a)
    track('raiox_concluido', { total: r.total, trava: r.low.k, porta: rec.door, oferta: rec.offer })
  }, [])
  const onReset = useCallback(() => { setAnswers([]); setDone(null); setPhase('quiz'); try { localStorage.removeItem(KEY) } catch { /* sem armazenamento */ } }, [])
  const openRaioX = useCallback(() => setPhase(done ? 'result' : 'quiz'), [done])
  const toSite = useCallback(() => { setPhase('site'); if (done) track('raiox_continuar') }, [done])
  const onGo = useCallback((h: string) => { setPhase('site'); setTimeout(() => { const el = document.querySelector(h); if (el) (lenis.current ? lenis.current.scrollTo(el as HTMLElement, { offset: -76, force: true }) : el.scrollIntoView()) }, 650) }, [])

  const toggle = useCallback((e: React.MouseEvent) => {
    const next = mode === 'dark' ? 'light' : 'dark'
    const apply = () => { document.documentElement.setAttribute('data-mode', next); try { localStorage.setItem('seven-mode', next) } catch { /* sem armazenamento */ } setMode(next) }
    const d = document as Document & { startViewTransition?: (f: () => void) => { ready: Promise<void> } }
    if (!d.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()
    const x = e.clientX || innerWidth - 60, y = e.clientY || 36, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    d.startViewTransition(() => flushSync(apply)).ready.then(() => {
      document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)', pseudoElement: '::view-transition-new(root)' })
    }).catch(() => {})
  }, [mode])

  const R = useMemo(() => (done ? rx(done) : null), [done])
  const rec = useMemo(() => (done ? recommend(done).door : null), [done])
  const chip = phase === 'site' ? R : null

  return (
    <LayoutGroup>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:text-ink">Pular para o conteúdo</a>
      <Header R={chip} mode={mode} onToggle={toggle} onRaioX={openRaioX} onMenu={() => setMenu(true)} menuOpen={menu} />
      <MenuOverlay open={menu} onClose={() => setMenu(false)} />
      <main id="conteudo">
        <Hero R={R} rec={rec} onRaioX={openRaioX} />
        <Facts />
        <Pains onRaioX={openRaioX} />
        <Doors rec={rec} />
        <Educacao />
        <SeteBox />
        <Tecnologia />
        <Presenca />
        <Precos />
        <Como />
        <Founders />
        <Perguntas />
        <Contato onRaioX={openRaioX} />
      </main>
      <Footer onRaioX={openRaioX} />
      <SiteDock R={R} onRaioX={openRaioX} />
      <CartSheet />
      <QuizLayer phase={phase} answers={answers} setAnswers={setAnswers} onDone={onDone} onContinue={toSite} onReset={onReset} onGo={onGo} />
    </LayoutGroup>
  )
}
