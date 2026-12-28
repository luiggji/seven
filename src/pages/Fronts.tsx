import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowUpRight, CalendarCheck, Check, ClipboardCheck, FileText, Layers, MonitorSmartphone, Plus, Scale, Search, Smartphone, Workflow, MessageCircle, MapPin } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Minuta, SearchMap } from '@/components/visuals'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'
import { Precos } from '@/components/Shop'
import { AREAS, IA, PK, brl, iaFull, iaMo, lancOn, lp, today } from '@/data/catalog'
import { cart, useCart } from '@/data/cart'
import { href } from '@/lib/router'

const PF = { fontFamily: 'var(--font-ellen)', fontStyle: 'italic', fontWeight: 500 } as const

/* ═════════════════════════ EDUCAÇÃO · a parte da Ellen ═════════════════════════ */
const ED: { n: string; d: string; meta: string; href: string; cta: string }[] = [
  { n: 'Mentoria Virada Estratégica', d: 'Turma pequena e encontros ao vivo com a Ellen para organizar o caminho do primeiro contato até a proposta.', meta: 'Mentoria em grupo · ao vivo', href: 'https://ellenconrado.com/mentoria/', cta: 'Conhecer a mentoria' },
  { n: 'Caixa Forte', d: 'Comunidade de gestão para advogados, com um tema por mês e encontro ao vivo toda semana.', meta: 'Abre em 18/01/2027', href: 'https://ellenconrado.com/caixa-forte/', cta: 'Conhecer a Caixa Forte' },
  { n: 'Cursos rápidos', d: 'Aulas curtas, com prévia gratuita, para aprender gestão no seu ritmo.', meta: 'No seu ritmo', href: 'https://ellenconrado.com/#vitrine', cta: 'Ver os cursos' },
  { n: 'Diagnóstico gratuito', d: 'Mostra o maior gargalo do escritório e em que etapa o cliente se perde.', meta: 'Gratuito', href: 'https://ellenconrado.com/diagnostico/', cta: 'Fazer o diagnóstico' },
]
export function EducacaoPage() {
  return (
    <div className="ed-scope" style={{ background: 'var(--e-bg)', color: 'var(--e-ink)' }}>
      <section aria-labelledby="h-ed" className="pt-[72px]">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-16 pt-8 md:px-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-16">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="font-mono text-[12px] uppercase tracking-[0.16em]" style={{ color: 'var(--e-ink2)' }}>Educação · com Ellen Conrado</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.1 }} id="h-ed" className="mt-6 max-w-[12ch] text-[clamp(48px,6.6vw,104px)] leading-[0.98] tracking-[-0.03em]" style={PF}>Gestão se aprende com quem já fez.</motion.h1>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.3 }} className="mt-8 max-w-[48ch] text-[18px] leading-relaxed" style={{ color: 'var(--e-ink2)' }}>Mentoria, comunidade e cursos para advogados que querem um escritório organizado: atendimento, proposta, honorários, equipe e números. A Ellen ensina o que aplica.</motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.4 }} className="mt-10 flex flex-wrap gap-3">
              <a href="#formatos" className="inline-flex h-[52px] items-center gap-2 rounded-full px-6 text-[15px] font-medium" style={{ background: 'var(--e-ink)', color: 'var(--e-bg)' }}>Ver os formatos<ArrowDown className="size-4" /></a>
              <a href="https://ellenconrado.com/diagnostico/" target="_blank" rel="noopener" className="inline-flex h-[52px] items-center gap-2 rounded-full border px-6 text-[15px] font-medium" style={{ borderColor: 'var(--e-line)' }}>Diagnóstico gratuito<ArrowUpRight className="size-4" /></a>
            </motion.div>
          </div>
          <motion.figure initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: EASE, delay: 0.1 }} className="relative h-[62svh] min-h-[420px] overflow-hidden rounded-[32px] lg:h-[min(calc(100svh-160px),760px)]">
            <img src="assets/img/ed-reading.webp" srcSet="assets/img/ed-reading-m.webp 1000w, assets/img/ed-reading.webp 2000w" sizes="(min-width: 1024px) 46vw, 100vw" alt="Ellen Conrado lendo um livro de Direito de Família" className="absolute inset-0 size-full object-cover" style={{ objectPosition: '50% 22%' }} />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 text-[#FAF5EE]" style={{ background: 'linear-gradient(180deg, transparent, rgba(30,10,16,.72))' }}>
              <span className="block text-[24px]" style={PF}>Ellen Conrado</span><span className="block text-[13.5px] opacity-80">Advogada e mentora de advogados</span>
            </figcaption>
          </motion.figure>
        </div>
      </section>

      <section id="formatos" aria-labelledby="h-form" className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1240px]">
          <motion.p {...reveal()} className="font-mono text-[12px] uppercase tracking-[0.16em]" style={{ color: 'var(--e-ink2)' }}>Formatos</motion.p>
          <motion.h2 {...reveal(0.05)} id="h-form" className="mt-4 max-w-[16ch] text-[clamp(36px,4.6vw,64px)] leading-[1.02]" style={PF}>Escolha como você quer aprender.</motion.h2>
          <div className="mt-14 grid gap-3 md:grid-cols-2">
            {ED.map((o, j) => (
              <motion.a key={o.n} {...reveal(j * 0.06)} href={o.href} target="_blank" rel="noopener" className="group relative flex min-h-[280px] flex-col overflow-hidden rounded-[28px] border p-8 transition-colors duration-500 hover:bg-[var(--e-ink)] hover:text-[var(--e-bg)] md:p-10" style={{ borderColor: 'var(--e-line)' }}>
                <span className="flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.14em]"><span style={{ color: 'var(--e-acc)' }} className="transition-colors group-hover:!text-current">{o.meta}</span><span className="opacity-50">0{j + 1}</span></span>
                <span className="mt-auto block text-[clamp(28px,2.8vw,38px)] leading-tight" style={PF}>{o.n}</span>
                <span className="mt-3 block max-w-[44ch] text-[15.5px] leading-relaxed opacity-75">{o.d}</span>
                <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium">{o.cta}<ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </motion.a>
            ))}
          </div>
          <p className="mt-6 text-[14px]" style={{ color: 'var(--e-ink2)' }}>Valores, turmas e condições atualizadas ficam no site da Ellen, ellenconrado.com.</p>
        </div>
      </section>

      <section aria-labelledby="h-sobre" className="px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[32px] md:grid-cols-[.85fr_1.15fr]" style={{ background: 'var(--e-card)' }}>
          <img src="assets/img/ed-portrait-m.webp" srcSet="assets/img/ed-portrait-m.webp 1000w, assets/img/ed-portrait.webp 1714w" sizes="(min-width: 768px) 40vw, 100vw" alt="Retrato de Ellen Conrado" loading="lazy" className="aspect-[4/5] size-full object-cover md:aspect-auto" style={{ objectPosition: '50% 16%' }} />
          <div className="flex flex-col p-8 md:p-14">
            <p className="font-mono text-[12px] uppercase tracking-[0.16em]" style={{ color: 'var(--e-ink2)' }}>Quem ensina</p>
            <h2 id="h-sobre" className="mt-5 text-[clamp(40px,4.4vw,60px)] leading-none" style={PF}>Ellen Conrado</h2>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed">Advogada, conhece a gestão de um escritório por dentro. Transformou a própria rotina em método e no 7Box, o software jurídico que hoje ajuda outros escritórios a operar no claro.</p>
            <ul className="mt-8 grid gap-3 text-[15.5px]">
              {['Pós-graduada em Direito de Família', 'Pós-graduada em Direito Imobiliário', 'Pós-graduada em Gestão de Escritório', 'Pós-graduada em Psicanálise', 'Criadora do 7Box'].map(t => <li key={t} className="flex items-center gap-3 border-b pb-3" style={{ borderColor: 'var(--e-line)' }}><Check className="size-4 shrink-0" style={{ color: 'var(--e-acc)' }} />{t}</li>)}
            </ul>
            <a href="https://ellenconrado.com" target="_blank" rel="noopener" className="mt-10 inline-flex h-12 w-fit items-center gap-2 rounded-full px-6 text-[15px] font-medium" style={{ background: 'var(--e-ink)', color: 'var(--e-bg)' }}>Ir para ellenconrado.com<ArrowUpRight className="size-4" /></a>
          </div>
        </div>
      </section>
      <div className="bg-bg text-ink"><Faq group="educacao" k="Educação · perguntas" title={<>Antes de <span className="serif text-acc">começar.</span></>} /><OtherFronts current="ed" /></div>
    </div>
  )
}

