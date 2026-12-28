import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import CardNav from '@/components/ui/card-nav'
import { TextEffect } from '@/components/ui/text-effect'
import { Wordmark } from '@/components/Wordmark'
import { DOORS } from '@/components/doors'
import { OF, rota, rx, type Door } from '@/data/quiz'

const EASE = [0.16, 1, 0.3, 1] as const

const PANELS: { k: Door; n: string; title: string; d: string; items: string[]; cta: string; href: string }[] = [
  { k: 'ed', n: '01', title: 'Quero desenvolver meu escritório', d: 'Mentoria, Caixa Forte e cursos com quem viveu a gestão de um escritório por dentro.', items: ['Mentoria Virada Estratégica', 'Caixa Forte', 'Cursos rápidos'], cta: 'Entrar na educação', href: 'https://ellenconrado.com' },
  { k: 'bx', n: '02', title: 'Quero organizar minha advocacia', d: 'Processos, prazos, clientes e financeiro num só painel. Nasceu para quem advoga por famílias.', items: ['Casos e processos', 'Financeiro', 'Centro de Inteligência'], cta: 'Testar o 7Box', href: 'https://www.7bx.com.br' },
  { k: 'tc', n: '03', title: 'Quero automatizar minha rotina', d: 'Estagiários de IA no padrão do seu escritório, agendamento, automações e aplicativos sob medida.', items: ['Estagiários de IA', 'Agendamento e automações', 'Aplicativos'], cta: 'Falar com o Luiggi', href: '#tecnologia' },
  { k: 'pr', n: '04', title: 'Quero ser encontrado', d: 'Perfil da Empresa no Google, sites, landing pages, identidade visual e campanhas.', items: ['Google', 'Sites e landing pages', 'Tráfego pago'], cta: 'Ver presença digital', href: '#presenca' },
]

