import { motion } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Precos } from '@/components/Shop'
import { Faq } from '@/components/Faq'
import { BX_PLANS, bxPlan, bxTrial, caixaForte, cursos, mentoria, type Oferta } from '@/data/ofertas'

const JUMP: [string, string][] = [['p-educacao', 'Educação'], ['p-7box', '7Box'], ['p-tecnologia', 'Tecnologia'], ['p-presenca', 'Presença digital']]

function Card({ o, feat, i }: { o: Oferta; feat?: boolean; i: number }) {
  return (
    <motion.a {...reveal(i * 0.05)} href={o.href} target="_blank" rel="noopener" className={`group flex flex-col rounded-[26px] border bg-card p-6 transition-transform duration-500 ease-out-expo hover:-translate-y-1 md:p-7 ${feat ? 'border-[var(--acc)]' : 'border-line'}`} style={{ boxShadow: feat ? '0 0 0 1px var(--acc)' : undefined }}>
      <span className={`text-[12.5px] font-medium ${feat ? 'text-acc' : 'text-mut'}`}>{o.tag}</span>
      <span className="mt-1 block text-[19px] font-medium leading-tight tracking-[-0.015em] text-ink">{o.n}</span>
      <span className="mt-2 block text-[14.5px] leading-relaxed text-ink2">{o.d}</span>
      <span className="mt-6 block text-[34px] font-medium leading-none tracking-[-0.045em] text-ink">{o.preco}</span>
      <span className="mt-1.5 block text-[13px] text-mut">{o.cond}</span>
      <span className="mt-6 grid gap-2.5 border-t border-line pt-5">{o.pts.map(t => <span key={t} className="flex items-start gap-2.5 text-[14px] leading-snug text-ink"><Check className="mt-0.5 size-4 shrink-0 text-acc" />{t}</span>)}</span>
      <span className={`mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-full text-[14.5px] font-medium ${feat ? 'bg-acc text-onacc' : 'btn-ink'}`} style={{ marginTop: 28 }}>{o.cta}<ArrowUpRight className="size-4" /></span>
    </motion.a>
  )
}

export function PrecosPage() {
  const m = mentoria(), cf = caixaForte()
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
        <SH k="Educação · com Ellen Conrado" title={<>Mentoria, comunidade <span className="serif text-acc">e cursos.</span></>} lead="Pagamento pelo ellenconrado.com, no Pix ou no cartão sem juros." />
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          <Card o={m} feat i={0} />
          {cf.slice(0, 2).map((c, j) => <Card key={c.id} o={c} feat={false} i={j + 1} />)}
        </div>
        <h3 className="mt-14 text-[24px] font-medium tracking-[-0.02em] text-ink">Grátis e cursos rápidos</h3>
        <div className="mt-5 grid gap-3 md:grid-cols-3">{cursos.map((c, j) => <Card key={c.id} o={c} i={j} />)}</div>
        <p className="mt-5 text-[14px] text-mut">Caixa Forte também tem o plano {cf[2].n.split('· ')[1].toLowerCase()}: {cf[2].preco} {cf[2].cond} ({cf[2].tag.toLowerCase()}).</p>
      </Section>

      <Section id="p-7box" label="7Box">
        <SH k="7Box · software jurídico" title={<>Quatro planos. <span className="serif text-acc">15 dias grátis em todos.</span></>} lead="Mensais, sem fidelidade, com migração assistida em 7 dias e suporte humano. O teste e a assinatura acontecem no app oficial do 7Box." />
        <div className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {BX_PLANS.map((p, j) => (
            <motion.article key={p.id} {...reveal(j * 0.05)} className={`relative flex flex-col overflow-hidden rounded-[26px] border p-7 ${p.hi ? 'border-transparent bg-[#1B0E4A] text-white' : 'border-line bg-card text-ink'}`}>
              <p className={`text-[12.5px] font-medium ${p.hi ? 'text-[#F9DB5B]' : 'text-mut'}`}>{p.hi ? 'O mais escolhido' : p.k}</p>
              <h3 className="mt-1 text-[22px] font-medium tracking-[-0.02em]">{p.n}</h3>
              <p className={`mt-1 min-h-[2.8em] text-[14px] leading-snug ${p.hi ? 'text-white/70' : 'text-ink2'}`}>{p.d}</p>
              <p className="mt-5 flex items-baseline gap-1"><span className="text-[15px]">R$</span><span className="text-[42px] font-medium leading-none tracking-[-0.05em]">{p.p}</span><span className={`text-[14px] ${p.hi ? 'text-white/60' : 'text-mut'}`}>/mês</span></p>
              <ul className={`mt-6 grid gap-2.5 border-t pt-5 ${p.hi ? 'border-white/12' : 'border-line'}`}>{p.pts.map(t => <li key={t} className="flex items-start gap-2 text-[14px]"><Check className="mt-0.5 size-4 shrink-0" style={{ color: p.hi ? '#F9DB5B' : 'var(--acc)' }} />{t}</li>)}</ul>
              <div className="mt-auto grid gap-2 pt-7">
                <a href={bxTrial()} target="_blank" rel="noopener" className={`inline-flex h-11 items-center justify-center gap-2 rounded-full text-[14.5px] font-medium ${p.hi ? 'bg-[#F9DB5B] text-[#1B0E4A]' : 'btn-ink'}`}>Testar 15 dias grátis<ArrowUpRight className="size-4" /></a>
                <a href={bxPlan(p.id)} target="_blank" rel="noopener" className={`inline-flex h-11 items-center justify-center rounded-full border text-[14px] font-medium transition ${p.hi ? 'border-white/20 hover:bg-white/10' : 'border-line2 hover:bg-bg'}`}>Assinar agora</a>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <Precos only={['tec']} id="p-tecnologia" k="Tecnologia" title={<>Estagiário de IA, <span className="serif text-acc">automações e aplicativos.</span></>} />
      <Precos only={['pres', 'sites', 'marca']} id="p-presenca" k="Presença digital" title={<>Google, sites, marca <span className="serif text-acc">e campanhas.</span></>} />
      <Faq group="geral" />
    </div>
  )
}
