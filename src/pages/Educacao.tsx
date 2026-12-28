import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import { EASE, reveal } from '@/components/ui/kit'
import { Words } from '@/components/ui/fx'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'
import { CF_TEMAS, EC, caixaForte, cursos, mentoria, type Oferta } from '@/data/ofertas'

const PF = { fontFamily: 'var(--font-ellen)', fontStyle: 'italic', fontWeight: 500 } as const
const eyebrow = 'font-mono text-[11.5px] uppercase tracking-[0.18em]'
const ext = { target: '_blank', rel: 'noopener' } as const

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const sc = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  return (
    <section ref={ref} aria-labelledby="h-ed" className="relative isolate overflow-hidden pt-[72px] lg:min-h-[100svh]">
      <div className="relative h-[54svh] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%]">
        <motion.img style={{ y, scale: sc }} src="assets/img/ed-desk.webp" srcSet="assets/img/ed-desk-m.webp 1000w, assets/img/ed-desk.webp 2000w" sizes="(min-width: 1024px) 60vw, 100vw" alt="Ellen Conrado no escritório, olhando para a câmera"
          className="absolute inset-0 size-full object-cover" initial={{ opacity: 0, filter: 'blur(12px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 1.4, ease: EASE }} />
        <span className="absolute inset-0 hidden lg:block" style={{ background: 'linear-gradient(90deg, var(--e-bg) 0%, color-mix(in srgb, var(--e-bg) 70%, transparent) 22%, transparent 55%)' }} />
        <span className="absolute inset-0 lg:hidden" style={{ background: 'linear-gradient(180deg, transparent 55%, var(--e-bg))' }} />
      </div>
      <div className="relative mx-auto flex max-w-[1400px] flex-col justify-center px-5 pb-16 md:px-10 lg:min-h-[calc(100svh-72px)] lg:pb-10">
        <div className="max-w-[560px]">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className={eyebrow} style={{ color: 'var(--e-ink2)' }}>Educação · com Ellen Conrado</motion.p>
          <h1 id="h-ed" className="mt-6 text-[clamp(48px,6vw,100px)] leading-[0.98] tracking-[-0.03em]" style={PF}><Words text="Gestão se aprende com quem já fez." delay={0.15} step={0.07} /></h1>
          <motion.p initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: 0.6 }} className="mt-8 max-w-[46ch] text-[18px] leading-relaxed" style={{ color: 'var(--e-ink2)' }}>Mentoria, comunidade e cursos para o advogado que quer um escritório organizado: do primeiro contato ao contrato, das finanças à equipe.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.75 }} className="mt-10 flex flex-wrap gap-3">
            <a href="#/educacao/mentoria" className="group inline-flex h-[54px] items-center gap-2 rounded-full px-6 text-[15.5px] font-medium transition active:scale-[.98]" style={{ background: 'var(--e-ink)', color: 'var(--e-bg)' }}>Conhecer a mentoria<ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" /></a>
            <a href={`${EC}/gratis/`} {...ext} className="inline-flex h-[54px] items-center gap-2 rounded-full border px-6 text-[15.5px] font-medium transition hover:bg-[var(--e-card)]" style={{ borderColor: 'var(--e-line)' }}>Começar grátis<ArrowUpRight className="size-4" /></a>
          </motion.div>
          <motion.figure initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 1 }} className="mt-14 border-l-2 pl-5" style={{ borderColor: 'var(--e-acc)' }}>
            <blockquote className="text-[22px] leading-snug" style={PF}>“Eu comecei sem escritório, sem carro e sem padrinho.”</blockquote>
            <figcaption className="mt-2 text-[13.5px]" style={{ color: 'var(--e-ink2)' }}>Ellen Conrado, advogada e mentora de advogados</figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}

