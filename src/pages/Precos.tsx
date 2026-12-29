import { openOrc } from '@/components/Orcamento'
import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Precos } from '@/components/Shop'
import { Faq } from '@/components/Faq'
import { BX_PLANS } from '@/data/ofertas'

const JUMP: [string, string][] = [['p-educacao', 'Educação'], ['p-7box', '7Box'], ['p-tecnologia', 'Tecnologia'], ['p-presenca', 'Presença digital']]

const EC = 'https://ellenconrado.com'
const ED_LINKS: [string, string, string][] = [
  ['Mentoria Virada Estratégica', '12 semanas em turma pequena, com a Ellen de perto.', `${EC}/mentoria/`],
  ['Caixa Forte', 'Comunidade de gestão com um tema por mês. Abre em 18/01/2027.', `${EC}/caixa-forte/`],
  ['Cursos rápidos', 'A consulta que fecha contrato e Seu escritório no Google.', `${EC}/curso/a-consulta-que-fecha-contrato`],
  ['Aula e diagnóstico grátis', 'Para começar sem pagar nada.', `${EC}/gratis/`],
]

export function PrecosPage() {
  return (
    <div className="pt-[72px]">
      <section aria-labelledby="h-precos" className="px-5 pb-6 pt-16 md:px-10 md:pt-24">
        <div className="mx-auto max-w-[1240px]">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="eyebrow">Preços</motion.p>
          <motion.h1 id="h-precos" initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE }} className="mt-5 max-w-[16ch] text-[clamp(44px,6vw,92px)] font-medium leading-[0.98] tracking-[-0.055em] text-ink">Tudo o que a Seven faz, <span className="serif text-acc">com o preço.</span></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-6 max-w-[56ch] text-[18px] leading-relaxed text-ink2">Educação, software, tecnologia e presença digital. A educação é comprada no site da Ellen e o 7Box no app oficial; o resto você contrata aqui.</motion.p>
        </div>
      </section>
      <nav aria-label="Ir para" className="sticky top-[72px] z-30 border-y border-line bg-bg/85 px-5 backdrop-blur-xl md:px-10">
        <div className="mx-auto flex max-w-[1240px] gap-1 overflow-x-auto py-2">
          {JUMP.map(([id, t]) => <a key={id} href={`#/precos/${id}`} className="whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-medium text-ink2 transition hover:bg-card hover:text-ink">{t}</a>)}
        </div>
      </nav>

      <Section id="p-educacao" label="Educação">
        <SH k="Educação, com a Ellen Conrado" title={<>Mentoria, comunidade <span className="serif text-acc">e cursos.</span></>} lead="A educação é da Ellen: valores, turmas e inscrição ficam no site dela, ellenconrado.com." />
        <div className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {ED_LINKS.map(([t, d, h], j) => (
            <motion.a key={t} {...reveal(j * 0.05)} href={h} target="_blank" rel="noopener" className="group flex flex-col rounded-[24px] border border-line bg-card p-6 transition-transform duration-500 ease-out-expo hover:-translate-y-1">
              <span className="text-[19px] font-medium leading-tight tracking-[-0.015em] text-ink">{t}</span>
              <span className="mt-2 block text-[14.5px] leading-relaxed text-ink2">{d}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14.5px] font-medium text-ink">Ver no site da Ellen<ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
            </motion.a>
          ))}
        </div>
      </Section>

      <Section id="p-7box" label="7Box">
        <SH k="7Box, software jurídico" title={<>Quatro planos. <span className="serif text-acc">15 dias grátis em todos.</span></>} lead="Mensais, sem fidelidade, com migração assistida em 7 dias e suporte humano. O teste grátis e a assinatura acontecem no site oficial do 7Box." />
        <div className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {BX_PLANS.map((p, j) => (
            <motion.article key={p.id} {...reveal(j * 0.05)} className={`relative flex flex-col overflow-hidden rounded-[26px] border p-7 ${p.hi ? 'border-transparent bg-[#0A1022] text-white' : 'border-line bg-card text-ink'}`}>
              <p className={`text-[12.5px] font-medium ${p.hi ? 'text-[#F9DB5B]' : 'text-mut'}`}>{p.hi ? 'O mais escolhido' : p.k}</p>
              <h3 className="mt-1 text-[22px] font-medium tracking-[-0.02em]">{p.n}</h3>
              <p className={`mt-1 min-h-[2.8em] text-[14px] leading-snug ${p.hi ? 'text-white/70' : 'text-ink2'}`}>{p.d}</p>
              <p className="mt-5 flex items-baseline gap-1"><span className="text-[15px]">R$</span><span className="text-[42px] font-medium leading-none tracking-[-0.05em]">{p.p}</span><span className={`text-[14px] ${p.hi ? 'text-white/60' : 'text-mut'}`}>/mês</span></p>
              <ul className={`mt-6 grid gap-2.5 border-t pt-5 ${p.hi ? 'border-white/12' : 'border-line'}`}>{p.pts.map(t => <li key={t} className="flex items-start gap-2 text-[14px]"><Check className="mt-0.5 size-4 shrink-0" style={{ color: p.hi ? '#F9DB5B' : 'var(--acc)' }} />{t}</li>)}</ul>
              <div className="mt-auto grid gap-2 pt-7">
                <a href="https://www.7bx.com.br/#planos" target="_blank" rel="noopener" className={`inline-flex h-11 items-center justify-center gap-2 rounded-full text-[14.5px] font-medium ${p.hi ? 'bg-[#F9DB5B] text-[#1B0E4A]' : 'btn-ink'}`}>Escolher no site do 7Box<ArrowUpRight className="size-4" /></a>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <Precos only={['tec']} id="p-tecnologia" k="Tecnologia" title={<>Estagiário de IA, <span className="serif text-acc">automações e aplicativos.</span></>} />
      <Precos only={['pres', 'sites', 'marca']} id="p-presenca" k="Presença digital" title={<>Google, sites, marca <span className="serif text-acc">e campanhas.</span></>} />
      <div className="px-5 pb-10 md:px-10">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 rounded-[26px] border border-line bg-card p-6 md:p-8" style={{ boxShadow: 'var(--shadow)' }}>
          <div><p className="text-[20px] font-medium tracking-[-0.02em] text-ink md:text-[24px]">Projeto sob medida? <span className="serif text-acc">Veja a faixa de preço.</span></p><p className="mt-1 text-[15px] text-ink2">Aplicativo, automação ou site: escolha o porte, conte a ideia e veja a faixa média de preço e o prazo.</p></div>
          <button type="button" onClick={() => openOrc()} className="btn-ink inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium">Fazer o Raio-X de orçamento<ArrowRight className="size-4" /></button>
        </div>
      </div>
      <Faq group="geral" />
    </div>
  )
}
