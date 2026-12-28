import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useMotionValue, useScroll, useSpring } from 'motion/react'
import { ArrowDown, Clock, Globe, Image, MapPin, MessageCircle, Search, ShieldCheck, Tag } from 'lucide-react'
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
  const [on, setOn] = useState('nome')
  const lit = (k: string) => (on === k ? 'ring-2 ring-[#7C5CFF] ring-offset-2 ring-offset-[#17132B]' : 'opacity-60')
  return (
    <Section id="anatomia" label="Uma ficha completa">
      <SH k="O que a gente arruma" title={<>Uma ficha completa <span className="serif text-acc">não deixa dúvida.</span></>} lead="Passe o mouse em cada item e veja onde ele aparece." />
      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
        <motion.div {...reveal()} className="relative mx-auto w-full max-w-[440px] rounded-[28px] border border-white/10 bg-[#17132B] p-4 text-white shadow-2xl">
          <div className={`h-[130px] rounded-2xl transition-all duration-300 ${lit('fotos')}`} style={{ background: 'linear-gradient(135deg, #3B2B92, #7C5CFF)' }}><div className="grid h-full grid-cols-3 gap-1 p-1">{[0, 1, 2].map(i => <span key={i} className="rounded-xl bg-white/10" />)}</div></div>
          <div className={`mt-4 rounded-xl px-2 py-1 transition-all duration-300 ${lit('nome')}`}><p className="text-[18px] font-medium">Seu escritório</p><p className="text-[13px] text-white/55">Escritório de advocacia</p></div>
          <div className={`mt-3 grid gap-2 rounded-xl px-2 py-2 text-[13px] text-white/75 transition-all duration-300 ${lit('horario')}`}><span className="flex items-center gap-2"><MapPin className="size-3.5 text-[#B9A3FF]" />Rua do escritório, 100, Centro</span><span className="flex items-center gap-2"><Clock className="size-3.5 text-[#B9A3FF]" />Seg a sex · 9h às 18h</span></div>
          <div className={`mt-3 grid grid-cols-4 gap-2 rounded-xl p-1 transition-all duration-300 ${lit('botoes')}`}>{['Ligar', 'Rotas', 'Site', 'WhatsApp'].map((t, i) => <span key={t} className={`grid h-9 place-items-center rounded-full text-[11.5px] ${i === 3 ? 'bg-[#7C5CFF]' : 'border border-white/15'}`}>{t}</span>)}</div>
          <div className={`mt-3 flex items-center gap-2 rounded-xl px-2 py-2 text-[12.5px] text-white/60 transition-all duration-300 ${lit('site')}`}><Globe className="size-3.5 text-[#B9A3FF]" />seuescritorio.com.br</div>
          <p className="mt-4 text-center text-[11.5px] text-white/35">Ilustração de uma ficha</p>
        </motion.div>
        <ul className="grid gap-2">
          {PARTES.map(({ k, I, t, d }, j) => (
            <motion.li key={k} {...reveal(j * 0.05)}>
              <button type="button" onMouseEnter={() => setOn(k)} onFocus={() => setOn(k)} onClick={() => setOn(k)} className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-colors ${on === k ? 'border-line2 bg-card' : 'border-transparent hover:border-line'}`}>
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
      <OrcChamada f="pr" id="orcamento" />
      <Precos only={['pres', 'sites', 'marca']} id="pacotes" k="Pacotes de presença digital" title={<>Do Google ao site, <span className="serif text-acc">com preço na tela.</span></>} />
      <OAB />
      <Faq group="presenca" k="Presença digital, perguntas" title={<>Antes de <span className="serif text-acc">aparecer.</span></>} />
      <OtherFronts current="pr" />
    </div>
  )
}
