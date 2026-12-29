import { useEffect, useRef, useState } from 'react'
import { motion, useScroll } from 'motion/react'
import { DatabaseBackup, MapPin, MessageCircle, PenLine, RefreshCw, Search, Server, ShieldCheck } from 'lucide-react'
import { Section, SH, reveal } from '@/components/ui/kit'
import { OrcChamada } from '@/components/Orcamento'
import { SearchMap } from '@/components/visuals'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'
import { AreasPaginas, Arrumacao, Identidade, OAB } from '@/components/presenca'
import { Precos } from '@/components/Shop'
import { href } from '@/lib/router'
import { PK, brl } from '@/data/catalog'
import { HeroPresenca, Seta } from '@/heroes/Heroes'

/* ───────── Herói: a busca que levanta a cidade (a animação mora em src/heroes) ───────── */
function Hero() {
  return (
    <HeroPresenca titulo="h-pr">
      <p className="olho">Presença digital</p>
      <h1 id="h-pr">Antes de&nbsp;ligar, o&nbsp;cliente <i>pesquisa você.</i></h1>
      <p className="t">Ficha no Google, página, site e identidade visual feitos juntos, para quem procura encontrar os dados certos e chegar até você.</p>
      <div className="acoes">
        <a className="btn" href="#/presenca/pacotes">Montar a minha presença<Seta /></a>
        <a className="btn b2" href={href('precos')}>Ver preços</a>
      </div>
    </HeroPresenca>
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

/* ───────── O que a mensalidade cobre ───────── */
const COBRE: [typeof Server, string, string][] = [
  [Server, 'Hospedagem', 'O site ou a página no ar, rápido no celular.'],
  [ShieldCheck, 'Segurança', 'Certificado do cadeado e proteção contra ataques.'],
  [DatabaseBackup, 'Backup', 'Cópias guardadas para nada se perder.'],
  [PenLine, 'Ajustes', 'O site acompanha o escritório: o que mudar aí, a equipe atualiza aqui, ao longo do ano.'],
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

export function PresencaPage() {
  return (
    <div data-mode="dark" className="bg-bg text-ink">
      <Hero />
      <Caminho />
      <Arrumacao />
      <AreasPaginas />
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