/* ═════════════════════════ TECNOLOGIA ═════════════════════════ */
const BEN: [typeof FileText, string, string][] = [
  [FileText, 'Minuta pronta para revisar', 'Escrita a partir das suas peças-modelo, no jeito do seu escritório.'],
  [ClipboardCheck, 'Nenhum documento esquecido', 'Checklist de documentos por tipo de ação, antes de protocolar.'],
  [Scale, 'Qualquer área do direito', 'Você escolhe as áreas. Cada área a mais tem preço fixo e aparece na hora.'],
  [MonitorSmartphone, 'Pronto para usar', 'Instalado na sua conta do Claude, com uma aula de uso.'],
]
function Builder() {
  const [areas, setAreas] = useState<string[]>(['Família e Sucessões'])
  const n = Math.max(1, areas.length), full = iaFull(n), now = lp(full), mo = iaMo(n)
  const { items } = useCart()
  const inCart = items.find(x => x.id === 'ia')
  const tog = (a: string) => setAreas(s => (s.includes(a) ? s.filter(x => x !== a) : [...s, a]))
  return (
    <Section id="montar" label="Monte o seu Estagiário de IA">
      <div className="grid gap-3 lg:grid-cols-[1.3fr_.7fr]">
        <motion.div {...reveal()} className="rounded-[28px] border border-line bg-card p-6 md:p-10" style={{ boxShadow: 'var(--shadow)' }}>
          <p className="eyebrow">Monte o seu</p>
          <h2 className="mt-4 text-[clamp(30px,3.4vw,46px)] font-medium leading-[1.04] tracking-[-0.035em] text-ink">Em quais áreas ele vai trabalhar?</h2>
          <p className="mt-3 text-[15.5px] text-ink2">Cada área a mais soma {brl(IA.extra)} na implantação e {brl(IA.mExtra)} na manutenção.</p>
          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Áreas do direito">
            {AREAS.map(a => {
              const on = areas.includes(a)
              return <button key={a} type="button" onClick={() => tog(a)} aria-pressed={on} className={`inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-[14.5px] font-medium transition-colors duration-200 ${on ? 'btn-ink border-transparent' : 'border-line2 text-ink hover:bg-bg'}`}>{on ? <Check className="size-3.5" /> : <Plus className="size-3.5 text-mut" />}{a}</button>
            })}
          </div>
          <div className="mt-9 grid gap-6 border-t border-line pt-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="eyebrow !text-[11px]">Implantação · pagamento único</p>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="relative inline-flex h-[58px] items-end overflow-hidden text-[56px] font-medium leading-none tracking-[-0.05em] text-ink" aria-live="polite">
                  <AnimatePresence mode="popLayout" initial={false}><motion.span key={now} initial={{ y: 34, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -34, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>{brl(now)}</motion.span></AnimatePresence>
                </span>
                {lancOn() && <s className="text-[16px] text-mut">{brl(full)}</s>}
              </div>
              <p className="mt-2 text-[14.5px] text-ink2">+ {brl(mo)}/mês de manutenção: ajustes, modelos novos e atualizações</p>
            </div>
            <button type="button" disabled={!areas.length} onClick={() => cart.add('ia', areas)} className="btn-ink inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition active:scale-[.97] disabled:opacity-40">{inCart ? 'Atualizar no pedido' : 'Adicionar ao pedido'}<Plus className="size-4" /></button>
          </div>
        </motion.div>
        <motion.aside {...reveal(0.06)} className="flex flex-col gap-3">
          <div className="rounded-[28px] bg-[#0E1838] p-7 text-[#E9EDFF]">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#E9EDFF]/55">Está incluso</p>
            <ul className="mt-5 grid gap-3 text-[15px]">{PK.ia.inc.map(t => <li key={t} className="flex items-start gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-[#8FA6FF]" />{t}</li>)}</ul>
          </div>
          <div className="rounded-[28px] border border-line bg-card p-7">
            <p className="eyebrow !text-[11px]">O que vamos pedir</p>
            <ul className="mt-4 grid gap-2.5 text-[14.5px] text-ink">{PK.ia.need.map(t => <li key={t} className="flex items-start gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-acc" />{t}</li>)}</ul>
          </div>
        </motion.aside>
      </div>
    </Section>
  )
}
export function TecnologiaPage() {
  return (
    <div>
      <section aria-labelledby="h-tc" className="relative isolate overflow-hidden bg-[#0E1838] pt-[72px] text-[#E9EDFF]">
        <span className="absolute inset-0 -z-10 opacity-70" style={{ backgroundImage: 'linear-gradient(rgba(143,166,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(143,166,255,.07) 1px, transparent 1px)', backgroundSize: '44px 44px', maskImage: 'radial-gradient(ellipse at 70% 40%, #000 20%, transparent 70%)' }} />
        <span className="absolute -right-40 top-10 -z-10 size-[620px] rounded-full opacity-40 blur-3xl" style={{ background: 'radial-gradient(circle, #2B3F8F, transparent 65%)' }} />
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-20 pt-10 md:px-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="font-mono text-[12px] uppercase tracking-[0.16em] text-[#E9EDFF]/55">Tecnologia · Estagiário de IA</motion.p>
            <h1 id="h-tc" className="mt-6 text-[clamp(44px,4.9vw,80px)] font-medium leading-[0.98] tracking-[-0.055em]">
              <motion.span className="block" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}>Um estagiário que</motion.span>
              <motion.span className="block" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.18 }}>escreve <span className="serif text-[#8FA6FF]">no seu padrão.</span></motion.span>
            </h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.35 }} className="mt-8 max-w-[46ch] text-[18px] leading-relaxed text-[#E9EDFF]/75">Ele aprende com as suas peças-modelo, usa o seu papel timbrado e escreve a minuta. Você revisa e assina. As peças parecidas param de tomar a sua semana.</motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.45 }} className="mt-10 flex flex-wrap gap-3">
              <a href="#montar" className="inline-flex h-[52px] items-center gap-2 rounded-full bg-[#E9EDFF] px-6 text-[15px] font-medium text-[#0E1838]">Montar o meu, a partir de {brl(lp(IA.base))}<ArrowDown className="size-4" /></a>
              <a href={href('precos')} className="inline-flex h-[52px] items-center rounded-full border border-white/20 px-6 text-[15px] font-medium hover:bg-white/10">Ver preços</a>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.2 }} className="relative mx-auto w-full max-w-[560px]">
            <Minuta className="aspect-[4/5] w-full" />
            {[['Seu modelo de peça', '-left-4 top-[14%] md:-left-10'], ['Seu papel timbrado', '-right-3 top-[44%] md:-right-8'], ['Checklist de documentos', '-left-3 bottom-[12%] md:-left-8']].map(([t, c], j) => (
              <motion.span key={t} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: EASE, delay: 1 + j * 0.25 }} className={`absolute ${c} flex items-center gap-2 rounded-full border border-white/15 bg-[#16224A]/90 px-3.5 py-2 text-[13px] font-medium shadow-lg backdrop-blur`}>
                <Check className="size-3.5 text-[#8FA6FF]" />{t}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      <Section id="beneficios" label="O que muda">
        <SH k="O que muda na sua semana" title={<>Menos tempo redigindo. <span className="serif text-acc">Mais tempo advogando.</span></>} />
        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BEN.map(([I, t, d], j) => (
            <motion.article key={t} {...reveal(j * 0.05)} className="rounded-[24px] border border-line bg-card p-7">
              <span className="grid size-11 place-items-center rounded-2xl bg-accs text-acc"><I className="size-5" /></span>
              <h3 className="mt-8 text-[19px] font-medium tracking-[-0.01em] text-ink">{t}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink2">{d}</p>
            </motion.article>
          ))}
        </div>
      </Section>

      <Builder />

      <Section id="outras" label="Outras soluções">
        <SH k="Além do estagiário" title={<>A rotina que roda <span className="serif text-acc">sozinha.</span></>} lead="Agenda que confirma horários, tarefas repetitivas automatizadas e ferramentas próprias para o que os sistemas prontos não resolvem." />
        <div className="mt-14 grid gap-3 md:grid-cols-3">
          {[
            { id: 'agenda', I: CalendarCheck, t: 'Agendamento automatizado', price: brl(today(PK.agenda)), sub: lancOn() ? `de ${brl(PK.agenda.p)} · pagamento único` : 'pagamento único' },
            { id: 'diag', I: Workflow, t: 'Automações sob medida', price: brl(PK.diag.p), sub: `diagnóstico · projetos a partir de ${brl(PK.diag.proj || 0)}` },
            { id: 'proto', I: Smartphone, t: 'Aplicativo sob medida', price: brl(PK.proto.p), sub: `protótipo · projetos a partir de ${brl(PK.proto.proj || 0)}` },
          ].map(({ id, I, t, price, sub }, j) => (
            <motion.article key={id} {...reveal(j * 0.05)} className="flex flex-col rounded-[24px] border border-line bg-card p-7">
              <I className="size-5 text-acc" />
              <h3 className="mt-7 text-[20px] font-medium tracking-[-0.01em] text-ink">{t}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink2">{PK[id].d}</p>
              <ul className="mt-5 grid gap-2 border-t border-line pt-5">{PK[id].inc.slice(0, 3).map(x => <li key={x} className="flex items-start gap-2 text-[13.5px] text-ink"><Check className="mt-0.5 size-3.5 shrink-0 text-acc" />{x}</li>)}</ul>
              <div className="mt-auto flex items-end justify-between gap-3 pt-7">
                <div><p className="text-[26px] font-medium tracking-[-0.03em] text-ink">{price}</p><p className="text-[12.5px] text-mut">{sub}</p></div>
                <button type="button" onClick={() => cart.add(id)} aria-label={`Adicionar ${t} ao pedido`} className="grid size-11 place-items-center rounded-full border border-line2 text-ink transition hover:bg-bg">{cart.has(id) ? <Check className="size-4" /> : <Plus className="size-4" />}</button>
              </div>
            </motion.article>
          ))}
        </div>
        <motion.div {...reveal()} className="mt-3 flex flex-col gap-4 rounded-[24px] bg-[#0E1838] p-7 text-[#E9EDFF] md:flex-row md:items-center md:justify-between md:p-9">
          <p className="max-w-[60ch] text-[17px] leading-relaxed"><b className="font-medium">Feito pelo Luiggi</b>, que construiu o 7Box. Você explica o problema do escritório e conversa direto com quem vai resolver, sem intermediário.</p>
          <a href={href('contato')} className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#E9EDFF] px-6 text-[15px] font-medium text-[#0E1838]">Contar o meu caso<ArrowUpRight className="size-4" /></a>
        </motion.div>
      </Section>
      <Faq group="tecnologia" k="Tecnologia · perguntas" title={<>O que perguntam <span className="serif text-acc">sobre IA.</span></>} />
      <OtherFronts current="tc" />
    </div>
  )
}

