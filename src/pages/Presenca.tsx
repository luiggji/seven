import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useMotionValue, useScroll, useSpring } from 'motion/react'
import { ArrowDown, ArrowRight, Clock, DatabaseBackup, Globe, Image, Lock, MapPin, MessageCircle, MoveHorizontal, PenLine, RefreshCw, Search, Server, ShieldCheck, Tag } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Beam, Words } from '@/components/ui/fx'
import { AnimatedBeam } from '@/components/ui/beams'
import { OrcChamada } from '@/components/Orcamento'
import { Iphone } from '@/components/ui/magic'
import { SearchMap } from '@/components/visuals'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'
import { Precos } from '@/components/Shop'
import { href } from '@/lib/router'
import { PK, brl } from '@/data/catalog'

/* ───────── Herói: o caminho inteiro, da busca no celular até a conversa no WhatsApp ───────── */
const Q = 'advogada de família perto de mim'
// 0 digitando · 1 resultado · 2 a ficha sobe · 3 sinal até o site · 4 site aceso · 5 sinal até o WhatsApp · 6 mensagem
const TL = [0, 2300, 3300, 4300, 5100, 5900, 6700]
function Jornada() {
  const [st, setSt] = useState(0), [n, setN] = useState(0), [cyc, setCyc] = useState(0)
  const box = useRef<HTMLDivElement>(null), phone = useRef<HTMLDivElement>(null), site = useRef<HTMLDivElement>(null), wa = useRef<HTMLDivElement>(null)
  const inView = useInView(box)
  const rx = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 }), ry = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 })
  useEffect(() => {
    if (!inView) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(Q.length); setSt(6); return }
    setSt(0); setN(0)
    let i = 0
    const typ = setInterval(() => { i++; setN(i); if (i >= Q.length) clearInterval(typ) }, 60)
    const T = TL.slice(1).map((ms, j) => setTimeout(() => setSt(j + 1), ms))
    const loop = setTimeout(() => setCyc(c => c + 1), 11000)
    return () => { clearInterval(typ); T.forEach(clearTimeout); clearTimeout(loop) }
  }, [inView, cyc])
  return (
    <div className="[perspective:1300px]" onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); rx.set(((e.clientY - r.top) / r.height - 0.5) * -6); ry.set(((e.clientX - r.left) / r.width - 0.5) * 8) }} onPointerLeave={() => { rx.set(0); ry.set(0) }}>
      <motion.div ref={box} style={{ rotateX: rx, rotateY: ry }} className="relative mx-auto aspect-[4/5] w-full max-w-[680px] [transform-style:preserve-3d] sm:aspect-[5/4]">
        {/* o celular com a busca */}
        <div ref={phone} className="absolute left-[1%] top-[1%] w-[50%] sm:left-[3%] sm:w-[33%]" style={{ transform: 'translateZ(40px)' }}>
          <Iphone>
            <div className="flex size-full flex-col bg-[#0F0C1F] px-2.5 pt-9 text-white">
              <div className="flex items-center gap-1.5 rounded-full bg-white/[.08] px-2.5 py-1.5"><Search className="size-2.5 shrink-0 text-white/50" /><span className="truncate text-[8.5px] text-white/85">{Q.slice(0, n)}<span className="ml-px inline-block h-2 w-px animate-pulse bg-white/70 align-middle" /></span></div>
              <div className="relative mt-2 h-[30%] overflow-hidden rounded-xl bg-[#1B1636]">
                <span className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.06) 3px, transparent 3px), linear-gradient(90deg, rgba(255,255,255,.06) 3px, transparent 3px)', backgroundSize: '26px 22px' }} />
                <AnimatePresence>{st >= 1 && <motion.span key={'p' + cyc} initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 16 }} className="absolute left-[44%] top-[22%]"><MapPin className="size-5 drop-shadow" fill="#8B6CFF" stroke="#F1ECFF" strokeWidth={1.4} /></motion.span>}</AnimatePresence>
              </div>
              <div className="relative mt-2 grid gap-1.5">
                {[0, 1, 2].map(j => {
                  const me = j === 0
                  const pos = st >= 2 ? j : me ? 2 : j - 1
                  return (
                    <motion.div key={j} layout animate={{ y: 0, opacity: st >= 1 ? 1 : 0 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }} style={{ order: pos }}
                      className={`rounded-lg p-1.5 ${me ? 'border border-[#B9A3FF]/50 bg-[#241C4A]' : 'bg-white/[.05]'}`}>
                      {me ? (
                        <>
                          <span className="block text-[8.5px] font-medium">Seu escritório</span>
                          <span className="flex items-center gap-1 text-[7px] text-white/60"><span className="tracking-[-1px] text-[#F9DB5B]">★★★★★</span>Aberto agora</span>
                          <span className="mt-1 grid grid-cols-3 gap-1">{['Ligar', 'Site', 'WhatsApp'].map((t, k) => <span key={t} className={`rounded-full py-0.5 text-center text-[6.5px] ${k === 2 ? 'bg-[#7C5CFF]' : 'border border-white/15'} ${k === 1 && st >= 3 ? 'ring-1 ring-[#B9A3FF]' : ''}`}>{t}</span>)}</span>
                        </>
                      ) : (<><span className="block h-1.5 w-[60%] rounded bg-white/15" /><span className="mt-1 block h-1 w-[80%] rounded bg-white/[.08]" /></>)}
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </Iphone>
        </div>
        {/* o site */}
        <motion.div ref={site} animate={{ opacity: st >= 4 ? 1 : 0.35, scale: st >= 4 ? 1 : 0.96 }} transition={{ duration: 0.6, ease: EASE }} className="absolute right-[0%] top-[6%] w-[54%] overflow-hidden rounded-[16px] sm:right-[1%] sm:top-[4%] sm:w-[50%] border border-white/12 bg-[#141026] shadow-[0_30px_70px_-30px_rgba(0,0,0,.7)]" style={{ transform: 'translateZ(20px)' }}>
          <div className="flex items-center gap-1.5 border-b border-white/[.07] px-3 py-2"><span className="h-1.5 w-6 rounded-full bg-white/15" /><span className="ml-2 flex-1 truncate rounded-full bg-white/[.06] px-2 py-0.5 text-[8px] text-white/50">seuescritorio.adv.br/familia</span></div>
          <div className="p-3.5">
            <span className="block text-[8px] text-[#B9A3FF]">Direito de Família</span>
            <span className="mt-1 block text-[13px] font-medium leading-tight text-white">Separação, guarda e pensão, explicadas com calma.</span>
            <span className="mt-2 block h-1 w-[85%] rounded bg-white/10" /><span className="mt-1 block h-1 w-[70%] rounded bg-white/10" />
            <span className={`mt-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[8px] font-medium transition-colors duration-500 ${st >= 5 ? 'bg-[#25D366] text-[#05210F]' : 'bg-white/10 text-white/70'}`}><MessageCircle className="size-2.5" />Falar no WhatsApp</span>
          </div>
        </motion.div>
        {/* a conversa */}
        <motion.div ref={wa} animate={{ opacity: st >= 6 ? 1 : 0.35, y: st >= 6 ? 0 : 8 }} transition={{ duration: 0.6, ease: EASE }} className="absolute bottom-[2%] right-[0%] w-[62%] rounded-[16px] sm:bottom-[3%] sm:right-[6%] sm:w-[46%] border border-white/12 bg-[#0E1A14] p-3 shadow-[0_30px_70px_-30px_rgba(0,0,0,.7)]" style={{ transform: 'translateZ(50px)' }}>
          <div className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-full bg-[#25D366] text-[#05210F]"><MessageCircle className="size-3" /></span><span className="text-[10px] font-medium text-white">Nova conversa</span><span className="ml-auto text-[8.5px] text-white/45">agora</span></div>
          <AnimatePresence mode="wait">
            {st >= 6
              ? <motion.p key={'m' + cyc} initial={{ opacity: 0, y: 6, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="mt-2 rounded-xl rounded-tl-sm bg-[#1F3A2B] px-2.5 py-2 text-[10.5px] leading-snug text-white/90">Olá! Vi o seu site e queria marcar uma conversa sobre a guarda do meu filho.</motion.p>
              : <motion.span key="t" className="mt-2 inline-flex gap-1 rounded-xl bg-white/[.06] px-3 py-2.5" exit={{ opacity: 0 }}>{[0, 1, 2].map(k => <span key={k} className="size-1.5 animate-pulse rounded-full bg-white/40" style={{ animationDelay: `${k * 0.2}s` }} />)}</motion.span>}
          </AnimatePresence>
        </motion.div>
        <AnimatedBeam container={box} from={phone} to={site} fromSide="right" toSide="left" toDy={-10} duration={0.9} repeatDelay={11} c1="#8B6CFF" c2="#E6DCFF" width={2} dots={false} active={st >= 3 && st < 5} hot={st >= 3} rail={0.12} />
        <AnimatedBeam container={box} from={site} to={wa} fromSide="bottom" toSide="top" duration={0.9} repeatDelay={11} c1="#E6DCFF" c2="#25D366" width={2} dots={false} active={st >= 5 && st < 7} hot={st >= 5} rail={0.12} />
      </motion.div>
      <p className="mt-3 text-center text-[12px] text-white/40">Exemplo ilustrativo, com nomes fictícios.</p>
    </div>
  )
}

function Hero() {
  return (
    <section aria-labelledby="h-pr" className="relative isolate overflow-hidden pt-[72px]" style={{ background: 'radial-gradient(70% 80% at 75% 40%, #241A4D, #0E0C1A 65%)' }}>
      <span aria-hidden="true" className="eco-stars absolute inset-0 -z-10 opacity-60" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-50" style={{ backgroundImage: 'linear-gradient(rgba(185,163,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(185,163,255,.06) 1px, transparent 1px)', backgroundSize: '32px 32px', maskImage: 'radial-gradient(ellipse 55% 65% at 72% 45%, #000 20%, transparent 75%)' }} />
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-16 pt-6 md:px-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1fr_1.1fr] lg:items-center lg:pb-10">
        <div className="order-2 lg:order-1">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="tag text-white/45">Presença digital</motion.p>
          <h1 id="h-pr" className="mt-6 text-[clamp(44px,5.2vw,86px)] font-medium leading-[0.98] tracking-[-0.055em] text-white">
            <Words text="Antes de ligar, o cliente" className="block" delay={0.1} />
            <motion.span className="serif block text-[#B9A3FF]" initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}>pesquisa você.</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-8 max-w-[46ch] text-[18px] leading-relaxed text-white/65">Ficha no Google, página, site e identidade visual feitos juntos, para quem procura encontrar os dados certos e chegar até você pelo WhatsApp.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.75 }} className="mt-10 flex flex-wrap gap-3">
            <a href="#/presenca/pacotes" className="group inline-flex h-[54px] items-center gap-2 rounded-full bg-white px-6 text-[15.5px] font-medium text-[#0E0C1A] transition active:scale-[.98]">Ver os pacotes<ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" /></a>
            <a href={href('contato')} className="inline-flex h-[54px] items-center rounded-full border border-white/20 px-6 text-[15.5px] font-medium text-white transition hover:bg-white/10">Falar com a Seven</a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1.2, ease: EASE, delay: 0.15 }} className="order-1 lg:order-2"><Jornada /></motion.div>
      </div>
    </section>
  )
}

const CAMINHO: [typeof Search, string, string][] = [
  [Search, 'A pessoa pesquisa', 'Procura um advogado da sua área na cidade, ou pesquisa o seu nome antes de ligar.'],
  [MapPin, 'Encontra os dados certos', 'A ficha no Google mostra endereço, horário, telefone e o caminho até o seu site.'],
  [MessageCircle, 'Fala com você', 'A página leva direto ao seu WhatsApp. Sem formulário perdido, sem ligação sem resposta.'],
]
// os três passos numa trilha: a linha se preenche com a rolagem e cada passo acende quando ela chega
function Trilha() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const [p, setP] = useState(0)
  useEffect(() => scrollYProgress.on('change', v => setP(v)), [scrollYProgress])
  return (
    <ol ref={ref} className="relative mt-10 grid gap-2 pl-0">
      <span aria-hidden="true" className="absolute bottom-10 left-[29px] top-10 w-px bg-line2" />
      <motion.span aria-hidden="true" className="absolute left-[29px] top-10 w-px origin-top bg-acc" style={{ height: 'calc(100% - 80px)', scaleY: scrollYProgress }} />
      {CAMINHO.map(([I, t, d], j) => {
        const on = p >= j * 0.42
        return (
          <li key={t} className={`group relative flex gap-5 rounded-2xl p-3 transition-colors duration-500 ${on ? '' : 'opacity-55'}`}>
            <span className={`relative z-10 grid size-[58px] shrink-0 place-items-center rounded-full border transition-all duration-500 ${on ? 'border-acc/60 bg-card text-acc shadow-[0_0_0_6px_color-mix(in_srgb,var(--acc)_14%,transparent),0_0_30px_color-mix(in_srgb,var(--acc)_40%,transparent)]' : 'border-line bg-card text-mut'}`}><I className="size-[20px]" /></span>
            <span className="pt-2"><span className="block text-[18px] font-medium text-ink">{t}</span><span className="mt-1 block max-w-[40ch] text-[15px] leading-relaxed text-ink2">{d}</span></span>
          </li>
        )
      })}
    </ol>
  )
}
function Caminho() {
  return (
    <Section id="caminho" label="O caminho de quem procura">
      <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div>
          <SH className="md:grid-cols-1" k="O caminho de quem procura" title={<>Três passos entre a dúvida <span className="serif text-acc">e a sua conversa.</span></>} />
          <Trilha />
        </div>
        <motion.div {...reveal(0.1)} className="map-scope overflow-hidden rounded-[32px] border border-line" style={{ boxShadow: 'var(--shadow)' }}>
          <SearchMap className="h-[520px] w-full" />
        </motion.div>
      </div>
    </Section>
  )
}

