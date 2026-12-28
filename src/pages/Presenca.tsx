import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { ArrowDown, Clock, Globe, Image, MapPin, MessageCircle, Search, ShieldCheck, Tag } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Beam, Words } from '@/components/ui/fx'
import { PresArt } from '@/components/arts'
import { SearchMap } from '@/components/visuals'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'
import { Precos } from '@/components/Shop'
import { href } from '@/lib/router'

const Q = 'advogado de família perto de mim'
function Busca() {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(Q.length); return }
    let i = 0
    const t = setInterval(() => { i++; setN(i); if (i >= Q.length) clearInterval(t) }, 55)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="absolute left-[4%] right-[4%] top-[5%] z-10 flex items-center gap-3 rounded-full border border-white/10 bg-[#17132B]/90 px-4 py-3 shadow-xl backdrop-blur md:right-[38%]">
      <Search className="size-4 shrink-0 text-white/50" />
      <span className="truncate text-[13.5px] text-white/85">{Q.slice(0, n)}<span className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-white/70" /></span>
    </div>
  )
}

function HeroArt() {
  const rx = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 }), ry = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 })
  return (
    <div className="[perspective:1200px]" onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); rx.set(((e.clientY - r.top) / r.height - 0.5) * -8); ry.set(((e.clientX - r.left) / r.width - 0.5) * 10) }} onPointerLeave={() => { rx.set(0); ry.set(0) }}>
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="group relative aspect-[4/3] w-full overflow-hidden rounded-[32px] border border-white/10 shadow-[0_60px_120px_-40px_rgba(124,92,255,.45)]">
        <PresArt />
        <Busca />
      </motion.div>
    </div>
  )
}

function Hero() {
  return (
    <section aria-labelledby="h-pr" className="relative isolate overflow-hidden pt-[72px]" style={{ background: 'radial-gradient(70% 80% at 75% 40%, #241A4D, #0E0C1A 65%)' }}>
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-16 pt-6 md:px-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1fr_1.1fr] lg:items-center lg:pb-10">
        <div className="order-2 lg:order-1">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="font-mono text-[11.5px] uppercase tracking-[0.2em] text-white/45">Presença digital</motion.p>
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
        <motion.div initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1.2, ease: EASE, delay: 0.15 }} className="order-1 lg:order-2"><HeroArt /></motion.div>
      </div>
    </section>
  )
}

const CAMINHO: [typeof Search, string, string][] = [
  [Search, 'A pessoa pesquisa', 'Procura um advogado da sua área na cidade, ou pesquisa o seu nome antes de ligar.'],
  [MapPin, 'Encontra os dados certos', 'A ficha no Google mostra endereço, horário, telefone e o caminho até o seu site.'],
  [MessageCircle, 'Fala com você', 'A página leva direto ao seu WhatsApp. Sem formulário perdido, sem ligação sem resposta.'],
]
function Caminho() {
  return (
    <Section id="caminho" label="O caminho de quem procura">
      <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div>
          <SH className="md:grid-cols-1" k="O caminho de quem procura" title={<>Três passos entre a dúvida <span className="serif text-acc">e a sua conversa.</span></>} />
          <ol className="mt-10 grid gap-3">
            {CAMINHO.map(([I, t, d], j) => (
              <motion.li key={t} {...reveal(j * 0.08)} className="group flex gap-4 rounded-2xl border border-line bg-card p-5 transition-colors hover:border-line2">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accs text-acc transition-transform duration-500 ease-out-expo group-hover:scale-110"><I className="size-[18px]" /></span>
                <span><span className="block text-[17px] font-medium text-ink">{t}</span><span className="mt-1 block text-[14.5px] leading-relaxed text-ink2">{d}</span></span>
              </motion.li>
            ))}
          </ol>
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
          <div className={`mt-3 grid gap-2 rounded-xl px-2 py-2 text-[13px] text-white/75 transition-all duration-300 ${lit('horario')}`}><span className="flex items-center gap-2"><MapPin className="size-3.5 text-[#B9A3FF]" />Rua do escritório, 100 · Centro</span><span className="flex items-center gap-2"><Clock className="size-3.5 text-[#B9A3FF]" />Seg a sex · 9h às 18h</span></div>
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
      <Precos only={['pres', 'sites', 'marca']} id="pacotes" k="Pacotes de presença digital" title={<>Do Google ao site, <span className="serif text-acc">com preço na tela.</span></>} />
      <OAB />
      <Faq group="presenca" k="Presença digital · perguntas" title={<>Antes de <span className="serif text-acc">aparecer.</span></>} />
      <OtherFronts current="pr" />
    </div>
  )
}
