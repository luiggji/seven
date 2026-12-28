import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowRight, ArrowUpRight, Check, Minus, Plus } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Heatmap } from '@/components/Heatmap'
import { Logo } from '@/components/Logo'
import { WORDMARK } from '@/data/wordmark'
import { GH_TOTAL } from '@/data/github'
import { FAQ } from '@/data/faq'

/* ───────────────────────── COMO TRABALHAMOS ───────────────────────── */
const STEPS: [string, string][] = [
  ['Raio-X ou conversa', 'Você mostra onde o escritório trava. A gente diz o que faz sentido agora e o que pode esperar.'],
  ['Preço na tela', 'Você escolhe o pacote na tabela ou recebe uma proposta com preço fechado, antes de pagar qualquer coisa.'],
  ['Materiais e produção', 'Pedimos só o que é preciso. A lista de cada pacote aparece antes da compra e de novo no pedido.'],
  ['Entrega e acompanhamento', 'Instalação, aula de uso quando houver e manutenção mensal nos pacotes que têm. Você fala direto com quem fez.'],
]
export function Como() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const w = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 120, damping: 30 })
  return (
    <Section id="como" label="Como trabalhamos">
      <SH k="06 · Como trabalhamos" title={<>Do primeiro clique <span className="serif text-acc">à entrega.</span></>} lead="Quatro etapas, sempre na mesma ordem. Sem surpresa no preço e sem pedir o que não vamos usar." />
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

/* ───────────────────────── FUNDADORES ───────────────────────── */
export function Founders() {
  return (
    <Section id="fundadores" label="Quem somos" className="pt-8 md:pt-10">
      <SH k="07 · Quem está por trás" title={<>Uma advogada que fez. <span className="serif text-acc">Um desenvolvedor que constrói.</span></>} />
      <div className="mt-14 grid gap-3 lg:grid-cols-[1.1fr_.9fr]">
        <motion.article {...reveal()} className="ed-scope relative overflow-hidden rounded-[32px]" style={{ background: 'var(--e-bg)', color: 'var(--e-ink)' }}>
          <div className="grid md:grid-cols-[.9fr_1.1fr]">
            <img src="assets/img/ed-portrait-m.webp" srcSet="assets/img/ed-portrait-m.webp 1000w, assets/img/ed-portrait.webp 1714w" sizes="(min-width: 1024px) 26vw, (min-width: 768px) 45vw, 100vw" alt="Retrato de Ellen Conrado" loading="lazy" className="aspect-[4/5] size-full object-cover md:aspect-auto md:h-full" style={{ objectPosition: '50% 18%' }} />
            <div className="flex flex-col p-7 md:p-10">
              <p className="font-mono text-[11.5px] uppercase tracking-[0.16em]" style={{ color: 'var(--e-ink2)' }}>Fundadora</p>
              <h3 className="mt-4 text-[40px] leading-none" style={{ fontFamily: 'var(--font-ellen)', fontStyle: 'italic', fontWeight: 500 }}>Ellen Conrado</h3>
              <p className="mt-2 text-[15px]" style={{ color: 'var(--e-ink2)' }}>Advogada e mentora de advogados</p>
              <p className="mt-6 text-[16px] leading-relaxed">Conhece a gestão de um escritório de advocacia por dentro: atendimento, proposta, honorários, equipe e números. Transformou essa rotina no 7Box e em método, e hoje ensina outros advogados a fazer o mesmo na Mentoria Virada Estratégica e na Caixa Forte.</p>
              <ul className="mt-6 grid gap-2 text-[14.5px]">
                {['Pós-graduada em Direito de Família e Direito Imobiliário', 'Pós-graduada em Gestão de Escritório e em Psicanálise', 'Criadora do 7Box'].map(t => <li key={t} className="flex items-start gap-2.5"><Check className="mt-0.5 size-4 shrink-0" style={{ color: 'var(--e-acc)' }} />{t}</li>)}
              </ul>
              <a href="https://ellenconrado.com" target="_blank" rel="noopener" className="mt-auto inline-flex w-fit items-center gap-2 pt-8 text-[15px] font-medium underline decoration-1 underline-offset-4">ellenconrado.com<ArrowUpRight className="size-4" /></a>
            </div>
          </div>
        </motion.article>
        <motion.article {...reveal(0.06)} className="flex flex-col overflow-hidden rounded-[32px] bg-[#0E1838] p-7 text-[#E9EDFF] md:p-10">
          <div className="flex items-center gap-4">
            <img src="assets/luiggi.webp" alt="Retrato de Luiggi" loading="lazy" className="size-16 rounded-full object-cover ring-1 ring-white/15" />
            <div>
              <p className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#E9EDFF]/55">Cofundador · tecnologia</p>
              <h3 className="mt-1 text-[32px] font-medium leading-none tracking-[-0.035em]">Luiggi</h3>
            </div>
          </div>
          <p className="mt-6 text-[16px] leading-relaxed text-[#E9EDFF]/85">Desenvolvedor Full-Stack e Mobile. Construiu o 7Box e a área de membros da Caixa Forte, e é quem monta cada Estagiário de IA, automação e aplicativo da Seven. Você fala com ele direto, sem intermediário.</p>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[.03] p-5">
            <div className="flex items-baseline justify-between gap-3"><p className="text-[34px] font-medium leading-none tracking-[-0.04em]">{GH_TOTAL.toLocaleString('pt-BR')}</p><p className="text-right text-[13px] text-[#E9EDFF]/55">contribuições no GitHub<br />nos últimos 12 meses</p></div>
            <Heatmap className="mt-5 w-full" />
          </div>
          <a href="#tecnologia" className="mt-auto inline-flex w-fit items-center gap-2 pt-8 text-[15px] font-medium underline decoration-1 underline-offset-4">Ver o que ele entrega<ArrowRight className="size-4" /></a>
        </motion.article>
      </div>
    </Section>
  )
}

/* ───────────────────────── PERGUNTAS ───────────────────────── */
export function Perguntas() {
  const [open, setOpen] = useState(0)
  return (
    <Section id="perguntas" label="Perguntas frequentes">
      <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.p {...reveal()} className="eyebrow">08 · Perguntas</motion.p>
          <motion.h2 {...reveal(0.05)} className="mt-4 max-w-[12ch] text-[clamp(34px,4.6vw,64px)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">O que perguntam <span className="serif text-acc">antes de contratar.</span></motion.h2>
        </div>
        <div className="border-t border-line">
          {FAQ.map(([q, a], j) => {
            const on = open === j
            return (
              <div key={q} className="border-b border-line">
                <h3><button type="button" onClick={() => setOpen(on ? -1 : j)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 py-5 text-left text-[18px] font-medium tracking-[-0.01em] text-ink md:text-[20px]">
                  {q}<span className="grid size-9 shrink-0 place-items-center rounded-full border border-line2">{on ? <Minus className="size-4" /> : <Plus className="size-4" />}</span>
                </button></h3>
                <motion.div initial={false} animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.45, ease: EASE }} className="overflow-hidden">
                  <p className="max-w-[62ch] pb-6 text-[16px] leading-relaxed text-ink2">{a}</p>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

/* ───────────────────────── CONTATO ───────────────────────── */
const INT = ['Educação', '7Box', 'Tecnologia', 'Presença digital', 'Ainda não sei']
export function Contato({ onRaioX }: { onRaioX: () => void }) {
  const [f, setF] = useState({ nome: '', whats: '', msg: '' }), [int, setInt] = useState<string[]>([]), [sent, setSent] = useState('')
  const ok = f.nome.trim().length > 1 && f.whats.replace(/\D/g, '').length >= 10
  return (
    <Section id="contato" label="Contato">
      <div className="grid gap-12 overflow-hidden rounded-[32px] border border-line bg-card p-6 md:p-12 lg:grid-cols-[.9fr_1.1fr]" style={{ boxShadow: 'var(--shadow)' }}>
        <div className="flex flex-col">
          <motion.p {...reveal()} className="eyebrow">09 · Contato</motion.p>
          <motion.h2 {...reveal(0.05)} className="mt-4 max-w-[12ch] text-[clamp(34px,4.2vw,58px)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">Conte o momento <span className="serif text-acc">do seu escritório.</span></motion.h2>
          <motion.p {...reveal(0.1)} className="mt-5 max-w-[42ch] text-[16.5px] leading-relaxed text-ink2">A equipe responde pelo WhatsApp, em horário comercial, com um plano para o seu objetivo.</motion.p>
          <div className="mt-auto pt-10">
            <p className="text-[14.5px] text-ink2">Prefere começar sozinho?</p>
            <button type="button" onClick={onRaioX} className="mt-2 inline-flex items-center gap-2 text-[16px] font-medium text-ink underline decoration-1 underline-offset-4">Fazer o Raio-X grátis<ArrowRight className="size-4" /></button>
            <p className="mt-6 text-[14px] text-ink2">Dúvidas sobre o 7Box: <a className="text-ink underline underline-offset-4" href="mailto:suporte@7bx.com.br">suporte@7bx.com.br</a></p>
          </div>
        </div>
        {sent ? (
          <div className="rounded-2xl bg-bg p-6">
            <p className="flex items-center gap-2 text-[17px] font-medium text-ink"><Check className="size-5 text-[var(--lv-hi)]" />Mensagem pronta</p>
            <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-line bg-card p-4 font-sans text-[14.5px] leading-relaxed text-ink">{sent}</pre>
            <p className="mt-4 text-[13.5px] text-mut">Modo de teste: nada foi enviado. No site no ar, este botão abre o WhatsApp da Seven com esta mensagem.</p>
            <button type="button" onClick={() => setSent('')} className="mt-5 text-[14px] font-medium text-ink underline underline-offset-4">Editar</button>
          </div>
        ) : (
          <form className="grid gap-4" onSubmit={e => { e.preventDefault(); if (ok) setSent(`Olá, Seven! Sou ${f.nome.trim()}.${int.length ? `\nTenho interesse em: ${int.join(', ')}.` : ''}${f.msg.trim() ? `\n${f.msg.trim()}` : ''}`) }}>
            <label className="grid gap-1.5"><span className="text-[13.5px] font-medium text-ink">Seu nome</span><input value={f.nome} onChange={e => setF({ ...f, nome: e.target.value })} autoComplete="name" required className="h-12 rounded-xl border border-line2 bg-bg px-4 text-[15px] text-ink outline-none focus:border-[var(--acc)]" /></label>
            <label className="grid gap-1.5"><span className="text-[13.5px] font-medium text-ink">WhatsApp com DDD</span><input type="tel" value={f.whats} onChange={e => setF({ ...f, whats: e.target.value })} autoComplete="tel" required className="h-12 rounded-xl border border-line2 bg-bg px-4 text-[15px] text-ink outline-none focus:border-[var(--acc)]" /></label>
            <fieldset className="grid gap-2"><legend className="mb-1.5 text-[13.5px] font-medium text-ink">Tenho interesse em</legend>
              <div className="flex flex-wrap gap-2">{INT.map(t => { const on = int.includes(t); return <button key={t} type="button" aria-pressed={on} onClick={() => setInt(s => (on ? s.filter(x => x !== t) : [...s, t]))} className={`h-10 rounded-full border px-4 text-[14px] font-medium transition ${on ? 'btn-ink border-transparent' : 'border-line2 text-ink hover:bg-bg'}`}>{t}</button> })}</div>
            </fieldset>
            <label className="grid gap-1.5"><span className="text-[13.5px] font-medium text-ink">Mensagem <span className="font-normal text-mut">(opcional)</span></span><textarea value={f.msg} onChange={e => setF({ ...f, msg: e.target.value })} rows={4} className="rounded-xl border border-line2 bg-bg px-4 py-3 text-[15px] text-ink outline-none focus:border-[var(--acc)]" /></label>
            <button type="submit" disabled={!ok} className="btn-ink mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full text-[15px] font-medium transition disabled:opacity-40">Enviar pelo WhatsApp<ArrowRight className="size-4" /></button>
          </form>
        )}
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
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-line py-16 md:py-24">
          <h2 className="max-w-[14ch] text-[clamp(36px,5vw,72px)] font-medium leading-[1] tracking-[-0.045em] text-ink">Comece pelo Raio-X. <span className="serif text-acc">Leva 1 minuto.</span></h2>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={onRaioX} className="btn-ink inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium">Fazer o Raio-X grátis<ArrowRight className="size-4" /></button>
            <a href="#precos" className="inline-flex h-12 items-center rounded-full border border-line2 px-6 text-[15px] font-medium text-ink hover:bg-card">Ver preços</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <span className="text-ink"><Logo h={30} /></span>
            <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-ink2">Aceleradora de Negócios Jurídicos. Educação, software, tecnologia e presença digital para advogados, com uma equipe só.</p>
          </div>
          {col('Frentes', [['Educação', '#educacao'], ['7Box', '#setebox'], ['Tecnologia', '#tecnologia'], ['Presença digital', '#presenca']])}
          {col('Seven', [['Preços', '#precos'], ['Quem somos', '#fundadores'], ['Perguntas', '#perguntas'], ['Contato', '#contato']])}
          {col('Ecossistema', [['ellenconrado.com', 'https://ellenconrado.com', true], ['7bx.com.br', 'https://www.7bx.com.br', true], ['Entrar no 7Box', 'https://app.7bx.com.br', true]])}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-5 text-[13.5px] text-ink2">
          <span>© 2026 Seven · Aceleradora de Negócios Jurídicos · desde 2025</span>
          <span>Pagamento por Pix ou cartão</span>
        </div>
        <FooterWordmark />
      </div>
    </footer>
  )
}