// Anatomia de uma ficha completa: passar o mouse num item acende a parte da ficha
const PARTES: { k: string; I: typeof Tag; t: string; d: string }[] = [
  { k: 'nome', I: Tag, t: 'Nome e categoria certos', d: 'O nome real do escritório e a categoria que as pessoas pesquisam.' },
  { k: 'fotos', I: Image, t: 'Fotos de verdade', d: 'Fachada, recepção e equipe. Quem chega reconhece o lugar.' },
  { k: 'horario', I: Clock, t: 'Horário e endereço', d: 'Dados iguais aos do site, para o Google confiar na ficha.' },
  { k: 'botoes', I: MessageCircle, t: 'Botões de contato', d: 'Ligar, rotas, site e WhatsApp, cada um levando ao lugar certo.' },
  { k: 'site', I: Globe, t: 'Ligada ao seu site', d: 'A ficha e a página contam a mesma história e uma leva à outra.' },
]
function Anatomia() {
  const [on, setOn] = useState('nome'), [pin, setPin] = useState(false)
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { margin: '-20%' })
  useEffect(() => {
    if (pin || !inView || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setOn(k => PARTES[(PARTES.findIndex(x => x.k === k) + 1) % PARTES.length].k), 2600)
    return () => clearTimeout(t)
  }, [on, pin, inView])
  const lit = (k: string) => (on === k ? 'ring-2 ring-[#7C5CFF] ring-offset-2 ring-offset-[#17132B]' : 'opacity-60')
  return (
    <Section id="anatomia" label="Uma ficha completa">
      <SH k="O que a gente arruma" title={<>Uma ficha completa <span className="serif text-acc">não deixa dúvida.</span></>} lead="Passe o mouse em cada item e veja onde ele aparece." />
      <div ref={view} className="mt-14 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center" onMouseLeave={() => setPin(false)}>
        <motion.div {...reveal()} className="relative mx-auto w-full max-w-[440px] rounded-[28px] border border-white/10 bg-[#17132B] p-4 text-white shadow-2xl">
          <div className={`h-[130px] rounded-2xl transition-all duration-300 ${lit('fotos')}`} style={{ background: 'linear-gradient(135deg, #3B2B92, #7C5CFF)' }}><div className="grid h-full grid-cols-3 gap-1 p-1">{[0, 1, 2].map(i => <span key={i} className="rounded-xl bg-white/10" />)}</div></div>
          <div className={`mt-4 rounded-xl px-2 py-1 transition-all duration-300 ${lit('nome')}`}><p className="text-[18px] font-medium">Seu escritório</p><p className="text-[13px] text-white/55">Escritório de advocacia</p></div>
          <div className={`mt-3 grid gap-2 rounded-xl px-2 py-2 text-[13px] text-white/75 transition-all duration-300 ${lit('horario')}`}><span className="flex items-center gap-2"><MapPin className="size-3.5 text-[#B9A3FF]" />Rua do escritório, 100, Centro</span><span className="flex items-center gap-2"><Clock className="size-3.5 text-[#B9A3FF]" />Segunda a sexta, das 9h às 18h</span></div>
          <div className={`mt-3 grid grid-cols-4 gap-2 rounded-xl p-1 transition-all duration-300 ${lit('botoes')}`}>{['Ligar', 'Rotas', 'Site', 'WhatsApp'].map((t, i) => <span key={t} className={`grid h-9 place-items-center rounded-full text-[11.5px] ${i === 3 ? 'bg-[#7C5CFF]' : 'border border-white/15'}`}>{t}</span>)}</div>
          <div className={`mt-3 flex items-center gap-2 rounded-xl px-2 py-2 text-[12.5px] text-white/60 transition-all duration-300 ${lit('site')}`}><Globe className="size-3.5 text-[#B9A3FF]" />seuescritorio.com.br</div>
          <p className="mt-4 text-center text-[11.5px] text-white/35">Ilustração de uma ficha</p>
        </motion.div>
        <ul className="grid gap-2">
          {PARTES.map(({ k, I, t, d }, j) => (
            <motion.li key={k} {...reveal(j * 0.05)}>
              <button type="button" onMouseEnter={() => { setPin(true); setOn(k) }} onFocus={() => { setPin(true); setOn(k) }} onClick={() => { setPin(true); setOn(k) }} className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-colors ${on === k ? 'border-line2 bg-card' : 'border-transparent hover:border-line'}`}>
                <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors ${on === k ? 'bg-acc text-onacc' : 'bg-accs text-acc'}`}><I className="size-[18px]" /></span>
                <span><span className="block text-[17px] font-medium text-ink">{t}</span><span className="mt-1 block text-[14.5px] leading-relaxed text-ink2">{d}</span></span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

/* ───────── Uma página para cada área: quem pesquisa a área cai na página certa ───────── */
const PAGS = [
  { t: 'Família', q: 'advogada de família perto de mim', url: 'familia', h: 'Separação, guarda e pensão, explicadas com calma.', d: 'Os caminhos de cada situação de família, em linguagem simples, para você chegar à conversa sabendo o que perguntar.', faq: ['Como funciona a guarda compartilhada?', 'O que entra no cálculo da pensão?'], msg: 'Olá! Vi a página de Família e queria conversar sobre guarda.' },
  { t: 'Herança', q: 'advogado de inventário perto de mim', url: 'inventario', h: 'Inventário e herança, passo a passo.', d: 'O que fazer primeiro, quais documentos separar e quando o inventário pode ser feito em cartório.', faq: ['Inventário em cartório ou na Justiça?', 'Quais documentos preciso separar?'], msg: 'Olá! Vi a página de Herança e queria entender o inventário do meu pai.' },
  { t: 'Imóveis', q: 'advogado imobiliário perto de mim', url: 'imoveis', h: 'Compra, venda e regularização de imóveis.', d: 'Contrato, escritura e matrícula sem susto, do sinal até a chave na mão.', faq: ['O que conferir antes de dar o sinal?', 'Como regularizar um imóvel sem escritura?'], msg: 'Olá! Vi a página de Imóveis e queria ajuda com um contrato de compra.' },
  { t: 'Trabalhista', q: 'advogado trabalhista perto de mim', url: 'trabalhista', h: 'Direitos de quem trabalha, com clareza.', d: 'Rescisão, horas extras e acordos explicados antes de você assinar qualquer papel.', faq: ['O que conferir na rescisão?', 'Quanto tempo tenho para reclamar?'], msg: 'Olá! Vi a página Trabalhista e queria tirar uma dúvida sobre a rescisão.' },
]
function Paginas() {
  const [i, setI] = useState(0), [pin, setPin] = useState(false)
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { margin: '-15%' })
  useEffect(() => {
    if (pin || !inView || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setI(x => (x + 1) % PAGS.length), 4600)
    return () => clearTimeout(t)
  }, [i, pin, inView])
  const P = PAGS[i]
  return (
    <Section id="paginas" label="Uma página para cada área">
      <div ref={view} className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div>
          <SH className="md:grid-cols-1" k="Site por área de atuação" title={<>Quem pesquisa a área <span className="serif text-acc">cai na página certa.</span></>} lead="Cada área de atuação ganha uma página própria, escrita para quem procura aquele assunto. A pessoa encontra no Google, entende o caminho e chama você no WhatsApp com a mensagem pronta." />
          <div role="tablist" aria-label="Áreas de atuação" className="mt-8 grid gap-1.5" onMouseLeave={() => setPin(false)}>
            {PAGS.map((x, j) => (
              <button key={x.t} role="tab" aria-selected={i === j} type="button" onMouseEnter={() => { setPin(true); setI(j) }} onFocus={() => { setPin(true); setI(j) }} onClick={() => { setPin(true); setI(j) }}
                className={`group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-colors ${i === j ? 'border-line2 bg-card' : 'border-transparent hover:border-line'}`}>
                <span><span className="block text-[16.5px] font-medium text-ink">{x.t}</span><span className="mt-0.5 flex items-center gap-1.5 text-[13px] text-mut"><Search className="size-3" />{x.q}</span></span>
                <ArrowRight className={`size-4 shrink-0 transition-all duration-300 ${i === j ? 'translate-x-0 text-acc opacity-100' : '-translate-x-1 text-mut opacity-0 group-hover:opacity-60'}`} />
                {i === j && !pin && inView && <motion.span key={'pg' + i} aria-hidden="true" className="absolute inset-x-4 bottom-0 h-px origin-left bg-acc/60" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 4.6, ease: 'linear' }} />}
              </button>
            ))}
          </div>
        </div>
        <motion.div {...reveal(0.08)} className="relative">
          {/* o resultado na busca */}
          <div className="relative z-10 mx-auto w-full max-w-[420px] rounded-2xl border border-white/10 bg-[#17132B] p-4 text-white shadow-[0_30px_70px_-34px_rgba(0,0,0,.8)] lg:ml-0">
            <div className="flex items-center gap-2 rounded-full bg-white/[.06] px-3 py-1.5 text-[12.5px] text-white/80"><Search className="size-3.5 text-white/50" /><AnimatePresence mode="wait" initial={false}><motion.span key={P.q} initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -3 }} transition={{ duration: 0.25 }}>{P.q}</motion.span></AnimatePresence></div>
            <p className="mt-3 truncate text-[11.5px] text-white/45">seuescritorio.adv.br › {P.url}</p>
            <AnimatePresence mode="wait" initial={false}><motion.p key={P.h} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mt-0.5 text-[15px] font-medium leading-snug text-[#B9A3FF]">{P.h}</motion.p></AnimatePresence>
          </div>
          {/* a página da área */}
          <div className="relative -mt-3 ml-auto w-full max-w-[560px] overflow-hidden rounded-[22px] border border-white/12 bg-[#120F22] text-white shadow-[0_40px_90px_-40px_rgba(0,0,0,.85)] lg:-mt-6">
            <div className="flex items-center gap-2 border-b border-white/[.07] px-4 py-2.5"><Lock className="size-3 text-white/40" /><span className="truncate text-[12px] text-white/50">seuescritorio.adv.br/<AnimatePresence mode="wait" initial={false}><motion.span key={P.url} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-white/80">{P.url}</motion.span></AnimatePresence></span></div>
            <div className="flex items-center justify-between border-b border-white/[.05] px-5 py-3 text-[12px] text-white/60"><span className="font-medium text-white">Seu escritório</span><span className="hidden gap-4 sm:flex">{PAGS.map((x, j) => <span key={x.t} className={j === i ? 'text-white' : ''}>{x.t}</span>)}</span></div>
            <div className="relative min-h-[300px] p-6 md:p-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={i} initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }} transition={{ duration: 0.4, ease: EASE }}>
                  <p className="text-[12px] text-[#B9A3FF]">{P.t}</p>
                  <p className="mt-1.5 max-w-[24ch] text-[clamp(20px,2vw,26px)] font-medium leading-[1.12] tracking-[-0.02em]">{P.h}</p>
                  <p className="mt-2.5 max-w-[44ch] text-[13.5px] leading-relaxed text-white/65">{P.d}</p>
                  <div className="mt-4 grid gap-1.5">{P.faq.map(f => <div key={f} className="flex items-center justify-between rounded-xl border border-white/[.08] bg-white/[.03] px-3 py-2 text-[12.5px] text-white/80"><span>{f}</span><span className="text-white/40">+</span></div>)}</div>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-2 text-[12.5px] font-medium text-[#05210F]"><MessageCircle className="size-3.5" />Falar no WhatsApp</span>
                    <span className="max-w-[30ch] truncate text-[11.5px] text-white/45">“{P.msg}”</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <p className="mt-3 text-center text-[12px] text-mut">Exemplo ilustrativo, com nomes fictícios.</p>
        </motion.div>
      </div>
    </Section>
  )
}

