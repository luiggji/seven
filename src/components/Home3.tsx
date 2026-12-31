import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Section, SH, reveal } from '@/components/ui/kit'
import { Logo } from '@/components/Logo'
import { WORDMARK } from '@/data/wordmark'

/* ───────────────────────── COMO TRABALHAMOS ───────────────────────── */
const STEPS: [string, string][] = [
  ['Raio-X ou conversa', 'Você mostra onde o escritório trava. A gente diz o que faz sentido agora e o que pode esperar.'],
  ['Preço na tela', 'Você escolhe o pacote na tabela ou recebe uma proposta com preço fechado, antes de pagar qualquer coisa.'],
  ['Materiais e produção', 'Pedimos só o que é preciso. A lista de cada pacote aparece antes do pedido e de novo quando ele é enviado.'],
  ['Entrega e acompanhamento', 'Instalação, aula de uso quando houver e manutenção mensal nos pacotes que têm. Você fala direto com quem fez.'],
]
export function Como() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const w = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 120, damping: 30 })
  return (
    <Section id="como" label="Como trabalhamos">
      <SH k="Como trabalhamos" title={<>Do primeiro clique <span className="serif text-acc">à entrega.</span></>} lead="Quatro etapas, sempre na mesma ordem. Sem surpresa no preço e sem pedir o que não vamos usar." />
      <div ref={ref} className="relative mt-16">
        <div className="absolute left-0 right-0 top-[22px] hidden h-px bg-line md:block" aria-hidden="true" />
        <motion.div className="absolute left-0 top-[22px] hidden h-px w-full origin-left bg-ink md:block" style={{ scaleX: w }} aria-hidden="true" />
        <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
          {STEPS.map(([t, d], j) => (
            <motion.li key={t} {...reveal(j * 0.08)} className="relative">
              <span className="relative z-10 grid size-11 place-items-center rounded-full border border-line2 bg-bg font-mono text-[13px] text-ink">0{j + 1}</span>
              <h3 className="mt-6 text-[21px] font-medium tracking-[-0.02em] text-ink">{t}</h3>
              <p className="mt-2 max-w-[32ch] text-[15px] leading-relaxed text-ink2">{d}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

/* ───────────────────────── RODAPÉ com o SEVEN animado ───────────────────────── */
function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null), g = useRef<SVGRadialGradientElement>(null)
  const [inView, setIn] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setIn(true); io.disconnect() } }, { threshold: 0.35 })
    io.observe(el)
    const mv = (e: MouseEvent) => { const r = el.getBoundingClientRect(); const x = -3 + ((e.clientX - r.left) / r.width) * 461, y = -3 + ((e.clientY - r.top) / r.height) * 98; g.current?.setAttribute('cx', String(x)); g.current?.setAttribute('cy', String(y)) }
    el.parentElement?.addEventListener('mousemove', mv)
    return () => { io.disconnect(); el.parentElement?.removeEventListener('mousemove', mv) }
  }, [])
  return (
    <div ref={ref} className={`wm2 ${inView ? 'in' : ''}`} aria-hidden="true">
      <svg viewBox="-3 -3 461 98">
        <defs>
          {WORDMARK.map((d, i) => <path key={i} id={`wl${i}`} pathLength={1000} d={d} />)}
          <radialGradient ref={g} id="wmg" gradientUnits="userSpaceOnUse" cx="228" cy="46" r="260"><stop offset="0" stopColor="var(--wm-a)" /><stop offset=".55" stopColor="var(--wm-b)" /><stop offset="1" stopColor="var(--wm-c)" /></radialGradient>
          <linearGradient id="wmb" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="455" y2="0"><stop offset="0" stopColor="var(--wm-a)" /><stop offset="1" stopColor="var(--acc)" /></linearGradient>
          <clipPath id="wmrise"><rect className="rise" x="-5" y="-5" width="470" height="110" /></clipPath>
        </defs>
        {WORDMARK.map((_, i) => (
          <g key={i} className="wl" style={{ ['--i' as string]: i }}>
            <use href={`#wl${i}`} className="wf" clipPath="url(#wmrise)" />
            <use href={`#wl${i}`} className="wst" />
            <use href={`#wl${i}`} className="wbm" />
          </g>
        ))}
      </svg>
    </div>
  )
}
export function Footer({ onRaioX }: { onRaioX: () => void }) {
  const col = (t: string, links: [string, string, boolean?][]) => (
    <div><p className="mb-4 text-[13px] text-mut">{t}</p><ul className="grid gap-1">{links.map(([n, h, ext]) => <li key={n}><a href={h} target={ext ? '_blank' : undefined} rel={ext ? 'noopener' : undefined} className="inline-flex items-center gap-1 py-1 text-[15px] font-medium text-ink transition hover:translate-x-0.5 hover:text-acc">{n}{ext && <ArrowUpRight className="size-3.5 text-mut" />}</a></li>)}</ul></div>
  )
  return (
    <footer className="ft2 relative overflow-hidden border-t border-line bg-bg2">
      <div className="frame">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-line py-16 md:py-24">
          <h2 className="max-w-[14ch] text-[clamp(36px,5vw,72px)] font-medium leading-[1] tracking-[-0.045em] text-ink">Comece pelo Raio-X. <span className="serif text-acc">Leva 1 minuto.</span></h2>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={onRaioX} className="btn-ink inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium">Fazer o Raio-X grátis<ArrowRight className="size-4" /></button>
            <a href="#/precos" className="inline-flex h-12 items-center rounded-full border border-line2 px-6 text-[15px] font-medium text-ink hover:bg-card">Ver preços</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <span className="text-ink"><Logo h={30} /></span>
            <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-ink2">Aceleradora de Negócios Jurídicos. Educação, software, tecnologia e presença digital para advogados, com uma equipe só.</p>
          </div>
          {col('Frentes', [['Educação', '#/educacao'], ['7Box', '#/7box'], ['Tecnologia', '#/tecnologia'], ['Presença digital', '#/presenca']])}
          {col('Seven', [['Início', '#/'], ['Preços', '#/precos'], ['Perguntas', '#perguntas'], ['Contato', '#/contato']])}
          {col('Ecossistema', [['ellenconrado.com', 'https://ellenconrado.com', true], ['7bx.com.br', 'https://www.7bx.com.br', true], ['Entrar no 7Box', 'https://app.7bx.com.br', true]])}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-5 text-[13.5px] text-ink2">
          <span>© 2026 Seven, aceleradora de negócios jurídicos, desde 2025</span>
          <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#/privacidade" className="hover:text-ink">Privacidade</a>
            <a href="#/termos" className="hover:text-ink">Termos de uso</a>
            <a href="#/cookies" className="hover:text-ink">Cookies</a>
            <button type="button" onClick={() => dispatchEvent(new CustomEvent('seven:cookies'))} className="hover:text-ink">Preferências de cookies</button>
          </span>
        </div>
        <FooterWordmark />
      </div>
    </footer>
  )
}