export function Site({ answers, mode }: { answers: number[][] | null; mode: 'light' | 'dark' }) {
  const R = answers ? rx(answers) : null
  const rec: Door | null = answers ? OF[rota(answers)[0]].door : null
  const [open, setOpen] = useState<Door>(rec || 'ed')

  return (
    <div className="relative">
      <div className="fixed inset-x-0 top-3 z-50 px-3">
        <CardNav
          logo={<Wordmark className="h-[15px] w-auto" />} logoAlt="Seven" logoHref="#"
          theme={mode} surface="glass" maxWidth={1040} cardHeight={190} cardEffect="rise"
          cta={{ label: 'Ver preços', href: '#precos' }} accentColor={mode === 'dark' ? '#9A86FF' : '#15122B'}
          items={[
            { label: 'Educação', description: 'Mentoria, comunidade e cursos com Ellen Conrado.', bgColor: '#F6ECE2', textColor: '#3A1422', links: [{ label: 'Mentoria', href: 'https://ellenconrado.com' }, { label: 'Caixa Forte', href: 'https://ellenconrado.com' }, { label: 'Cursos', href: 'https://ellenconrado.com' }] },
            { label: '7Box', description: 'O software jurídico do ecossistema.', bgColor: '#120B33', textColor: '#FFFFFF', links: [{ label: 'Conhecer o 7Box', href: 'https://www.7bx.com.br' }, { label: 'Entrar no app', href: 'https://app.7bx.com.br' }] },
            { label: 'Tecnologia', description: 'IA, automações e aplicativos com o Luiggi.', bgColor: '#0E1838', textColor: '#E9EDFF', links: [{ label: 'Estagiários de IA', href: '#tecnologia' }, { label: 'Automações', href: '#tecnologia' }, { label: 'Aplicativos', href: '#tecnologia' }] },
            { label: 'Presença', description: 'Google, sites e campanhas.', bgColor: '#FBE6EC', textColor: '#4A1028', links: [{ label: 'Perfil no Google', href: '#presenca' }, { label: 'Sites', href: '#presenca' }, { label: 'Tráfego', href: '#presenca' }] },
          ]}
        />
      </div>

      {/* HERO: tipografia editorial, sem figura do lado, sem selo */}
      <section className="mx-auto max-w-[1240px] px-5 pb-16 pt-40 md:px-10 md:pt-48">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="font-mono text-[12px] uppercase tracking-[0.16em] text-mut">
          Aceleradora de Negócios Jurídicos · desde 2025
        </motion.p>
        <h1 className="mt-6 max-w-[16ch] text-[clamp(44px,7.2vw,108px)] font-medium leading-[0.98] tracking-[-0.045em] text-ink">
          <TextEffect as="span" per="word" preset="fade-in-blur" delay={0.25} speedReveal={1.1} className="block">Tudo o que o escritório precisa para crescer,</TextEffect>
          <TextEffect as="span" per="word" preset="fade-in-blur" delay={0.75} className="serif block text-[1.06em] text-acc">num só lugar.</TextEffect>
        </h1>
        <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-[1fr_auto] md:items-end">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 1.1 }} className="max-w-[52ch] text-[17px] leading-relaxed text-ink2">
            {R ? <>Seu Raio-X deu <b className="font-medium text-ink">{R.total}/100</b> e o ponto que mais trava é <b className="font-medium text-ink">{R.low.n.toLowerCase()}</b>. A porta indicada para você já está aberta logo abaixo.</>
              : <>Educação com Ellen Conrado, o software jurídico 7Box, tecnologia sob medida e presença digital. Quatro frentes, uma equipe, o mesmo objetivo: o seu escritório funcionando.</>}
          </motion.p>
          <motion.a initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 1.2 }}
            href="#portas" className="group inline-flex h-12 items-center gap-3 self-start rounded-full bg-ink pl-6 pr-2 text-[15px] font-medium text-bg md:self-end">
            {R ? 'Ver por onde começar' : 'Escolher por onde começar'}
            <span className="grid size-8 place-items-center rounded-full bg-bg text-ink transition-transform duration-500 group-hover:translate-y-0.5"><ArrowDown className="size-4" /></span>
          </motion.a>
        </div>
      </section>

      {/* PORTAS: painéis que expandem, cada um com a identidade da sua marca */}
      <section id="portas" className="mx-auto max-w-[1240px] px-5 pb-28 md:px-10">
        <div className="flex h-auto flex-col gap-3 md:h-[560px] md:flex-row">
          {PANELS.map((p, j) => {
            const D = DOORS[p.k], isOpen = open === p.k
            return (
              <motion.a key={p.k} href={p.href} target={p.href.startsWith('http') ? '_blank' : undefined} rel="noopener"
                onMouseEnter={() => setOpen(p.k)} onFocus={() => setOpen(p.k)}
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 1.3 + j * 0.08 }}
                className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[28px] p-6 md:min-h-0 md:p-8"
                style={{ background: D.bg, color: D.ink, flex: isOpen ? 3.4 : 1, transition: 'flex 900ms cubic-bezier(.16,1,.3,1)', boxShadow: 'inset 0 0 0 1px var(--line)' }}>
                <div className="flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.14em] opacity-70">
                  <span>{p.n}</span>
                  {rec === p.k && <span className={`normal-case tracking-normal ${isOpen ? "" : "md:hidden"}`}>Indicada pelo seu Raio-X</span>}
                </div>
                <div className={`transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'md:opacity-0'}`}>{D.art}</div>
                <div className="relative mt-auto">
                  <p className={`font-mono text-[12px] uppercase tracking-[0.14em] opacity-70 ${isOpen ? '' : 'md:hidden'}`}>{D.label}</p>
                  <p className={`hidden text-[22px] font-medium leading-tight tracking-[-0.02em] ${isOpen ? '' : 'md:block'}`} style={p.k === 'ed' ? D.titleStyle : undefined}>{D.name}</p>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[1fr] opacity-100 md:grid-rows-[0fr] md:opacity-0'}`}>
                    <div className="overflow-hidden md:min-w-[440px]">
                      <h3 className="mt-3 max-w-[16ch] text-[30px] font-medium leading-[1.05] tracking-[-0.035em] md:text-[40px]" style={p.k === 'ed' ? D.titleStyle : undefined}>{p.title}</h3>
                      <p className="mt-4 max-w-[40ch] text-[15.5px] leading-relaxed opacity-80">{p.d}</p>
                      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[14px] opacity-80">{p.items.map(t => <li key={t}>{t}</li>)}</ul>
                      <span className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14.5px] font-medium" style={{ background: D.btn, color: D.btnInk }}>{p.cta}<ArrowUpRight className="size-4" /></span>
                    </div>
                  </div>
                </div>
              </motion.a>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-32 md:px-10">
        <div className="rounded-[28px] border border-dashed border-line2 p-8 md:p-12">
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-mut">Protótipo da abertura · o resto do site vem depois da sua aprovação</p>
          <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-ink2">Aqui termina a amostra: teste, resultado, transição, cabeçalho e as quatro portas. As referências, o plano de cada seção e os componentes de cada biblioteca estão na página de direção.</p>
          <a href="#referencias" className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-line2 px-5 text-[14.5px] font-medium text-ink hover:bg-card">Ver referências e plano<ArrowUpRight className="size-4" /></a>
        </div>
      </section>
    </div>
  )
}