/* ───────── Identidade visual: arraste para ver o antes e o depois ───────── */
function Peca({ com }: { com: boolean }) {
  const ink = com ? '#F3EEFF' : '#C9C9CF', mut = com ? 'rgba(243,238,255,.6)' : 'rgba(201,201,207,.55)'
  const Mark = ({ s = 40 }: { s?: number }) => com
    ? <span className="grid shrink-0 place-items-center rounded-xl" style={{ width: s, height: s, background: 'linear-gradient(135deg, #8B6CFF, #3B2B92)', boxShadow: '0 6px 18px -6px rgba(124,92,255,.7)' }}><span className="serif text-white" style={{ fontSize: s * 0.55, lineHeight: 1 }}>S</span></span>
    : <span className="grid shrink-0 place-items-center rounded-full bg-[#3A3A42] text-[#9A9AA3]" style={{ width: s, height: s, fontSize: s * 0.36 }}>SE</span>
  return (
    <div className="absolute inset-0 grid content-start gap-3 p-5 md:grid-cols-3 md:p-7" style={{ background: com ? 'radial-gradient(90% 80% at 80% 20%, #2A1F5C, #0F0C1E 70%)' : '#1A1A1F', color: ink, fontFamily: com ? undefined : 'Arial, Helvetica, sans-serif' }}>
      {/* o topo do site, de ponta a ponta, para a divisória sempre cortar a mesma peça */}
      <div className="h-[220px] overflow-hidden rounded-2xl p-5 md:col-span-3 md:h-[200px]" style={{ background: com ? '#F7F4FF' : '#232329', color: com ? '#1B1440' : ink, border: `1px solid ${com ? 'transparent' : '#2E2E35'}` }}>
        <div className="flex items-center justify-between"><span className="flex items-center gap-2.5"><Mark s={30} /><span className="text-[14px] font-medium">Seu escritório</span></span><span className="text-[12px]" style={{ opacity: 0.6 }}>Áreas, Equipe, Contato</span></div>
        <p className={`mt-5 leading-[1.04] md:whitespace-nowrap ${com ? 'serif text-[clamp(32px,4.7vw,66px)] tracking-[-0.01em]' : 'text-[clamp(26px,3.6vw,50px)] tracking-[-0.01em]'}`}>{com ? 'Direito de família, explicado com calma.' : 'Bem-vindo ao nosso site institucional'}</p>
        <span className="mt-4 inline-block rounded-full px-4 py-2 text-[12px] font-medium" style={{ background: com ? '#4A32C8' : '#3A3A42', color: '#fff' }}>Falar no WhatsApp</span>
      </div>
      {/* a ficha do Google */}
      <div className="rounded-2xl p-4" style={{ background: com ? 'rgba(255,255,255,.05)' : '#232329', border: `1px solid ${com ? 'rgba(185,163,255,.2)' : '#2E2E35'}` }}>
        <div className="h-14 rounded-xl" style={{ background: com ? 'linear-gradient(135deg, #3B2B92, #7C5CFF)' : '#2E2E35' }} />
        <div className="mt-3 flex items-center gap-3"><Mark s={36} /><div className="min-w-0"><p className="truncate text-[14px] font-medium leading-tight">Seu escritório</p><p className="truncate text-[12px]" style={{ color: mut }}>Escritório de advocacia</p></div></div>
      </div>
      {/* o perfil do WhatsApp */}
      <div className="flex items-center gap-3 rounded-2xl p-4" style={{ background: com ? 'rgba(37,211,102,.08)' : '#232329', border: `1px solid ${com ? 'rgba(37,211,102,.25)' : '#2E2E35'}` }}>
        <Mark s={40} /><div className="min-w-0"><p className="truncate text-[14px] font-medium">Seu escritório</p><p className="truncate text-[12px]" style={{ color: mut }}>{com ? 'Atendimento de segunda a sexta' : 'Disponível'}</p></div>
      </div>
      {/* o cartão */}
      <div className="flex items-center justify-between rounded-2xl p-4" style={{ background: com ? '#1B1440' : '#232329', border: `1px solid ${com ? 'rgba(185,163,255,.25)' : '#2E2E35'}` }}>
        <div className="min-w-0"><p className={`truncate text-[16px] ${com ? 'serif' : ''}`}>Seu nome</p><p className="truncate text-[11.5px]" style={{ color: mut }}>Advogada, OAB/UF 00.000</p></div><Mark s={32} />
      </div>
    </div>
  )
}
function Identidade() {
  const [x, setX] = useState(52), [touched, setTouched] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const inView = useInView(box, { once: true, margin: '-25%' })
  // uma dica de movimento quando aparece, para mostrar que dá para arrastar
  useEffect(() => {
    if (!inView || touched || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const T = [[350, 34], [1250, 68], [2150, 52]].map(([ms, v]) => setTimeout(() => setX(v), ms))
    return () => T.forEach(clearTimeout)
  }, [inView, touched])
  return (
    <Section id="identidade" label="Identidade visual">
      <SH k="Identidade visual" title={<>O mesmo escritório, <span className="serif text-acc">com cara de escritório.</span></>} lead="Logo, cores e fontes aplicados no Google, no site, no WhatsApp e no cartão. Arraste para comparar." />
      <motion.div {...reveal(0.06)} ref={box} className="relative mt-12 overflow-hidden rounded-[30px] border border-line" style={{ boxShadow: 'var(--shadow)' }}>
        <div className="relative h-[640px] md:h-[440px]">
          <Peca com={false} />
          <motion.div className="absolute inset-0" animate={{ clipPath: `inset(0 0 0 ${x}%)` }} transition={{ type: 'spring', stiffness: touched ? 900 : 90, damping: touched ? 60 : 20 }}><Peca com /></motion.div>
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-white/70" animate={{ left: `${x}%` }} transition={{ type: 'spring', stiffness: touched ? 900 : 90, damping: touched ? 60 : 20 }}>
            <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#15122B] shadow-[0_8px_24px_rgba(0,0,0,.4)]"><MoveHorizontal className="size-4" /></span>
          </motion.div>
          <span className="pointer-events-none absolute bottom-3 left-5 text-[12.5px] font-medium text-white/55 [text-shadow:0_1px_6px_rgba(0,0,0,.6)]">Sem identidade</span>
          <span className="pointer-events-none absolute bottom-3 right-5 text-[12.5px] font-medium text-white/90 [text-shadow:0_1px_6px_rgba(0,0,0,.6)]">Com identidade</span>
          <input type="range" min={0} max={100} value={x} onChange={e => { setTouched(true); setX(Number(e.target.value)) }} aria-label="Comparar sem e com identidade visual" className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
        </div>
      </motion.div>
      <p className="mt-3 text-[12.5px] text-mut">Exemplo ilustrativo. A identidade do seu escritório nasce das suas referências, das suas áreas e do seu público.</p>
    </Section>
  )
}

/* ───────── O que a mensalidade cobre ───────── */
const COBRE: [typeof Server, string, string][] = [
  [Server, 'Hospedagem', 'O site ou a página no ar, rápido no celular.'],
  [ShieldCheck, 'Segurança', 'Certificado do cadeado e proteção contra ataques.'],
  [DatabaseBackup, 'Backup', 'Cópias guardadas para nada se perder.'],
  [PenLine, 'Ajustes', 'Trocas de texto, foto, horário e telefone quando precisar.'],
  [RefreshCw, 'Atualizações', 'Tudo em dia, sem você precisar lembrar.'],
]
function Mensalidade() {
  const rows: [string, string][] = [
    ['Landing page', `${brl(PK.landing.m || 0)}/mês`],
    ['Site Essencial e Profissional', `${brl(PK.site1.m || 0)}/mês`],
    ['Site Avançado', `${brl(PK.site3.m || 0)}/mês`],
    ['Gestão do Perfil no Google, opcional', `${brl(PK.gmb.m || 0)}/mês`],
  ]
  return (
    <Section id="mensalidade" label="O que a mensalidade cobre">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div>
          <SH className="md:grid-cols-1" k="Mensalidade" title={<>O que a mensalidade <span className="serif text-acc">cobre.</span></>} lead="A mensalidade do site e da landing page mantém tudo no ar e em dia. A gestão do Google é outra coisa: é opcional e cuida das postagens, das fotos e das respostas às avaliações." />
          <dl className="mt-8 overflow-hidden rounded-[22px] border border-line bg-card">
            {rows.map(([t, v]) => <div key={t} className="flex items-baseline justify-between gap-4 border-b border-line px-5 py-3.5 last:border-b-0"><dt className="text-[15px] text-ink2">{t}</dt><dd className="shrink-0 text-[15.5px] font-medium text-ink">{v}</dd></div>)}
          </dl>
          <p className="mt-3 text-[13px] leading-relaxed text-mut">Fica à parte: o domínio, como seuescritorio.com.br, que é pago por ano direto ao registro.</p>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {COBRE.map(([I, t, d], j) => (
            <motion.li key={t} {...reveal(j * 0.05)} className={`group rounded-[22px] border border-line bg-card p-5 transition-colors hover:border-line2 ${j === COBRE.length - 1 ? 'sm:col-span-2' : ''}`}>
              <span className="grid size-10 place-items-center rounded-full bg-accs text-acc transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5"><I className="size-[18px]" /></span>
              <p className="mt-4 text-[16.5px] font-medium text-ink">{t}</p>
              <p className="mt-1 text-[14.5px] leading-relaxed text-ink2">{d}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function OAB() {
  return (
    <Section id="oab" label="Regras da OAB">
      <motion.div {...reveal()} className="relative grid gap-8 overflow-hidden rounded-[32px] border border-line bg-card p-8 md:grid-cols-[auto_1fr] md:items-center md:p-12">
        <Beam size={140} duration={10} />
        <span className="grid size-16 place-items-center rounded-2xl bg-accs text-acc"><ShieldCheck className="size-7" /></span>
        <div>
          <h2 className="text-[clamp(24px,2.6vw,34px)] font-medium tracking-[-0.03em] text-ink">Dentro das regras de publicidade da advocacia.</h2>
          <p className="mt-3 max-w-[70ch] text-[16px] leading-relaxed text-ink2">Tudo segue o Provimento 205/2021 do Conselho Federal da OAB: conteúdo informativo e sóbrio, sem promessa de resultado e sem preço de honorários. Campanhas medidas por conversas, não por curtidas.</p>
        </div>
      </motion.div>
    </Section>
  )
}

export function PresencaPage() {
  return (
    <div data-mode="dark" className="bg-bg text-ink">
      <Hero />
      <Caminho />
      <Anatomia />
      <Paginas />
      <Identidade />
      <OrcChamada f="pr" id="orcamento" />
      <Precos only={['pres', 'sites', 'marca']} id="pacotes" k="Pacotes de presença digital" title={<>Do Google ao site, <span className="serif text-acc">com preço na tela.</span></>} />
      <Mensalidade />
      <OAB />
      <Faq group="presenca" k="Presença digital, perguntas" title={<>Antes de <span className="serif text-acc">aparecer.</span></>} />
      <OtherFronts current="pr" />
    </div>
  )
}