/* ═════════════════════════ PRESENÇA DIGITAL ═════════════════════════ */
const CAMINHO: [typeof Search, string, string][] = [
  [Search, 'A pessoa pesquisa', 'Procura um advogado da sua área na cidade, ou pesquisa o seu nome antes de ligar.'],
  [MapPin, 'Encontra os dados certos', 'A ficha no Google mostra endereço, horário, telefone e o caminho até o seu site.'],
  [MessageCircle, 'Fala com você', 'A página leva direto ao seu WhatsApp. Sem formulário perdido, sem ligação sem resposta.'],
]
export function PresencaPage() {
  return (
    <div>
      <section aria-labelledby="h-pr" className="pt-[72px]">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-16 pt-8 md:px-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:gap-14">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="eyebrow">Presença digital</motion.p>
            <h1 id="h-pr" className="mt-6 text-[clamp(44px,5vw,82px)] font-medium leading-[0.97] tracking-[-0.055em] text-ink">
              <motion.span className="block" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}>Antes de ligar,</motion.span>
              <motion.span className="block" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.18 }}>o cliente <span className="serif text-acc">pesquisa você.</span></motion.span>
            </h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.35 }} className="mt-8 max-w-[46ch] text-[18px] leading-relaxed text-ink2">Ficha no Google, página, site e identidade visual feitos juntos, para quem procura encontrar os dados certos e chegar até você pelo WhatsApp. Tudo dentro das regras da OAB.</motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.45 }} className="mt-10 flex flex-wrap gap-3">
              <a href="#precos-presenca" className="btn-ink inline-flex h-[52px] items-center gap-2 rounded-full px-6 text-[15px] font-medium">Ver os pacotes<ArrowDown className="size-4" /></a>
              <a href={href('contato')} className="inline-flex h-[52px] items-center rounded-full border border-line2 px-6 text-[15px] font-medium text-ink hover:bg-card">Falar com a Seven</a>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease: EASE, delay: 0.15 }} className="map-scope overflow-hidden rounded-[32px] border border-line" style={{ boxShadow: 'var(--shadow)' }}>
            <SearchMap className="h-[60svh] min-h-[420px] w-full lg:h-[min(calc(100svh-180px),700px)]" />
          </motion.div>
        </div>
      </section>

      <Section id="caminho" label="O caminho de quem procura">
        <SH k="O caminho de quem procura" title={<>Três passos entre a dúvida <span className="serif text-acc">e a sua conversa.</span></>} />
        <ol className="mt-14 grid gap-3 md:grid-cols-3">
          {CAMINHO.map(([I, t, d], j) => (
            <motion.li key={t} {...reveal(j * 0.08)} className="relative rounded-[24px] border border-line bg-card p-7">
              <span className="flex items-center justify-between"><span className="grid size-11 place-items-center rounded-2xl bg-accs text-acc"><I className="size-5" /></span><span className="font-mono text-[12px] text-mut">0{j + 1}</span></span>
              <h3 className="mt-8 text-[20px] font-medium tracking-[-0.01em] text-ink">{t}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink2">{d}</p>
            </motion.li>
          ))}
        </ol>
      </Section>

      <Precos only={['pres', 'sites', 'marca']} id="precos-presenca" k="Pacotes de presença digital" title={<>Do Google ao site, <span className="serif text-acc">com preço na tela.</span></>} />

      <Section id="oab" label="Regras da OAB">
        <motion.div {...reveal()} className="grid gap-8 rounded-[32px] border border-line bg-card p-8 md:grid-cols-[auto_1fr] md:items-center md:p-12">
          <span className="grid size-16 place-items-center rounded-2xl bg-accs text-acc"><Layers className="size-7" /></span>
          <div>
            <h2 className="text-[clamp(24px,2.6vw,34px)] font-medium tracking-[-0.03em] text-ink">Dentro das regras de publicidade da advocacia.</h2>
            <p className="mt-3 max-w-[70ch] text-[16px] leading-relaxed text-ink2">Tudo segue o Provimento 205/2021 do Conselho Federal da OAB: conteúdo informativo e sóbrio, sem promessa de resultado e sem preço de honorários. Campanhas medidas por conversas, não por curtidas.</p>
          </div>
        </motion.div>
      </Section>
      <Faq group="presenca" k="Presença digital · perguntas" title={<>Antes de <span className="serif text-acc">aparecer.</span></>} />
      <OtherFronts current="pr" />
    </div>
  )
}
