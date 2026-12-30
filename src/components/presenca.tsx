import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { ArrowRight, Briefcase, Check, Clock, Globe, Home as HomeIcon, ImageOff, Lock, MapPin, MessageCircle, MoveHorizontal, Navigation, Phone, Scale, ScrollText, Search, Tag, Users, X, Image as ImageIcon } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'

const rm = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/* ───────── O que a gente arruma: a mesma ficha, antes e depois, arrumada item por item ───────── */
const FIX: { I: typeof Tag; t: string; a: string; d: string }[] = [
  { I: Tag, t: 'Nome e categoria', a: '“Advogado”, sem especialidade', d: 'O nome real e a área que as pessoas pesquisam' },
  { I: ImageIcon, t: 'Fotos de verdade', a: 'Nenhuma foto', d: 'Fachada, recepção e equipe' },
  { I: Clock, t: 'Horário e endereço', a: 'Horário não informado', d: 'Os mesmos dados do site, sempre certos' },
  { I: MessageCircle, t: 'Botões de contato', a: 'Só um telefone', d: 'Ligar, rotas, site e WhatsApp' },
  { I: Globe, t: 'Ligada ao seu site', a: 'Sem site', d: 'A ficha leva ao site e o site leva ao WhatsApp' },
]
// troca suave de uma parte da ficha: a versão nova entra com um brilho passando
function Parte({ on, k, a, b, className = '' }: { on: boolean; k: string; a: React.ReactNode; b: React.ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={k + (on ? '1' : '0')} initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -4, filter: 'blur(4px)' }} transition={{ duration: 0.35, ease: EASE }}>{on ? b : a}</motion.div>
      </AnimatePresence>
      {on && <motion.span key={k + 'sw'} aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1/2" style={{ background: 'linear-gradient(100deg, transparent, rgba(185,163,255,.28), transparent)' }} initial={{ left: '-50%' }} animate={{ left: '120%' }} transition={{ duration: 0.9, ease: 'easeOut' }} />}
    </div>
  )
}
export function Arrumacao() {
  const [n, setN] = useState(0), [pin, setPin] = useState(false)
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { margin: '-20%' })
  useEffect(() => {
    if (pin || !inView) return
    if (rm()) { setN(5); return }
    const t = setTimeout(() => setN(x => (x >= 5 ? 0 : x + 1)), n === 0 ? 900 : n >= 5 ? 4200 : 1500)
    return () => clearTimeout(t)
  }, [n, pin, inView])
  const pct = Math.round(30 + n * 14)
  const ok = (j: number) => n > j
  return (
    <Section id="anatomia" label="O que a gente arruma" tone="claro">
      <div ref={view} className="grid gap-12 lg:grid-cols-[1fr_minmax(0,460px)] lg:items-center lg:gap-20">
        <div>
          <SH className="md:grid-cols-1" k="O que a gente arruma" title={<>Da ficha esquecida <span className="serif text-acc">à ficha completa.</span></>} lead="A mesma ficha do Google, antes e depois. Cada linha é uma coisa que a Seven arruma, e a ficha muda na hora." />
          <ol className="mt-9 grid gap-1.5" onMouseLeave={() => setPin(false)}>
            {FIX.map(({ I, t, a, d }, j) => (
              <li key={t}>
                <button type="button" onMouseEnter={() => { setPin(true); setN(j + 1) }} onFocus={() => { setPin(true); setN(j + 1) }} onClick={() => { setPin(true); setN(j + 1) }}
                  className={`grid w-full grid-cols-[40px_1fr] items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-colors duration-300 ${n === j + 1 ? 'border-line2 bg-card' : 'border-transparent hover:border-line'}`}>
                  <span className={`grid size-10 place-items-center rounded-full border transition-all duration-500 ${ok(j) ? 'border-acc bg-acc text-white' : 'border-line2 text-mut'}`}>{ok(j) ? <Check className="size-[18px]" strokeWidth={2.6} /> : <I className="size-[17px]" />}</span>
                  <span className="min-w-0">
                    <span className="block text-[16.5px] font-medium text-ink">{t}</span>
                    <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[14px] leading-snug">
                      <span className={`transition-all duration-500 ${ok(j) ? 'text-mut line-through decoration-mut/60' : 'text-ink2'}`}>{a}</span>
                      <ArrowRight className={`size-3.5 shrink-0 transition-colors duration-500 ${ok(j) ? 'text-acc' : 'text-mut/50'}`} />
                      <span className={`transition-colors duration-500 ${ok(j) ? 'text-ink' : 'text-mut/70'}`}>{d}</span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <motion.div {...reveal(0.08)} className="relative">
          <div className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-[30px] border border-white/10 bg-[#121022] p-4 text-white shadow-[0_40px_90px_-40px_rgba(0,0,0,.85)]">
            {/* quanto da ficha está completo */}
            <div className="flex items-center justify-between px-1 text-[12.5px]"><span className="text-white/55">Ficha completa</span><span className="font-medium tabular-nums text-white">{pct}%</span></div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, #7C5CFF, #C4B2FF)' }} animate={{ width: `${pct}%` }} transition={{ duration: 0.7, ease: EASE }} /></div>
            <Parte className="mt-4" on={ok(1)} k="fotos"
              a={<div className="grid h-[150px] place-items-center rounded-xl border border-dashed border-white/15 bg-white/[.03] text-white/40"><span className="grid justify-items-center gap-1.5 text-[12.5px]"><ImageOff className="size-5" />Nenhuma foto</span></div>}
              b={<div className="grid h-[150px] grid-cols-[1.4fr_1fr] grid-rows-2 gap-1.5">
                {[['Fachada', 'linear-gradient(160deg,#4B3A8C,#231A4E 60%,#120E28)', 'row-span-2'], ['Recepção', 'linear-gradient(150deg,#6E58C9,#2E236A)', ''], ['Equipe', 'linear-gradient(150deg,#8E7AE0,#3C2F86)', '']].map(([t, bg, c]) => (
                  <span key={t} className={`relative overflow-hidden rounded-xl ${c}`} style={{ background: bg }}><span className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px)', backgroundSize: '100% 9px' }} /><span className="absolute bottom-1.5 left-2 text-[10.5px] text-white/80">{t}</span></span>
                ))}
              </div>} />
            <Parte className="mt-3 px-1" on={ok(0)} k="nome"
              a={<><p className="text-[17px] font-medium text-white/70">seu escritorio adv</p><p className="text-[13px] text-white/40">Advogado</p></>}
              b={<><p className="text-[18px] font-medium">Seu Escritório Advocacia</p><p className="text-[13px] text-[#C4B2FF]">Advogada de família e inventário</p></>} />
            <Parte className="mt-3 px-1" on={ok(2)} k="hora"
              a={<div className="grid gap-1.5 text-[13px]"><span className="flex items-center gap-2 text-[#F2B96B]"><Clock className="size-3.5" />Horário não informado</span><span className="flex items-center gap-2 text-white/45"><MapPin className="size-3.5" />Endereço sem número</span></div>}
              b={<div className="grid gap-1.5 text-[13px]"><span className="flex items-center gap-2"><Clock className="size-3.5 text-[#5FD39A]" /><span className="text-[#5FD39A]">Aberto agora</span><span className="text-white/55">fecha às 18h</span></span><span className="flex items-center gap-2 text-white/75"><MapPin className="size-3.5 text-[#B9A3FF]" />Rua do Escritório, 100, Centro</span></div>} />
            <Parte className="mt-4" on={ok(3)} k="botoes"
              a={<div className="flex gap-2"><span className="flex h-10 items-center gap-1.5 rounded-full border border-white/15 px-4 text-[12.5px] text-white/60"><Phone className="size-3.5" />Ligar</span></div>}
              b={<div className="grid grid-cols-4 gap-1.5">{[[Phone, 'Ligar'], [Navigation, 'Rotas'], [Globe, 'Site'], [MessageCircle, 'WhatsApp']].map(([Ic, t], k) => { const C = Ic as typeof Phone; return <span key={t as string} className={`grid h-14 place-items-center gap-0.5 rounded-2xl py-1.5 text-[11px] ${k === 3 ? 'bg-[#7C5CFF] text-white' : 'bg-white/[.06] text-white/85'}`}><C className="size-4" />{t as string}</span> })}</div>} />
            <Parte className="mt-3" on={ok(4)} k="site"
              a={<div className="flex h-11 items-center gap-2 rounded-xl border border-dashed border-white/15 px-3 text-[12.5px] text-white/40"><Globe className="size-3.5" />Adicionar site</div>}
              b={<div className="flex h-11 items-center gap-2 rounded-xl bg-white/[.05] px-3 text-[13px]"><Globe className="size-3.5 text-[#B9A3FF]" /><span className="flex-1 text-white/85">seuescritorio.com.br</span><ArrowRight className="size-3.5 text-white/50" /></div>} />
          </div>
          <p className="mt-3 text-center text-[12px] text-mut">Ilustração de uma ficha, com nome fictício. Passe o mouse na lista para ver cada item.</p>
        </motion.div>
      </div>
    </Section>
  )
}

/* ───────── Uma página para cada área: painéis que abrem um de cada vez ───────── */
const AREAS_P = [
  { t: 'Família', I: Users, q: 'advogada de família perto de mim', url: 'familia', h: 'Separação, guarda e pensão, explicadas com calma.', faq: ['Como funciona a guarda compartilhada?', 'O que entra no cálculo da pensão?'], msg: 'Olá! Vi a página de Família e queria conversar sobre a guarda do meu filho.', tint: '#7C5CFF' },
  { t: 'Herança', I: ScrollText, q: 'advogado de inventário perto de mim', url: 'inventario', h: 'Inventário e herança, passo a passo.', faq: ['Inventário em cartório ou na Justiça?', 'Quais documentos separar?'], msg: 'Olá! Vi a página de Herança e queria entender o inventário do meu pai.', tint: '#B07CFF' },
  { t: 'Imóveis', I: HomeIcon, q: 'advogado imobiliário perto de mim', url: 'imoveis', h: 'Compra, venda e regularização sem susto.', faq: ['O que conferir antes do sinal?', 'Como regularizar um imóvel?'], msg: 'Olá! Vi a página de Imóveis e queria ajuda com um contrato de compra.', tint: '#5C7CFF' },
  { t: 'Trabalhista', I: Briefcase, q: 'advogado trabalhista perto de mim', url: 'trabalhista', h: 'Direitos de quem trabalha, com clareza.', faq: ['O que conferir na rescisão?', 'Quanto tempo tenho para reclamar?'], msg: 'Olá! Vi a página Trabalhista e queria tirar uma dúvida sobre a rescisão.', tint: '#8C6CF0' },
]
function Painel({ x, on }: { x: typeof AREAS_P[number]; on: boolean }) {
  return (
    <div className="relative h-full overflow-hidden rounded-[26px] border border-white/10 text-white" style={{ background: `radial-gradient(120% 90% at 100% 0%, ${x.tint}33, transparent 60%), #120F22` }}>
      {/* fechado: o nome da área na vertical */}
      <motion.div animate={{ opacity: on ? 0 : 1 }} transition={{ duration: 0.25 }} className="pointer-events-none absolute inset-0 hidden flex-col items-center justify-between py-6 lg:flex">
        <Search className="size-4 text-white/30" />
        <span className="text-[22px] font-medium tracking-[-0.02em] text-white/80 [writing-mode:vertical-rl] rotate-180">{x.t}</span>
        <x.I className="size-5 text-white/45" />
      </motion.div>
      {/* aberto: a página da área e, ao lado, o caminho da pessoa: achou no Google, chamou no WhatsApp */}
      <motion.div animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.35, delay: on ? 0.18 : 0 }} className={`grid h-full min-w-[320px] gap-6 p-6 md:p-7 lg:min-w-[640px] lg:grid-cols-[1.15fr_.85fr] ${on ? '' : 'pointer-events-none'}`}>
        <div className="flex min-w-0 flex-col">
          <span className="flex items-center gap-1.5 text-[12px] text-white/45"><Lock className="size-3" />seuescritorio.adv.br/<span className="text-white/80">{x.url}</span></span>
          <span className="mt-4 flex items-center gap-2 text-[12.5px] text-[#C4B2FF]"><x.I className="size-4" />{x.t}</span>
          <p className="mt-2 max-w-[18ch] text-[clamp(24px,2.3vw,32px)] font-medium leading-[1.06] tracking-[-0.03em]">{x.h}</p>
          <div className="mt-auto grid gap-1.5 pt-6">{x.faq.map(f => <span key={f} className="flex items-center justify-between rounded-xl border border-white/[.08] bg-white/[.03] px-3 py-2.5 text-[13px] text-white/80">{f}<span className="text-white/40">+</span></span>)}</div>
          <span className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-[#25D366] px-4 py-2.5 text-[13px] font-medium text-[#05210F]"><MessageCircle className="size-4" />Falar no WhatsApp</span>
        </div>
        <div className="relative hidden flex-col justify-between lg:flex">
          <span aria-hidden="true" className="absolute bottom-[86px] left-6 top-[104px] w-px border-l border-dashed border-white/15" />
          <div className="rounded-2xl bg-[#F4F2FA] p-3.5 text-[#1B1A24] shadow-[0_18px_40px_-20px_rgba(0,0,0,.7)]">
            <span className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11.5px] text-[#3A3850] shadow-[0_1px_3px_rgba(0,0,0,.12)]"><Search className="size-3 text-[#5F5D72]" /><span className="truncate">{x.q}</span></span>
            <p className="mt-3 truncate text-[10.5px] text-[#5F5D72]">seuescritorio.adv.br › {x.url}</p>
            <p className="mt-0.5 text-[13.5px] font-medium leading-snug text-[#3B2BB0]">{x.h}</p>
          </div>
          <div className="relative ml-auto max-w-[94%] rounded-[14px] rounded-br-[4px] bg-[#005C4B] px-3 py-2 text-[12.5px] leading-snug text-[#E9EDEF] shadow-[0_18px_40px_-20px_rgba(0,0,0,.7)]">
            {x.msg}
            <span className="mt-1 block text-right text-[10px] text-white/50">agora</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
export function AreasPaginas() {
  const [i, setI] = useState(0), [pin, setPin] = useState(false)
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { margin: '-15%' })
  useEffect(() => {
    if (pin || !inView || rm()) return
    const t = setTimeout(() => setI(x => (x + 1) % AREAS_P.length), 4200)
    return () => clearTimeout(t)
  }, [i, pin, inView])
  return (
    <Section id="paginas" label="Uma página para cada área">
      <SH k="Site por área de atuação" title={<>Uma página para cada área. <span className="serif text-acc">Cada busca cai na certa.</span></>} lead="Quem pesquisa inventário cai na página de inventário, não na página inicial. A pessoa entende o caminho e chama você no WhatsApp já falando do assunto dela." />
      <div ref={view} onMouseLeave={() => setPin(false)} className="mt-12 grid gap-2 lg:flex lg:h-[460px]">
        {AREAS_P.map((x, j) => (
          <motion.button key={x.t} type="button" aria-expanded={i === j} aria-label={`Página de ${x.t}`} onMouseEnter={() => { setPin(true); setI(j) }} onFocus={() => { setPin(true); setI(j) }} onClick={() => { setPin(true); setI(j) }}
            layout transition={{ layout: { duration: 0.6, ease: EASE } }} style={{ flexGrow: i === j ? 4 : 1, flexBasis: 0 }}
            className={`relative min-w-0 text-left ${i === j ? 'h-[420px] lg:h-auto' : 'h-[64px] lg:h-auto'}`}>
            <Painel x={x} on={i === j} />
            {i !== j && <span className="pointer-events-none absolute inset-0 flex items-center gap-3 px-5 text-[16px] font-medium text-white/85 lg:hidden"><x.I className="size-4 text-white/50" />{x.t}</span>}
          </motion.button>
        ))}
      </div>
      <p className="mt-3 text-[12.5px] text-mut">Exemplo ilustrativo, com nomes fictícios.</p>
    </Section>
  )
}

/* ───────── Identidade visual: arraste para comparar ───────── */
// Do lado com identidade, um escritório fictício com marca de verdade: monograma, cores, tipografia,
// e tudo aplicado no site, no cartão, no WhatsApp e no Google. Do outro lado, o mesmo conteúdo sem cuidado.
export const BR = { ink: '#0F2A25', paper: '#F6F0E4', brass: '#C6A15B', sage: '#8FA89A', deep: '#173C35' }
export function Mono({ s = 40, line = BR.brass, fill = 'transparent', draw = false }: { s?: number; line?: string; fill?: string; draw?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" width={s} height={s} aria-hidden="true" className="shrink-0">
      <motion.path d="M8 36 V18 A12 12 0 0 1 32 18 V36 Z" fill={fill} stroke={line} strokeWidth="1.6" initial={draw ? { pathLength: 0 } : false} whileInView={draw ? { pathLength: 1 } : undefined} viewport={{ once: true }} transition={{ duration: 1.4, ease: 'easeInOut' }} />
      <text x="20" y="31" textAnchor="middle" fontFamily="Fraunces Variable, Georgia, serif" fontStyle="italic" fontSize="19" fill={line}>P</text>
      <path d="M12 36 H28" stroke={line} strokeWidth="1.2" />
    </svg>
  )
}
function Peca({ com }: { com: boolean }) {
  const sans = com ? undefined : 'Arial, Helvetica, sans-serif'
  const box = (extra = '') => `overflow-hidden rounded-2xl ${extra}`
  return (
    <div className="absolute inset-0 grid gap-3 p-4 pb-9 md:grid-cols-[1.55fr_1fr] md:grid-rows-[1fr_auto] md:p-6 md:pb-9" style={{ background: com ? 'radial-gradient(70% 60% at 82% 8%, rgba(198,161,91,.28), transparent 60%), radial-gradient(120% 100% at 10% 0%, #24584C 0%, #123A32 45%, #081A16 85%)' : 'repeating-linear-gradient(0deg, rgba(0,0,0,.035) 0 1px, transparent 1px 28px), repeating-linear-gradient(90deg, rgba(0,0,0,.035) 0 1px, transparent 1px 28px), #E6E6EA', fontFamily: sans }}>
      {com && <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-16 opacity-[.09]"><Mono s={420} line={BR.brass} /></span>}
      {com && <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.18] mix-blend-overlay" style={{ backgroundImage: 'repeating-linear-gradient(115deg, rgba(255,255,255,.06) 0 2px, transparent 2px 7px)' }} />}
      {/* o site */}
      <div className={box('relative flex flex-col p-5 md:row-span-1')} style={{ background: com ? BR.paper : '#FFFFFF', color: com ? BR.ink : '#4A4A52', border: com ? 'none' : '1px solid #D3D3D9' }}>
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2">{com ? <Mono s={28} line={BR.ink} /> : <span className="grid size-7 place-items-center rounded-full bg-[#DADADF] text-[10px] text-[#9A9AA3]">PA</span>}<span className={com ? 'text-[13px] font-medium tracking-[0.14em]' : 'text-[13px]'}>{com ? 'PRADO' : 'Prado Advocacia'}</span></span>
          <span className="hidden text-[11.5px] sm:block" style={{ opacity: 0.6 }}>{com ? 'Família   Herança   Contato' : 'Home | Quem somos | Contato'}</span>
        </div>
        <div className="mt-4 grid flex-1 items-center gap-4 sm:grid-cols-[1.3fr_1fr]">
          <div>
            {com
              ? <p className="text-[clamp(26px,3.3vw,44px)] leading-[1.02] tracking-[-0.02em]" style={{ fontFamily: 'var(--font-serif)' }}>Família e herança, com <span className="italic" style={{ color: '#9A7533' }}>cuidado</span> e estratégia.</p>
              : <p className="text-[clamp(22px,2.6vw,34px)] leading-[1.1]">Bem-vindo ao nosso site institucional</p>}
            <p className="mt-2 max-w-[34ch] text-[12.5px] leading-snug" style={{ opacity: 0.7 }}>{com ? 'Atendimento próximo, explicado sem juridiquês, do primeiro contato à solução.' : 'Somos um escritório comprometido com a excelência e a qualidade.'}</p>
            <span className="mt-4 inline-block rounded-full px-4 py-2 text-[12px] font-medium" style={com ? { background: BR.ink, color: BR.paper } : { background: '#2F6FDE', color: '#fff', borderRadius: 4 }}>{com ? 'Agendar uma conversa' : 'Clique aqui'}</span>
          </div>
          <div className="relative hidden h-full min-h-[150px] sm:block">
            {com ? (
              <div className="absolute inset-0 overflow-hidden rounded-t-full" style={{ background: `linear-gradient(170deg, ${BR.sage}, ${BR.deep} 75%)` }}>
                <svg viewBox="0 0 100 120" preserveAspectRatio="none" className="absolute inset-0 size-full opacity-35"><g fill="none" stroke={BR.paper} strokeWidth=".5">{[0, 1, 2, 3, 4, 5].map(k => <path key={k} d={`M${10 + k * 6} 120 V${60 - k * 2} A${40 - k * 6} ${40 - k * 6} 0 0 1 ${90 - k * 6} ${60 - k * 2} V120`} />)}</g></svg>
                <span className="absolute bottom-3 left-3"><Mono s={30} line={BR.paper} /></span>
              </div>
            ) : (
              <div className="absolute inset-0 grid place-items-center rounded-md bg-[#D3D3D9]"><Scale className="size-10 text-[#55555E]" /></div>
            )}
          </div>
        </div>
      </div>
      {/* coluna da direita: cartão, WhatsApp e Google */}
      <div className="grid content-start gap-3 md:row-span-2">
        <div className={box('relative flex h-[128px] flex-col justify-between p-4')} style={com ? { background: `linear-gradient(135deg, ${BR.deep}, ${BR.ink})`, color: BR.paper, boxShadow: '0 18px 40px -18px rgba(0,0,0,.6)', transform: 'perspective(900px) rotateX(3deg) rotateY(-5deg)' } : { background: '#F6F6F8', color: '#4A4A52', border: '1px solid #D3D3D9' }}>
          <div className="flex items-start justify-between">{com ? <Mono s={34} line={BR.brass} draw /> : <Scale className="size-6 text-[#6A6A72]" />}<span className="text-[10px]" style={{ opacity: 0.55, letterSpacing: com ? '0.18em' : 0 }}>{com ? 'ADVOCACIA' : 'advogada'}</span></div>
          <div><p className={com ? 'text-[17px]' : 'text-[14px]'} style={com ? { fontFamily: 'var(--font-serif)' } : undefined}>Helena Prado</p><p className="text-[10.5px]" style={{ opacity: 0.6 }}>OAB/UF 00.000</p></div>
        </div>
        <div className={box('flex items-center gap-3 p-3.5')} style={{ background: com ? 'rgba(246,240,228,.07)' : '#FFFFFF', border: `1px solid ${com ? 'rgba(198,161,91,.25)' : '#D3D3D9'}`, color: com ? BR.paper : '#4A4A52' }}>
          {com ? <span className="grid size-10 shrink-0 place-items-center rounded-full" style={{ background: BR.ink, boxShadow: `inset 0 0 0 1px ${BR.brass}` }}><Mono s={26} line={BR.brass} /></span> : <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#DADADF] text-[11px] text-[#9A9AA3]">PA</span>}
          <div className="min-w-0"><p className="truncate text-[13.5px] font-medium">Prado Advocacia</p><p className="truncate text-[11.5px]" style={{ opacity: 0.6 }}>{com ? 'Olá! Como podemos ajudar?' : 'Disponível'}</p></div>
        </div>
        <div className={box('p-3.5')} style={{ background: com ? 'rgba(246,240,228,.07)' : '#FFFFFF', border: `1px solid ${com ? 'rgba(198,161,91,.25)' : '#D3D3D9'}`, color: com ? BR.paper : '#4A4A52' }}>
          <div className="relative h-10 overflow-hidden rounded-lg" style={{ background: com ? `linear-gradient(100deg, ${BR.deep}, ${BR.sage})` : '#D3D3D9' }}>
            {com && <svg viewBox="0 0 200 40" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full opacity-40"><g fill="none" stroke={BR.paper} strokeWidth=".6">{[0, 1, 2, 3, 4, 5, 6, 7].map(k => <path key={k} d={`M${k * 28} 40 V26 A12 12 0 0 1 ${k * 28 + 24} 26 V40`} />)}</g></svg>}
          </div>
          <p className="mt-2 truncate text-[13px] font-medium">Prado Advocacia</p><p className="truncate text-[11.5px]" style={{ opacity: 0.6 }}>{com ? 'Advogada de família e herança' : 'Advogado'}</p>
        </div>
        {/* o papel timbrado */}
        <div className={box('hidden p-3.5 md:block')} style={{ background: com ? BR.paper : '#F6F6F8', color: com ? BR.ink : '#9A9AA3', border: com ? 'none' : '1px solid #D3D3D9' }}>
          <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: com ? 'rgba(15,42,37,.15)' : '#DADADF' }}>
            <span className="flex items-center gap-1.5">{com ? <Mono s={18} line={BR.ink} /> : null}<span className={com ? 'text-[9.5px] font-medium tracking-[0.18em]' : 'text-[11px]'}>{com ? 'PRADO ADVOCACIA' : 'PRADO ADVOCACIA LTDA'}</span></span>
            <span className="text-[8.5px]" style={{ opacity: 0.55 }}>{com ? 'Papel timbrado' : 'Documento'}</span>
          </div>
          <div className="mt-2 grid gap-1">{[92, 80, 86, 60].map((w, k) => <span key={k} className="h-1 rounded" style={{ width: `${w}%`, background: com ? 'rgba(15,42,37,.18)' : '#DADADF' }} />)}</div>
        </div>
      </div>
      {/* a marca em si: cores e letras */}
      <div className={box('flex flex-wrap items-center justify-between gap-4 px-5 py-4')} style={{ background: com ? 'rgba(246,240,228,.06)' : '#FFFFFF', border: `1px solid ${com ? 'rgba(198,161,91,.22)' : '#D3D3D9'}`, color: com ? BR.paper : '#4A4A52' }}>
        <div className="flex items-center gap-2">
          {(com ? [BR.ink, BR.deep, BR.sage, BR.brass, BR.paper] : ['#2F6FDE', '#3CB043', '#E53935', '#FFC107', '#9C27B0']).map(c => <span key={c} className="size-7 rounded-full" style={{ background: c, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.12)' }} />)}
          <span className="ml-2 text-[11.5px]" style={{ opacity: 0.6 }}>{com ? 'Paleta da marca' : 'Cores sem padrão'}</span>
        </div>
        <div className="flex items-baseline gap-3">
          <span className="text-[30px] leading-none" style={com ? { fontFamily: 'var(--font-serif)', fontStyle: 'italic' } : undefined}>Aa</span>
          <span className="text-[30px] leading-none">Aa</span>
          <span className="text-[11.5px]" style={{ opacity: 0.6 }}>{com ? 'Serifa nos títulos, sans no texto' : 'Uma fonte qualquer para tudo'}</span>
        </div>
      </div>
    </div>
  )
}
export function Identidade() {
  const [x, setX] = useState(50), [touched, setTouched] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const inView = useInView(box, { once: true, margin: '-25%' })
  useEffect(() => {
    if (!inView || touched || rm()) return
    const T = [[350, 30], [1300, 72], [2300, 46]].map(([ms, v]) => setTimeout(() => setX(v), ms))
    return () => T.forEach(clearTimeout)
  }, [inView, touched])
  const spring = { type: 'spring' as const, stiffness: touched ? 900 : 80, damping: touched ? 60 : 20 }
  return (
    <Section id="identidade" label="Identidade visual" tone="azul">
      <SH k="Identidade visual" title={<>Uma marca que se reconhece <span className="serif text-acc">de longe.</span></>} lead="Monograma, cores e letras pensados para o seu escritório e aplicados no site, no cartão, no WhatsApp e no Google. Arraste para comparar." />
      <motion.div {...reveal(0.06)} ref={box} className="relative mt-12 overflow-hidden rounded-[30px] border border-line" style={{ boxShadow: 'var(--shadow)' }}>
        <div className="relative h-[900px] md:h-[520px]">
          <Peca com={false} />
          <motion.div className="absolute inset-0" animate={{ clipPath: `inset(0 0 0 ${x}%)` }} transition={spring}><Peca com /></motion.div>
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-white/80" animate={{ left: `${x}%` }} transition={spring}>
            <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#15122B] shadow-[0_8px_24px_rgba(0,0,0,.4)]"><MoveHorizontal className="size-4" /></span>
          </motion.div>
          <span className="pointer-events-none absolute bottom-2 left-5 text-[12.5px] font-medium text-[#55555E]">Sem identidade</span>
          <span className="pointer-events-none absolute bottom-2 right-5 text-[12.5px] font-medium text-white/90 [text-shadow:0_1px_6px_rgba(0,0,0,.7)]">Com identidade</span>
          <input type="range" min={0} max={100} value={x} onChange={e => { setTouched(true); setX(Number(e.target.value)) }} aria-label="Comparar sem e com identidade visual" className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
        </div>
      </motion.div>
      <p className="mt-3 text-[12.5px] text-mut">Exemplo ilustrativo, com um escritório fictício. A identidade do seu escritório nasce das suas referências, das suas áreas e do seu público.</p>
    </Section>
  )
}

/* ───────── Regras da OAB: o selo e o que a Seven faz e nunca faz ───────── */
const FAZ = ['Conteúdo informativo e sóbrio, que explica antes de oferecer', 'Dados verdadeiros do escritório, iguais no Google, no site e no WhatsApp', 'Campanhas medidas por conversas, não por curtidas']
const NUNCA = ['Promessa de resultado', 'Valor de honorários em anúncio', 'Mensagem que pressiona a pessoa a contratar', 'Exposição de cliente ou de caso']
const SELO = 'PROVIMENTO 205/2021, CONSELHO FEDERAL DA OAB, '
export function OAB() {
  return (
    <Section id="oab" label="Regras da OAB">
      <motion.div {...reveal()} className="relative overflow-hidden rounded-[32px] border border-line bg-card" style={{ boxShadow: 'var(--shadow)' }}>
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(color-mix(in srgb, var(--ink) 5%, transparent) 1px, transparent 1px)', backgroundSize: '100% 34px', maskImage: 'linear-gradient(180deg, #000, transparent 70%)' }} />
        <div className="relative grid gap-8 p-8 md:grid-cols-[auto_1fr] md:items-center md:gap-12 md:p-12">
          <div className="relative mx-auto size-[168px] md:mx-0">
            <svg viewBox="-100 -100 200 200" className="absolute inset-0 size-full animate-[spin_40s_linear_infinite] motion-reduce:animate-none" aria-hidden="true">
              <defs><path id="selo" d="M 0,-78 A 78,78 0 1 1 -0.01,-78" /></defs>
              <circle r="95" fill="none" stroke="var(--line2)" />
              <circle r="62" fill="none" stroke="var(--line2)" />
              <text fontSize="10.5" fill="var(--ink2)" fontWeight="500"><textPath href="#selo" textLength="484" lengthAdjust="spacing">{SELO}</textPath></text>
            </svg>
            <span className="absolute inset-[26%] grid place-items-center rounded-full bg-acc text-white shadow-[0_14px_34px_-12px_var(--acc)]"><Scale className="size-9" strokeWidth={1.6} /></span>
          </div>
          <div>
            <p className="eyebrow">Publicidade da advocacia</p>
            <h2 className="mt-3 text-[clamp(28px,3.2vw,44px)] font-medium leading-[1.04] tracking-[-0.04em] text-ink">Dentro das regras, <span className="serif text-acc">do primeiro post ao anúncio.</span></h2>
            <p className="mt-4 max-w-[60ch] text-[16px] leading-relaxed text-ink2">Tudo o que a Seven faz para o seu escritório segue o Provimento 205/2021 do Conselho Federal da OAB. Você aparece para quem procura, sem expor a profissão.</p>
          </div>
        </div>
        <div className="relative grid border-t border-line md:grid-cols-2">
          <div className="p-8 md:p-10">
            <p className="text-[14px] font-medium text-ink">O que a Seven faz</p>
            <ul className="mt-4 grid gap-3">{FAZ.map(t => <li key={t} className="flex items-start gap-3 text-[15px] leading-snug text-ink"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-acc text-white"><Check className="size-3" strokeWidth={3} /></span>{t}</li>)}</ul>
          </div>
          <div className="border-t border-line p-8 md:border-l md:border-t-0 md:p-10">
            <p className="text-[14px] font-medium text-ink">O que a Seven nunca faz</p>
            <ul className="mt-4 grid gap-3">{NUNCA.map(t => <li key={t} className="flex items-start gap-3 text-[15px] leading-snug text-ink2"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-line2 text-mut"><X className="size-3" strokeWidth={3} /></span>{t}</li>)}</ul>
          </div>
        </div>
      </motion.div>
    </Section>
  )
}
