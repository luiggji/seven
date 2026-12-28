import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowUpRight, Check, ClipboardCheck, FileText, MessageCircle, MapPin, MonitorSmartphone, Plus, Scale, Search, ShieldCheck, Smartphone, Workflow } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Beam, Rings, Spot, Tilt, Words } from '@/components/ui/fx'
import { Minuta, SearchMap } from '@/components/visuals'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'
import { Precos } from '@/components/Shop'
import { AREAS, IA, PK, brl, iaFull, iaMo, lancOn, lp } from '@/data/catalog'
import { cart, useCart } from '@/data/cart'
import { href } from '@/lib/router'

const PF = { fontFamily: 'var(--font-ellen)', fontStyle: 'italic', fontWeight: 500 } as const
const chip = (t: string, cls: string, d: number, tone = 'bg-white/80 text-[#1F1440]') => (
  <motion.span key={t} initial={{ opacity: 0, scale: 0.85, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: d }}
    className={`absolute z-10 flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium shadow-[0_12px_30px_-12px_rgba(40,20,80,.35)] backdrop-blur ${tone} ${cls}`}>
    <Check className="size-3.5" />{t}
  </motion.span>
)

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
      <section aria-labelledby="h-ed" className="relative isolate overflow-hidden pt-[72px] lg:min-h-[100svh]">
        <div className="relative h-[52svh] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%]">
          <motion.img src="assets/img/ed-desk.webp" srcSet="assets/img/ed-desk-m.webp 1000w, assets/img/ed-desk.webp 2000w" sizes="(min-width: 1024px) 60vw, 100vw" alt="Ellen Conrado no escritório, olhando para a câmera"
            className="absolute inset-0 size-full object-cover" style={{ objectPosition: '44% 28%' }} initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.6, ease: EASE }} />
          <span className="absolute inset-0 hidden lg:block" style={{ background: 'linear-gradient(90deg, var(--e-bg) 0%, color-mix(in srgb, var(--e-bg) 70%, transparent) 22%, transparent 55%)' }} />
          <span className="absolute inset-0 lg:hidden" style={{ background: 'linear-gradient(180deg, transparent 55%, var(--e-bg))' }} />
        </div>
        <div className="relative mx-auto flex max-w-[1400px] flex-col justify-center px-5 pb-16 md:px-10 lg:min-h-[calc(100svh-72px)] lg:pb-10">
          <div className="max-w-[560px]">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="font-mono text-[12px] uppercase tracking-[0.16em]" style={{ color: 'var(--e-ink2)' }}>Educação · com Ellen Conrado</motion.p>
            <h1 id="h-ed" className="mt-6 text-[clamp(48px,6vw,100px)] leading-[0.98] tracking-[-0.03em]" style={PF}><Words text="Gestão se aprende com quem já fez." delay={0.15} step={0.07} /></h1>
            <motion.p initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: 0.6 }} className="mt-8 max-w-[46ch] text-[18px] leading-relaxed" style={{ color: 'var(--e-ink2)' }}>Mentoria, comunidade e cursos para advogados que querem um escritório organizado: atendimento, proposta, honorários, equipe e números. A Ellen ensina o que aplica.</motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.75 }} className="mt-10 flex flex-wrap gap-3">
              <a href="#formatos" className="group inline-flex h-[52px] items-center gap-2 rounded-full px-6 text-[15px] font-medium transition active:scale-[.98]" style={{ background: 'var(--e-ink)', color: 'var(--e-bg)' }}>Ver os formatos<ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" /></a>
              <a href="https://ellenconrado.com/diagnostico/" target="_blank" rel="noopener" className="inline-flex h-[52px] items-center gap-2 rounded-full border px-6 text-[15px] font-medium backdrop-blur" style={{ borderColor: 'var(--e-line)' }}>Diagnóstico gratuito<ArrowUpRight className="size-4" /></a>
            </motion.div>
            <motion.dl initial="h" animate="v" variants={{ v: { transition: { staggerChildren: 0.1, delayChildren: 0.95 } } }} className="mt-12 grid max-w-[520px] grid-cols-3 gap-4 border-t pt-6" style={{ borderColor: 'var(--e-line)' }}>
              {[['4', 'pós-graduações'], ['7Box', 'criado por ela'], ['Ao vivo', 'mentoria em grupo']].map(([a, b]) => (
                <motion.div key={b} variants={{ h: { opacity: 0, y: 8 }, v: { opacity: 1, y: 0 } }}><dt className="text-[26px] leading-none" style={PF}>{a}</dt><dd className="mt-1.5 text-[13px]" style={{ color: 'var(--e-ink2)' }}>{b}</dd></motion.div>
              ))}
            </motion.dl>
          </div>
        </div>
      </section>

      <section id="formatos" aria-labelledby="h-form" className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1240px]">
          <motion.p {...reveal()} className="font-mono text-[12px] uppercase tracking-[0.16em]" style={{ color: 'var(--e-ink2)' }}>Formatos</motion.p>
          <motion.h2 {...reveal(0.05)} id="h-form" className="mt-4 max-w-[16ch] text-[clamp(36px,4.6vw,64px)] leading-[1.02]" style={PF}>Escolha como você quer aprender.</motion.h2>
          <div className="mt-14 grid gap-3 md:grid-cols-2">
            {ED.map((o, j) => (
              <motion.a key={o.n} {...reveal(j * 0.06)} href={o.href} target="_blank" rel="noopener" className="group relative flex min-h-[280px] flex-col overflow-hidden rounded-[28px] border p-8 md:p-10" style={{ borderColor: 'var(--e-line)' }}>
                <span className="absolute inset-0 -z-0 origin-bottom scale-y-0 transition-transform duration-700 ease-out-expo group-hover:scale-y-100" style={{ background: 'var(--e-ink)' }} />
                <span className="relative flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.14em] transition-colors duration-500 group-hover:text-[var(--e-bg)]"><span style={{ color: 'var(--e-acc)' }} className="transition-colors duration-500 group-hover:!text-[var(--e-bg)]">{o.meta}</span><span className="opacity-50">0{j + 1}</span></span>
                <span className="relative mt-auto block text-[clamp(28px,2.8vw,38px)] leading-tight transition-colors duration-500 group-hover:text-[var(--e-bg)]" style={PF}>{o.n}</span>
                <span className="relative mt-3 block max-w-[44ch] text-[15.5px] leading-relaxed opacity-75 transition-colors duration-500 group-hover:text-[var(--e-bg)]">{o.d}</span>
                <span className="relative mt-6 inline-flex items-center gap-2 text-[15px] font-medium transition-colors duration-500 group-hover:text-[var(--e-bg)]">{o.cta}<ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </motion.a>
            ))}
          </div>
          <p className="mt-6 text-[14px]" style={{ color: 'var(--e-ink2)' }}>Valores, turmas e condições atualizadas ficam no site da Ellen, ellenconrado.com.</p>
        </div>
      </section>

      <section aria-labelledby="h-sobre" className="px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[32px] md:grid-cols-[1.05fr_.95fr]" style={{ background: 'var(--e-card)' }}>
          <div className="relative min-h-[360px] overflow-hidden">
            <motion.img initial={{ scale: 1.1 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }} src="assets/img/ed-laptop-m.webp" srcSet="assets/img/ed-laptop-m.webp 1000w, assets/img/ed-laptop.webp 2000w" sizes="(min-width: 768px) 50vw, 100vw" alt="Ellen Conrado trabalhando no notebook, com a estátua da Justiça sobre a mesa" loading="lazy" className="absolute inset-0 size-full object-cover" style={{ objectPosition: '45% 45%' }} />
          </div>
          <div className="flex flex-col p-8 md:p-14">
            <p className="font-mono text-[12px] uppercase tracking-[0.16em]" style={{ color: 'var(--e-ink2)' }}>Quem ensina</p>
            <h2 id="h-sobre" className="mt-5 text-[clamp(40px,4.4vw,60px)] leading-none" style={PF}>Ellen Conrado</h2>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed">Advogada, conhece a gestão de um escritório por dentro. Transformou a própria rotina em método e no 7Box, o software jurídico que hoje ajuda outros escritórios a operar no claro.</p>
            <ul className="mt-8 grid gap-3 text-[15.5px]">
              {['Pós-graduada em Direito de Família', 'Pós-graduada em Direito Imobiliário', 'Pós-graduada em Gestão de Escritório', 'Pós-graduada em Psicanálise', 'Criadora do 7Box'].map((t, j) => <motion.li key={t} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: j * 0.07 }} className="flex items-center gap-3 border-b pb-3" style={{ borderColor: 'var(--e-line)' }}><Check className="size-4 shrink-0" style={{ color: 'var(--e-acc)' }} />{t}</motion.li>)}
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
        <motion.div {...reveal()} className="relative rounded-[30px] border border-line bg-card p-6 md:p-10" style={{ boxShadow: 'var(--shadow)' }}>
          <Beam size={160} duration={9} />
          <p className="eyebrow">Monte o seu</p>
          <h2 className="mt-4 text-[clamp(30px,3.4vw,46px)] font-medium leading-[1.04] tracking-[-0.035em] text-ink">Em quais áreas ele vai trabalhar?</h2>
          <p className="mt-3 text-[15.5px] text-ink2">Cada área a mais soma {brl(IA.extra)} na implantação e {brl(IA.mExtra)} na manutenção.</p>
          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Áreas do direito">
            {AREAS.map(a => {
              const on = areas.includes(a)
              return <motion.button key={a} type="button" whileTap={{ scale: 0.94 }} onClick={() => tog(a)} aria-pressed={on} className={`inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-[14.5px] font-medium transition-colors duration-200 ${on ? 'btn-ink border-transparent' : 'border-line2 text-ink hover:bg-bg'}`}>{on ? <Check className="size-3.5" /> : <Plus className="size-3.5 text-mut" />}{a}</motion.button>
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
            <button type="button" disabled={!areas.length} onClick={() => cart.add('ia', areas)} className="btn-ink inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition active:scale-[.97] disabled:opacity-40">{inCart ? 'Atualizar no carrinho' : 'Adicionar ao carrinho'}<Plus className="size-4" /></button>
          </div>
        </motion.div>
        <motion.aside {...reveal(0.06)} className="flex flex-col gap-3">
          <div className="rounded-[30px] bg-[#1F1440] p-7 text-[#EDE6FF]">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-white/55">Está incluso</p>
            <ul className="mt-5 grid gap-3 text-[15px]">{PK.ia.inc.map(t => <li key={t} className="flex items-start gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-[#C9B1FF]" />{t}</li>)}</ul>
          </div>
          <div className="rounded-[30px] border border-line bg-card p-7">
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
      <section aria-labelledby="h-tc" data-mode="light" className="relative isolate overflow-hidden pt-[72px] text-[#1F1440]" style={{ background: 'radial-gradient(80% 90% at 72% 50%, #F3E9FF, #E9D9FC 55%, #DCC7FA)' }}>
        <div className="mx-auto grid max-w-[1400px] gap-6 px-5 pb-16 pt-6 md:px-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-10 lg:pb-10">
          <div className="order-2 lg:order-1">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="font-mono text-[12px] uppercase tracking-[0.16em] text-[#1F1440]/55">Tecnologia · Estagiário de IA</motion.p>
            <h1 id="h-tc" className="mt-6 text-[clamp(44px,5.2vw,86px)] font-medium leading-[0.98] tracking-[-0.055em]">
              <Words text="Um estagiário que escreve" className="block" delay={0.1} />
              <motion.span className="serif block text-[#6B3FD9]" initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}>no seu padrão.</motion.span>
            </h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-8 max-w-[46ch] text-[18px] leading-relaxed text-[#1F1440]/75">Ele aprende com as suas peças-modelo, usa o seu papel timbrado e escreve a minuta. Você revisa e assina. As peças parecidas param de tomar a sua semana.</motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.75 }} className="mt-10 flex flex-wrap gap-3">
              <a href="#montar" className="group inline-flex h-[52px] items-center gap-2 rounded-full bg-[#1F1440] px-6 text-[15px] font-medium text-white transition active:scale-[.98]">Montar o meu, a partir de {brl(lp(IA.base))}<ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" /></a>
              <a href="#como" className="inline-flex h-[52px] items-center rounded-full border border-[#1F1440]/20 bg-white/40 px-6 text-[15px] font-medium backdrop-blur hover:bg-white/70">Ver como funciona</a>
            </motion.div>
          </div>
          <div className="relative order-1 mx-auto aspect-square w-full max-w-[600px] lg:order-2">
            <motion.div initial={{ opacity: 0, scale: 0.9, filter: 'blur(14px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.3, ease: EASE, delay: 0.1 }} className="size-full">
              <Tilt className="size-full" max={8}><img src="assets/front/tec.webp" alt="Camadas de vidro com um chip de circuito: a tecnologia por trás do estagiário" className="size-full object-contain [mask-image:radial-gradient(circle_at_50%_50%,#000_58%,transparent_72%)]" /></Tilt>
            </motion.div>
            {chip('Sua peça-modelo', 'left-0 top-[18%] md:-left-4', 1.1)}
            {chip('Seu papel timbrado', 'right-0 top-[46%] md:-right-2', 1.3)}
            {chip('Minuta pronta para revisar', 'bottom-[10%] left-[8%]', 1.5)}
          </div>
        </div>
      </section>

      <Section id="como" label="Como funciona">
        <div className="grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <div>
            <SH className="md:grid-cols-1" k="Como funciona" title={<>Do modelo à minuta, <span className="serif text-acc">em minutos.</span></>} />
            <ol className="mt-10 grid gap-3">
              {[['Você envia os seus modelos', 'De 3 a 10 peças por área, sem dados de clientes, e o papel timbrado.'], ['A gente monta e instala', 'O estagiário aprende o seu método de redação e vai para a sua conta do Claude.'], ['Você pede, ele escreve', 'A minuta sai no seu padrão. A revisão e a assinatura continuam sendo suas.']].map(([t, d], j) => (
                <motion.li key={t} {...reveal(j * 0.08)} className="flex gap-4 rounded-2xl border border-line bg-card p-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accs font-mono text-[13px] text-acc">0{j + 1}</span>
                  <span><span className="block text-[17px] font-medium text-ink">{t}</span><span className="mt-1 block text-[14.5px] leading-relaxed text-ink2">{d}</span></span>
                </motion.li>
              ))}
            </ol>
          </div>
          <motion.div {...reveal(0.1)} className="relative rounded-[32px] p-6 md:p-10" style={{ background: 'radial-gradient(80% 80% at 50% 30%, #2B1E63, #15122B)' }}>
            <Minuta className="mx-auto aspect-[4/5] w-full max-w-[460px]" />
            <p className="mt-4 text-center text-[12.5px] text-white/50">Exemplo de minuta, com nomes fictícios.</p>
          </motion.div>
        </div>
      </Section>

      <Section id="beneficios" label="O que muda">
        <SH k="O que muda na sua semana" title={<>Menos tempo redigindo. <span className="serif text-acc">Mais tempo advogando.</span></>} />
        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BEN.map(([I, t, d], j) => (
            <motion.div key={t} {...reveal(j * 0.06)}>
              <Spot className="h-full rounded-[24px]">
                <article className="h-full rounded-[24px] border border-line bg-card p-7">
                  <span className="grid size-11 place-items-center rounded-2xl bg-accs text-acc"><I className="size-5" /></span>
                  <h3 className="mt-8 text-[19px] font-medium tracking-[-0.01em] text-ink">{t}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink2">{d}</p>
                </article>
              </Spot>
            </motion.div>
          ))}
        </div>
      </Section>

      <Builder />

      <Section id="outras" label="Outras soluções">
        <SH k="Além do estagiário" title={<>Automação e aplicativos <span className="serif text-acc">sob medida.</span></>} lead="Tarefas repetitivas automatizadas e ferramentas próprias para o que os sistemas prontos não resolvem." />
        <div className="mt-14 grid gap-3 md:grid-cols-2">
          {[
            { id: 'diag', I: Workflow, t: 'Automações sob medida', price: brl(PK.diag.p), sub: `diagnóstico · projetos a partir de ${brl(PK.diag.proj || 0)}` },
            { id: 'proto', I: Smartphone, t: 'Aplicativo sob medida', price: brl(PK.proto.p), sub: `protótipo · projetos a partir de ${brl(PK.proto.proj || 0)}` },
          ].map(({ id, I, t, price, sub }, j) => (
            <motion.div key={id} {...reveal(j * 0.06)}>
              <Spot className="h-full rounded-[26px]">
                <article className="flex h-full flex-col rounded-[26px] border border-line bg-card p-8">
                  <I className="size-6 text-acc" />
                  <h3 className="mt-7 text-[24px] font-medium tracking-[-0.02em] text-ink">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink2">{PK[id].d}</p>
                  <ul className="mt-5 grid gap-2 border-t border-line pt-5">{PK[id].inc.slice(0, 4).map(x => <li key={x} className="flex items-start gap-2 text-[14px] text-ink"><Check className="mt-0.5 size-3.5 shrink-0 text-acc" />{x}</li>)}</ul>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-8">
                    <div><p className="text-[28px] font-medium tracking-[-0.03em] text-ink">{price}</p><p className="text-[12.5px] text-mut">{sub}</p></div>
                    <motion.button whileTap={{ scale: 0.9 }} type="button" onClick={() => cart.add(id)} aria-label={`Adicionar ${t} ao carrinho`} className="btn-ink inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-medium">{cart.has(id) ? <Check className="size-4" /> : <Plus className="size-4" />}Carrinho</motion.button>
                  </div>
                </article>
              </Spot>
            </motion.div>
          ))}
        </div>
        <motion.div {...reveal()} className="mt-3 flex flex-col gap-4 rounded-[26px] bg-[#1F1440] p-7 text-[#EDE6FF] md:flex-row md:items-center md:justify-between md:p-9">
          <p className="max-w-[60ch] text-[17px] leading-relaxed"><b className="font-medium">Feito pelo Luiggi</b>, que construiu o 7Box. Você explica o problema do escritório e conversa direto com quem vai resolver, sem intermediário.</p>
          <a href={href('contato')} className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-[#1F1440]">Contar o meu caso<ArrowUpRight className="size-4" /></a>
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
      <section aria-labelledby="h-pr" data-mode="light" className="relative isolate overflow-hidden pt-[72px] text-[#3A1420]" style={{ background: 'radial-gradient(80% 90% at 70% 50%, #FFDCD3, #FBC7BF 55%, #F4B0AA)' }}>
        <div className="mx-auto grid max-w-[1400px] gap-6 px-5 pb-16 pt-6 md:px-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-10 lg:pb-10">
          <div className="order-2 lg:order-1">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="font-mono text-[12px] uppercase tracking-[0.16em] text-[#3A1420]/55">Presença digital</motion.p>
            <h1 id="h-pr" className="mt-6 text-[clamp(44px,5.2vw,86px)] font-medium leading-[0.98] tracking-[-0.055em]">
              <Words text="Antes de ligar, o cliente" className="block" delay={0.1} />
              <motion.span className="serif block text-[#B8325A]" initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}>pesquisa você.</motion.span>
            </h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-8 max-w-[46ch] text-[18px] leading-relaxed text-[#3A1420]/75">Ficha no Google, página, site e identidade visual feitos juntos, para quem procura encontrar os dados certos e chegar até você pelo WhatsApp.</motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.75 }} className="mt-10 flex flex-wrap gap-3">
              <a href="#precos-presenca" className="group inline-flex h-[52px] items-center gap-2 rounded-full bg-[#3A1420] px-6 text-[15px] font-medium text-white transition active:scale-[.98]">Ver os pacotes<ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" /></a>
              <a href={href('contato')} className="inline-flex h-[52px] items-center rounded-full border border-[#3A1420]/20 bg-white/40 px-6 text-[15px] font-medium backdrop-blur hover:bg-white/70">Falar com a Seven</a>
            </motion.div>
          </div>
          <div className="relative order-1 mx-auto aspect-square w-full max-w-[600px] lg:order-2">
            <Rings className="bottom-[12%] left-1/2 h-[30%] w-[78%] -translate-x-1/2" color="rgba(255,255,255,.75)" />
            <motion.div initial={{ opacity: 0, y: -60, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.2 }} className="size-full">
              <Tilt className="size-full" max={8}><img src="assets/front/pres.webp" alt="Pino de mapa em vidro rosa sobre círculos: o seu escritório marcado no mapa" className="size-full object-contain [mask-image:radial-gradient(circle_at_50%_50%,#000_60%,transparent_73%)]" /></Tilt>
            </motion.div>
            {chip('Ficha no Google', 'left-0 top-[16%] md:-left-4', 1.1, 'bg-white/80 text-[#3A1420]')}
            {chip('Página com WhatsApp', 'right-0 top-[42%] md:-right-2', 1.3, 'bg-white/80 text-[#3A1420]')}
            {chip('Dentro das regras da OAB', 'bottom-[8%] left-[6%]', 1.5, 'bg-white/80 text-[#3A1420]')}
          </div>
        </div>
      </section>

      <Section id="caminho" label="O caminho de quem procura">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <SH className="md:grid-cols-1" k="O caminho de quem procura" title={<>Três passos entre a dúvida <span className="serif text-acc">e a sua conversa.</span></>} />
            <ol className="mt-10 grid gap-3">
              {CAMINHO.map(([I, t, d], j) => (
                <motion.li key={t} {...reveal(j * 0.08)} className="flex gap-4 rounded-2xl border border-line bg-card p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accs text-acc"><I className="size-[18px]" /></span>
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

      <Precos only={['pres', 'sites', 'marca']} id="precos-presenca" k="Pacotes de presença digital" title={<>Do Google ao site, <span className="serif text-acc">com preço na tela.</span></>} />

      <Section id="oab" label="Regras da OAB">
        <motion.div {...reveal()} className="relative grid gap-8 overflow-hidden rounded-[32px] border border-line bg-card p-8 md:grid-cols-[auto_1fr] md:items-center md:p-12">
          <Beam size={140} duration={10} from="#F08A9B" to="var(--acc)" />
          <span className="grid size-16 place-items-center rounded-2xl bg-accs text-acc"><ShieldCheck className="size-7" /></span>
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