// A escada: do grátis à comunidade do ano inteiro
function Escada() {
  const m = mentoria(), cf = caixaForte()[0]
  const steps: { n: string; t: string; d: string; p: string; href: string; cta: string; ext?: boolean }[] = [
    { n: 'Grátis', t: 'Aula e diagnóstico', d: 'A aula Funil da Advocacia 2027 e o diagnóstico do seu escritório.', p: 'R$ 0', href: `${EC}/gratis/`, cta: 'Criar conta grátis', ext: true },
    { n: 'Curso rápido', t: 'Uma hora, um assunto', d: 'A consulta que fecha contrato, ou o seu escritório no Google.', p: 'R$ 27', href: '#/educacao/cursos', cta: 'Ver os cursos' },
    { n: '12 semanas', t: m.n, d: 'Turma pequena, encontro ao vivo toda semana e o seu caso olhado de perto.', p: m.preco, href: '#/educacao/mentoria', cta: 'Ver a mentoria' },
    { n: 'O ano inteiro', t: 'Caixa Forte', d: 'Um tema de gestão por mês, com encontro ao vivo toda semana.', p: cf.preco, href: '#/educacao/caixa-forte', cta: 'Ver a Caixa Forte' },
  ]
  return (
    <section id="ofertas" aria-labelledby="h-esc" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <motion.p {...reveal()} className={eyebrow} style={{ color: 'var(--e-ink2)' }}>Por onde começar</motion.p>
        <motion.h2 {...reveal(0.05)} id="h-esc" className="mt-4 max-w-[18ch] text-[clamp(36px,4.6vw,64px)] leading-[1.02]" style={PF}>Um degrau de cada vez.</motion.h2>
        <motion.p {...reveal(0.08)} className="mt-5 max-w-[56ch] text-[17px] leading-relaxed" style={{ color: 'var(--e-ink2)' }}>Comece pelo grátis, aprenda um ponto específico num curso rápido, ou venha para a mentoria e para a comunidade. Tudo é comprado no site da Ellen, no Pix ou no cartão.</motion.p>
        <ol className="relative mt-16 grid gap-3 md:grid-cols-4">
          <motion.span aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} className="absolute left-0 right-0 top-[22px] hidden h-px origin-left md:block" style={{ background: 'linear-gradient(90deg, var(--e-line), var(--e-acc))' }} />
          {steps.map((s, j) => (
            <motion.li key={s.n} {...reveal(j * 0.1)} className="relative" style={{ marginTop: 0 }}>
              <span className="relative z-10 grid size-11 place-items-center rounded-full border font-mono text-[12px]" style={{ background: 'var(--e-bg)', borderColor: j === 2 ? 'var(--e-acc)' : 'var(--e-line)', color: j === 2 ? 'var(--e-acc)' : 'var(--e-ink2)' }}>{j + 1}</span>
              <a href={s.href} target={s.ext ? '_blank' : undefined} rel={s.ext ? 'noopener' : undefined} className="group mt-6 flex h-[calc(100%-68px)] flex-col rounded-[24px] border p-6 transition-transform duration-500 ease-out-expo hover:-translate-y-1.5" style={{ borderColor: 'var(--e-line)', background: j === 2 ? 'var(--e-ink)' : 'var(--e-card)', color: j === 2 ? 'var(--e-bg)' : undefined }}>
                <span className={eyebrow} style={{ opacity: 0.6 }}>{s.n}</span>
                <span className="mt-4 block text-[24px] leading-tight" style={PF}>{s.t}</span>
                <span className="mt-3 block text-[14.5px] leading-relaxed opacity-75">{s.d}</span>
                <span className="mt-auto block pt-8 text-[26px] font-medium tracking-[-0.03em]">{s.p}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-[14.5px] font-medium">{s.cta}<ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
              </a>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Mentoria() {
  const m = mentoria()
  const [open, setOpen] = useState(0)
  const passos: [string, string][] = [
    ['Diagnóstico do funil', 'Logo no começo, você faz o diagnóstico do escritório com os números dos últimos 90 dias.'],
    ['Encontros no ponto que trava', 'Os encontros são montados a partir do diagnóstico da turma: falta de contato, consulta, proposta ou fechamento.'],
    ['Tarefa e retorno', 'Toda semana você aplica no escritório, recebe retorno e acompanha os números até o contrato assinado.'],
  ]
  return (
    <section id="mentoria" aria-labelledby="h-men" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-[1240px] overflow-hidden rounded-[36px]" style={{ background: 'radial-gradient(120% 90% at 85% 0%, #4A2433, #1A0F14 60%)', color: '#F6ECE6' }}>
        <div className="grid gap-12 p-8 md:p-14 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <motion.p {...reveal()} className={eyebrow} style={{ color: 'rgba(246,236,230,.55)' }}>{m.tag}</motion.p>
            <motion.h2 {...reveal(0.05)} id="h-men" className="mt-5 text-[clamp(38px,4.8vw,68px)] leading-[1]" style={PF}>{m.n}</motion.h2>
            <motion.p {...reveal(0.08)} className="mt-6 max-w-[50ch] text-[17px] leading-relaxed text-[#F6ECE6]/75">{m.d}</motion.p>
            <ol className="mt-10 grid gap-2">
              {passos.map(([t, d], j) => (
                <li key={t}>
                  <button type="button" onClick={() => setOpen(j)} aria-expanded={open === j} className="w-full rounded-[18px] border border-white/10 px-5 py-4 text-left transition-colors hover:bg-white/[.04]" style={{ background: open === j ? 'rgba(255,255,255,.06)' : undefined }}>
                    <span className="flex items-center gap-4"><span className="font-mono text-[12px] text-[#E8B9A6]">0{j + 1}</span><span className="text-[17px] font-medium">{t}</span></span>
                    <AnimatePresence initial={false}>{open === j && <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="block overflow-hidden"><span className="block pl-9 pt-2 text-[15px] leading-relaxed text-[#F6ECE6]/70">{d}</span></motion.span>}</AnimatePresence>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <motion.aside {...reveal(0.1)} className="flex flex-col rounded-[28px] bg-[#F6ECE6] p-7 text-[#2A1A1E] md:p-9">
            <p className={eyebrow} style={{ color: 'rgba(42,26,30,.5)' }}>O que você recebe</p>
            <ul className="mt-5 grid gap-3">{m.pts.map((t, j) => <motion.li key={t} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + j * 0.06 }} className="flex items-start gap-3 text-[15px] leading-snug"><Check className="mt-0.5 size-4 shrink-0 text-[#9A4A5E]" />{t}</motion.li>)}</ul>
            <div className="mt-8 border-t border-[#2A1A1E]/10 pt-6">
              <p className="text-[40px] font-medium leading-none tracking-[-0.04em]">{m.preco}</p>
              <p className="mt-2 text-[14px] text-[#2A1A1E]/65">{m.cond}</p>
            </div>
            <a href={m.href} {...ext} className="mt-7 inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-[#2A1A1E] text-[15.5px] font-medium text-[#F6ECE6] transition hover:bg-[#3A2329]">{m.cta}<ArrowUpRight className="size-4" /></a>
            <p className="mt-4 flex items-center justify-center gap-2 text-[13px] text-[#2A1A1E]/60"><ShieldCheck className="size-4" />{m.nota}</p>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}

function CaixaForte() {
  const planos = caixaForte()
  const [hi, setHi] = useState(1)
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 40%'] })
  const w = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section id="caixa-forte" aria-labelledby="h-cf" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <motion.p {...reveal()} className={eyebrow} style={{ color: 'var(--e-ink2)' }}>Comunidade · abre em 18/01/2027</motion.p>
            <motion.h2 {...reveal(0.05)} id="h-cf" className="mt-4 text-[clamp(36px,4.6vw,64px)] leading-[1.02]" style={PF}>Caixa Forte: um ano de gestão, um mês de cada vez.</motion.h2>
          </div>
          <motion.p {...reveal(0.08)} className="max-w-[52ch] text-[17px] leading-relaxed" style={{ color: 'var(--e-ink2)' }}>Cada mês tem um tema. Na semana 1 tem aula, na 2 vocês aplicam juntos, na 3 tem clínica de casos e na 4 você lança os números e ajusta a rota, ao lado de advogados na mesma fase.</motion.p>
        </div>
        <div ref={ref} className="relative mt-14">
          <div className="absolute left-0 right-0 top-0 h-px" style={{ background: 'var(--e-line)' }} />
          <motion.div className="absolute left-0 top-0 h-px" style={{ width: w, background: 'var(--e-acc)' }} />
          <ol className="grid grid-cols-2 gap-x-3 sm:grid-cols-3 lg:grid-cols-6" onMouseLeave={() => setHi(1)}>
            {CF_TEMAS.map(([mes, t, d], j) => (
              <li key={mes} onMouseEnter={() => setHi(j)} className="relative cursor-default border-b py-5 pr-2 transition-colors" style={{ borderColor: 'var(--e-line)' }}>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: hi === j ? 'var(--e-acc)' : 'var(--e-ink2)' }}>{mes}</span>
                <span className="mt-2 block text-[16px] font-medium leading-tight" style={{ color: 'var(--e-ink)' }}>{t}</span>
                <AnimatePresence>{hi === j && <motion.span initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: EASE }} className="block overflow-hidden"><span className="block pt-2 text-[13.5px] leading-snug" style={{ color: 'var(--e-ink2)' }}>{d}</span></motion.span>}</AnimatePresence>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[13px]" style={{ color: 'var(--e-ink2)' }}>É o roteiro planejado: os temas e a ordem podem mudar ao longo do ano.</p>
        </div>
        <div className="mt-14 grid gap-3 md:grid-cols-3">
          {planos.map((p, j) => <Plano key={p.id} o={p} feat={j === 0} i={j} />)}
        </div>
      </div>
    </section>
  )
}

function Plano({ o, feat, i }: { o: Oferta; feat?: boolean; i: number }) {
  return (
    <motion.a {...reveal(i * 0.06)} href={o.href} {...ext} className="group flex flex-col rounded-[26px] border p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1" style={{ borderColor: feat ? 'var(--e-acc)' : 'var(--e-line)', background: 'var(--e-card)', boxShadow: feat ? '0 0 0 1px var(--e-acc)' : undefined }}>
      <span className="text-[12.5px] font-medium" style={{ color: feat ? 'var(--e-acc)' : 'var(--e-ink2)' }}>{o.tag}</span>
      <span className="mt-2 block text-[21px] font-medium leading-tight tracking-[-0.015em]">{o.n}</span>
      <span className="mt-2 block text-[14.5px] leading-relaxed" style={{ color: 'var(--e-ink2)' }}>{o.d}</span>
      <span className="mt-6 block text-[36px] font-medium leading-none tracking-[-0.04em]">{o.preco}</span>
      <span className="mt-2 block text-[13.5px]" style={{ color: 'var(--e-ink2)' }}>{o.cond}</span>
      <span className="mt-6 grid gap-2 border-t pt-5" style={{ borderColor: 'var(--e-line)' }}>{o.pts.map(t => <span key={t} className="flex items-start gap-2.5 text-[14px] leading-snug"><Check className="mt-0.5 size-4 shrink-0" style={{ color: 'var(--e-acc)' }} />{t}</span>)}</span>
      <span className="mt-auto inline-flex items-center gap-2 pt-7 text-[15px] font-medium">{o.cta}<ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
    </motion.a>
  )
}

function Cursos() {
  return (
    <section id="cursos" aria-labelledby="h-cur" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-[1240px]">
        <motion.p {...reveal()} className={eyebrow} style={{ color: 'var(--e-ink2)' }}>Para começar hoje</motion.p>
        <motion.h2 {...reveal(0.05)} id="h-cur" className="mt-4 max-w-[20ch] text-[clamp(32px,3.8vw,52px)] leading-[1.04]" style={PF}>Grátis e cursos rápidos.</motion.h2>
        <div className="mt-12 grid gap-3 md:grid-cols-3">{cursos.map((c, j) => <Plano key={c.id} o={c} i={j} />)}</div>
      </div>
    </section>
  )
}

function ParaQuem() {
  const col = (t: string, items: string[], dark: boolean) => (
    <motion.div {...reveal(dark ? 0.06 : 0)} className="rounded-[28px] p-8 md:p-10" style={{ background: dark ? 'var(--e-ink)' : 'var(--e-card)', color: dark ? 'var(--e-bg)' : 'var(--e-ink)' }}>
      <h3 className="text-[28px] leading-tight" style={PF}>{t}</h3>
      <ul className="mt-6 grid gap-3">{items.map(x => <li key={x} className="flex items-start gap-3 text-[15.5px] leading-relaxed"><Check className="mt-1 size-4 shrink-0" style={{ color: dark ? 'var(--e-bg)' : 'var(--e-acc)' }} />{x}</li>)}</ul>
    </motion.div>
  )
  return (
    <section aria-labelledby="h-pq" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-[1240px]">
        <motion.h2 {...reveal()} id="h-pq" className="max-w-[20ch] text-[clamp(32px,3.8vw,52px)] leading-[1.04]" style={PF}>Mentoria ou Caixa Forte?</motion.h2>
        <div className="mt-10 grid gap-3 md:grid-cols-2">
          {col('A mentoria é para você se…', ['o escritório trava em algum ponto: falta contato, o cliente some depois da consulta ou a proposta não fecha;', 'você quer resolver isso agora, com a Ellen de perto, em turma pequena;', 'você prefere um caminho com começo, meio e fim: 12 semanas, com tarefa e retorno.'], true)}
          {col('Prefira a Caixa Forte se…', ['o caminho do cliente já anda e você quer cuidar da gestão do escritório o ano inteiro;', 'quer um tema por mês, no seu ritmo, com encontro ao vivo toda semana;', 'quer acompanhar os números do escritório ao lado de quem vive a mesma fase.'], false)}
        </div>
      </div>
    </section>
  )
}

function QuemEnsina() {
  return (
    <section aria-labelledby="h-sobre" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[32px] md:grid-cols-[1.05fr_.95fr]" style={{ background: 'var(--e-card)' }}>
        <div className="relative min-h-[380px] overflow-hidden">
          <motion.img initial={{ scale: 1.12 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }} src="assets/img/ed-laptop-m.webp" srcSet="assets/img/ed-laptop-m.webp 1000w, assets/img/ed-laptop.webp 2000w" sizes="(min-width: 768px) 50vw, 100vw" alt="Ellen Conrado trabalhando no notebook" loading="lazy" className="absolute inset-0 size-full object-cover" style={{ objectPosition: '45% 45%' }} />
        </div>
        <div className="flex flex-col p-8 md:p-14">
          <p className={eyebrow} style={{ color: 'var(--e-ink2)' }}>Quem ensina</p>
          <h2 id="h-sobre" className="mt-5 text-[clamp(40px,4.4vw,60px)] leading-none" style={PF}>Ellen Conrado</h2>
          <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed">Advogada, aprendeu na prática a organizar o caminho do cliente, do primeiro contato ao contrato. Hoje divide esse caminho com advogados que estão começando, em palestras, cursos, na mentoria e na comunidade Caixa Forte.</p>
          <ul className="mt-8 grid gap-3 text-[15.5px]">
            {['Pós-graduada em Direito de Família', 'Pós-graduada em Direito Imobiliário', 'Pós-graduada em Gestão de Escritório', 'Pós-graduada em Psicanálise', 'Criadora do 7Box'].map((t, j) => <motion.li key={t} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: j * 0.07 }} className="flex items-center gap-3 border-b pb-3" style={{ borderColor: 'var(--e-line)' }}><Check className="size-4 shrink-0" style={{ color: 'var(--e-acc)' }} />{t}</motion.li>)}
          </ul>
          <a href={EC} {...ext} className="mt-10 inline-flex h-12 w-fit items-center gap-2 rounded-full px-6 text-[15px] font-medium" style={{ background: 'var(--e-ink)', color: 'var(--e-bg)' }}>Ir para ellenconrado.com<ArrowUpRight className="size-4" /></a>
        </div>
      </div>
    </section>
  )
}

export function EducacaoPage() {
  return (
    <div className="ed-scope" style={{ background: 'var(--e-bg)', color: 'var(--e-ink)' }}>
      <Hero />
      <Escada />
      <Mentoria />
      <CaixaForte />
      <Cursos />
      <ParaQuem />
      <QuemEnsina />
      <div className="bg-bg text-ink"><Faq group="educacao" k="Educação · perguntas" title={<>Antes de <span className="serif text-acc">começar.</span></>} /><OtherFronts current="ed" /></div>
    </div>
  )
}
