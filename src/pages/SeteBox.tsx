import { useEffect, useRef, useState } from 'react'
import { OtherFronts } from '@/components/fronts'

/*
  A página do 7Box é a própria landing do 7Box (7bx.com.br), montada aqui dentro:
  o header e o rodapé são os da Seven, e o miolo é o código da landing, compilado
  à parte em public/assets/bx7 (CSS isolado em #bx7). Os botões de teste e de plano
  abrem o cadastro oficial em app.7bx.com.br, que leva ao Stripe.
*/
type Mod = { mount: (el: HTMLElement) => () => void }
let cssOnce: Promise<void> | null = null
const loadCss = () => (cssOnce ??= new Promise<void>(res => {
  const l = document.createElement('link')
  l.rel = 'stylesheet'; l.href = new URL('assets/bx7/bx7.css', document.baseURI).href
  l.onload = () => res(); l.onerror = () => res()
  document.head.appendChild(l)
}))

export function SeteBoxPage() {
  const el = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [fail, setFail] = useState(false)
  useEffect(() => {
    let stop: (() => void) | undefined, dead = false
    const url = new URL('assets/bx7/bx7.js', document.baseURI).href
    Promise.all([loadCss(), import(/* @vite-ignore */ url) as Promise<Mod>])
      .then(([, m]) => { if (dead || !el.current) return; stop = m.mount(el.current); requestAnimationFrame(() => setReady(true)) })
      .catch(() => setFail(true))
    return () => { dead = true; stop?.() }
  }, [])
  return (
    <div className="bg-[#070B14]">
      <div className="relative">
        {!ready && (
          <section aria-labelledby="h-bx" className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center text-white" style={{ background: 'radial-gradient(60% 50% at 50% 40%, #12224A, #070B14)' }}>
            <img src="assets/7box-logo.svg" alt="7Box" className="h-10 w-auto opacity-90" />
            <h1 id="h-bx" className="mt-8 max-w-[18ch] text-[clamp(36px,5vw,64px)] font-medium leading-[1.02] tracking-[-0.04em]">O sistema de gestão jurídica que faz o seu escritório crescer com controle.</h1>
            <p className="mt-5 max-w-[52ch] text-[17px] text-white/70">Operação, financeiro e inteligência da banca num só painel. 15 dias grátis, tudo liberado, sem cartão.</p>
            {fail
              ? <a href="https://www.7bx.com.br" target="_blank" rel="noopener" className="mt-8 inline-flex h-12 items-center rounded-full bg-[#F2B705] px-6 text-[15px] font-medium text-[#0B1B3A]">Ver o 7Box no site oficial</a>
              : <span className="mt-10 h-1 w-40 overflow-hidden rounded-full bg-white/10"><span className="block h-full w-1/3 animate-[bxload_1.1s_ease-in-out_infinite] rounded-full bg-[#F2B705]" /></span>}
          </section>
        )}
        <div id="bx7" ref={el} className={ready ? '' : 'pointer-events-none absolute inset-x-0 top-0 opacity-0'} />
      </div>
      <div data-mode="dark" className="bg-bg text-ink"><OtherFronts current="bx" /></div>
    </div>
  )
}
