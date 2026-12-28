import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Bell, BrainCircuit, CalendarCheck, Check, Columns3, FileText, Folder, Globe, Handshake, LayoutDashboard, MessageCircle, Navigation, Phone, Plus, Scale, Smartphone, Target, Users, Wallet, Workflow } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Heatmap } from '@/components/Heatmap'
import { GH_TOTAL } from '@/data/github'
import { AREAS, IA, PK, brl, iaFull, iaMo, lancOn, lp, today } from '@/data/catalog'
import { cart, useCart } from '@/data/cart'

export const goTab = (k: string) => { window.dispatchEvent(new CustomEvent('seven:tab', { detail: k })) }

/* ───────────────────────── EDUCAÇÃO · Ellen Conrado ───────────────────────── */
const ED: { n: string; d: string; meta: string; href: string }[] = [
  { n: 'Mentoria Virada Estratégica', d: 'Turma pequena e encontros ao vivo com a Ellen para organizar o caminho do primeiro contato até a proposta.', meta: 'Mentoria em grupo', href: 'https://ellenconrado.com/mentoria/' },
  { n: 'Caixa Forte', d: 'Comunidade de gestão com um tema por mês e encontro ao vivo toda semana: financeiro, IA, processos, atendimento e honorários.', meta: 'Abre em 18/01/2027', href: 'https://ellenconrado.com/caixa-forte/' },
  { n: 'Cursos rápidos', d: 'Aulas curtas, com prévia gratuita, para aprender gestão no seu ritmo.', meta: 'No seu ritmo', href: 'https://ellenconrado.com/#vitrine' },
  { n: 'Diagnóstico gratuito', d: 'Mostra o maior gargalo do escritório e em que etapa o cliente se perde.', meta: 'Gratuito', href: 'https://ellenconrado.com/diagnostico/' },
]
export function Educacao() {
  return (
    <section id="educacao" aria-labelledby="h-ed" className="ed-scope px-3 py-3 md:px-5 md:py-5">
      <div className="mx-auto grid max-w-[1400px] overflow-hidden rounded-[32px] md:grid-cols-[.92fr_1.08fr]" style={{ background: 'var(--e-bg)', color: 'var(--e-ink)' }}>
        <div className="relative min-h-[440px] md:min-h-[760px]">
          <img src="assets/img/ed-reading-m.webp" srcSet="assets/img/ed-reading-m.webp 1000w, assets/img/ed-reading.webp 2000w" sizes="(min-width: 768px) 46vw, 100vw" alt="Ellen Conrado lendo um livro de Direito de Família" loading="lazy" className="absolute inset-0 size-full object-cover" style={{ objectPosition: '50% 22%' }} />
          <div className="absolute inset-x-0 bottom-0 p-6 text-[#FAF5EE] md:p-8" style={{ background: 'linear-gradient(180deg, transparent, rgba(30,10,16,.78))' }}>
            <p style={{ fontFamily: 'var(--font-ellen)', fontStyle: 'italic' }} className="text-[26px] leading-none">Ellen Conrado</p>
            <p className="mt-2 text-[13.5px] opacity-80">Advogada e mentora de advogados</p>
          </div>
        </div>
        <div className="flex flex-col p-7 md:p-14">
          <motion.p {...reveal()} className="font-mono text-[12px] uppercase tracking-[0.16em]" style={{ color: 'var(--e-ink2)' }}>01 · Educação</motion.p>
          <motion.h2 {...reveal(0.05)} id="h-ed" className="mt-5 max-w-[14ch] text-[clamp(38px,4.8vw,68px)] leading-[1.02] tracking-[-0.03em]" style={{ fontFamily: 'var(--font-ellen)', fontStyle: 'italic', fontWeight: 500 }}>Gestão se aprende com quem já fez.</motion.h2>
          <motion.p {...reveal(0.1)} className="mt-6 max-w-[52ch] text-[17px] leading-relaxed" style={{ color: 'var(--e-ink2)' }}>
            A Ellen é pós-graduada em Direito de Família, Direito Imobiliário, Gestão de Escritório e Psicanálise, e criou o 7Box a partir da própria rotina. Na educação, ensina o que aplica: atendimento, consulta, proposta, honorários e números.
          </motion.p>
          <ul className="mt-10 border-t" style={{ borderColor: 'var(--e-line)' }}>
            {ED.map((o, j) => (
              <motion.li key={o.n} {...reveal(0.06 * j)} className="border-b" style={{ borderColor: 'var(--e-line)' }}>
                <a href={o.href} target="_blank" rel="noopener" className="group grid grid-cols-[1fr_auto] items-start gap-4 py-5">
                  <span>
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-[21px] font-medium tracking-[-0.02em]">{o.n}</span>
                      <span className="font-mono text-[11.5px] uppercase tracking-[0.12em]" style={{ color: 'var(--e-acc)' }}>{o.meta}</span>
                    </span>
                    <span className="mt-1.5 block max-w-[52ch] text-[15px] leading-relaxed" style={{ color: 'var(--e-ink2)' }}>{o.d}</span>
                  </span>
                  <span className="mt-1 grid size-10 place-items-center rounded-full border transition-colors duration-300 group-hover:bg-[var(--e-ink)] group-hover:text-[var(--e-bg)]" style={{ borderColor: 'var(--e-line)' }}><ArrowUpRight className="size-4" /></span>
                </a>
              </motion.li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-4 pt-10">
            <a href="https://ellenconrado.com" target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium" style={{ background: 'var(--e-ink)', color: 'var(--e-bg)' }}>Conhecer em ellenconrado.com<ArrowUpRight className="size-4" /></a>
            <span className="text-[14px]" style={{ color: 'var(--e-ink2)' }}>Valores e turmas no site da Ellen</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── 7BOX · software jurídico ───────────────────────── */
const MOD: { n: string; d: string; I: typeof Bell }[] = [
  { n: 'Meu Painel', d: 'Metas, TackScore e ranking da equipe.', I: LayoutDashboard },
  { n: 'Painel de Trabalho', d: 'Tarefas em Kanban, lista ou calendário.', I: Columns3 },
  { n: 'Negócios', d: 'CRM jurídico com funil e motivos de perda.', I: Handshake },
  { n: 'Contatos', d: 'Clientes e partes num cadastro só.', I: Users },
  { n: 'Central de Intimações', d: 'As intimações reunidas num lugar.', I: Bell },
  { n: 'Studio de Documentos', d: 'Documentos do escritório organizados.', I: FileText },
  { n: 'Financeiro', d: 'O dinheiro do escritório em um painel.', I: Wallet },
  { n: 'Gestão Estratégica', d: 'A visão de dono sobre a operação.', I: Target },
]
export function SeteBox() {
  return (
    <section id="setebox" aria-labelledby="h-bx" className="relative overflow-hidden bg-[#120B33] px-5 py-24 text-white md:px-10 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <img src="assets/7box-logo.svg" alt="7Box" className="h-7 w-auto" />
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-white/55">02 · Software jurídico</p>
        </div>
        <motion.h2 {...reveal()} id="h-bx" className="mt-12 max-w-[16ch] text-[clamp(40px,6vw,88px)] font-medium leading-[0.98] tracking-[-0.045em]">
          Pare de operar no escuro. <span className="relative inline-block text-[#120B33]"><span className="absolute inset-x-[-0.08em] inset-y-[0.08em] -z-0 rounded-[0.12em] bg-[#F9DB5B]" aria-hidden="true" /><span className="relative">Opere no claro.</span></span>
        </motion.h2>
        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <motion.p {...reveal(0.08)} className="max-w-[54ch] text-[18px] leading-relaxed text-white/75">
            O 7Box reúne operação, financeiro e inteligência da banca num só painel e mostra, em tempo real, onde o escritório ganha e onde perde dinheiro. Nasceu para quem advoga por famílias.
          </motion.p>
          <motion.div {...reveal(0.12)} className="flex flex-wrap gap-3">
            <a href="https://www.7bx.com.br" target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#F9DB5B] px-6 text-[15px] font-medium text-[#120B33] transition hover:brightness-95">Testar 15 dias grátis<ArrowUpRight className="size-4" /></a>
            <a href="https://app.7bx.com.br" target="_blank" rel="noopener" className="inline-flex h-12 items-center rounded-full border border-white/20 px-6 text-[15px] font-medium text-white transition hover:bg-white/10">Já uso · Entrar</a>
          </motion.div>
        </div>
        <ul className="mt-12 grid grid-cols-2 border-y border-white/12 md:grid-cols-4">
          {['15 dias grátis, tudo liberado e sem cartão', 'Planos mensais, sem fidelidade', 'Migração assistida', 'Pronto para Família e Sucessões'].map((t, j) => (
            <li key={t} className={`flex items-start gap-2.5 py-5 pr-4 text-[14.5px] leading-snug text-white/80 ${j ? 'md:border-l md:border-white/12 md:pl-5' : ''} ${j % 2 ? 'border-l border-white/12 pl-4 md:pl-5' : ''}`}><Check className="mt-0.5 size-4 shrink-0 text-[#F9DB5B]" />{t}</li>
          ))}
        </ul>

        {/* Bento com os módulos reais do 7Box (descrições do site oficial) */}
        <div className="mt-16 grid gap-3 md:grid-cols-4 md:grid-rows-[auto_auto_auto]">
          <motion.article {...reveal()} className="relative overflow-hidden rounded-[26px] md:col-span-2 md:row-span-2">
            <img src="assets/img/ed-desk-m.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" style={{ objectPosition: '60% 30%' }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(18,11,51,.35), rgba(18,11,51,.96) 62%)' }} />
            <div className="relative flex h-full min-h-[460px] flex-col p-7 md:p-9">
              <span className="grid size-11 place-items-center rounded-xl bg-[#C6A1F8]/20 text-[#C6A1F8]"><BrainCircuit className="size-5" /></span>
              <div className="mt-auto">
                <h3 className="text-[30px] font-medium leading-tight tracking-[-0.03em]">Centro de Inteligência</h3>
                <p className="mt-2 max-w-[40ch] text-[15.5px] text-white/70">As perguntas que todo dono de escritório faz, respondidas com os números da própria banca:</p>
                <ul className="mt-5 grid gap-2 text-[15.5px]">
                  {['Quanto dinheiro escapou neste mês', 'Por que os clientes não fecharam', 'Qual é o melhor momento para fechar', 'Quanto o escritório deve faturar'].map(t => <li key={t} className="flex items-center gap-3 border-t border-white/10 pt-2"><span className="size-1.5 rounded-full bg-[#F9DB5B]" />{t}</li>)}
                </ul>
              </div>
            </div>
          </motion.article>
          <motion.article {...reveal(0.05)} className="rounded-[26px] bg-[#F9DB5B] p-7 text-[#120B33] md:col-span-2">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[24px] font-medium leading-tight tracking-[-0.02em]">Casos e Processos</h3>
              <Scale className="size-6 shrink-0" />
            </div>
            <p className="mt-2 max-w-[46ch] text-[15.5px] leading-relaxed text-[#120B33]/80">10 tipos de ação de Família e Sucessões já mapeados por fase, prazo e documento.</p>
            <div className="mt-5 flex flex-wrap gap-2">{['Guarda', 'Divórcio', 'Alimentos', 'Inventário', 'Partilha'].map(t => <span key={t} className="rounded-full border border-[#120B33]/20 px-3 py-1.5 text-[13.5px] font-medium">{t}</span>)}<span className="rounded-full px-1 py-1.5 text-[13.5px] text-[#120B33]/70">e outros</span></div>
          </motion.article>
          {MOD.slice(0, 2).map(({ n, d, I }, j) => (
            <motion.article key={n} {...reveal(0.08 + j * 0.04)} className="rounded-[26px] border border-white/10 bg-white/[.04] p-6">
              <I className="size-5 text-[#C6A1F8]" />
              <h3 className="mt-8 text-[18px] font-medium">{n}</h3>
              <p className="mt-1 text-[14.5px] leading-snug text-white/65">{d}</p>
            </motion.article>
          ))}
          {MOD.slice(2).map(({ n, d, I }, j) => (
            <motion.article key={n} {...reveal(0.04 * j)} className="rounded-[26px] border border-white/10 bg-white/[.04] p-6">
              <I className="size-5 text-[#C6A1F8]" />
              <h3 className="mt-8 text-[18px] font-medium">{n}</h3>
              <p className="mt-1 text-[14.5px] leading-snug text-white/65">{d}</p>
            </motion.article>
          ))}
        </div>
      </div>
      {/* faixa corrida com os módulos */}
      <div className="mt-20 flex overflow-hidden border-y border-white/10 py-5 [--duration:38s] [--gap:3rem]" aria-hidden="true">
        {[0, 1].map(k => (
          <div key={k} className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
            {['Meu Painel', 'Painel de Trabalho', 'Contatos', 'Negócios', 'Casos e Processos', 'Central de Intimações', 'Studio de Documentos', 'Financeiro', 'Centro de Inteligência', 'Gestão Estratégica'].map(t => (
              <span key={t} className="flex items-center gap-12 whitespace-nowrap text-[clamp(22px,2.6vw,34px)] font-medium tracking-[-0.03em] text-white/85">{t}<img src="assets/7box-icon.svg" alt="" className="size-6 opacity-80" /></span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

/* ───────────────────────── TECNOLOGIA · Luiggi ───────────────────────── */
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+e\s+/g, '-e-').replace(/\s+/g, '-')
function FileTree({ areas }: { areas: string[] }) {
  const list = areas.length ? areas : ['Sua área']
  const row = (pre: string, name: string, isDir = false, key?: string) => (
    <motion.li key={key || pre + name} layout initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="flex items-center gap-2 whitespace-pre">
      <span className="text-white/30">{pre}</span>{isDir ? <Folder className="size-3.5 text-[#8FA6FF]" /> : <FileText className="size-3.5 text-white/45" />}<span className={isDir ? 'text-white' : 'text-white/70'}>{name}</span>
    </motion.li>
  )
  return (
    <ul className="font-mono text-[12.5px] leading-[1.9]" aria-label="Estrutura do que você recebe">
      {row('', 'estagiario-de-ia/', true, 'root')}
      <AnimatePresence initial={false}>
        {list.map(a => [
          row('├─ ', slug(a) + '/', true, 'a' + a),
          row('│  ├─ ', 'modelos-de-peca/', true, 'm' + a),
          row('│  └─ ', 'checklist-de-documentos', false, 'c' + a),
        ])}
      </AnimatePresence>
      {row('├─ ', 'papel-timbrado', false, 'pt')}
      {row('├─ ', 'metodo-de-redacao', false, 'mr')}
      {row('└─ ', 'aula-de-uso', false, 'au')}
    </ul>
  )
}
export function Tecnologia() {
  const [areas, setAreas] = useState<string[]>(['Família e Sucessões'])
  const n = Math.max(1, areas.length), full = iaFull(n), now = lp(full), mo = iaMo(n)
  const { items } = useCart()
  const inCart = items.find(x => x.id === 'ia')
  const tog = (a: string) => setAreas(s => (s.includes(a) ? s.filter(x => x !== a) : [...s, a]))
  return (
    <Section id="tecnologia" label="Tecnologia">
      <SH k="03 · Tecnologia · com o Luiggi" title={<>Um estagiário que escreve <span className="serif text-acc">no seu padrão.</span></>} lead="Cada Estagiário de IA é montado com as suas peças-modelo, o seu papel timbrado e o seu método de redação. Ele escreve a minuta, você revisa e assina." />
      <div className="mt-14 grid gap-3 lg:grid-cols-[1.25fr_.75fr]">
        {/* Montador do estagiário */}
        <motion.div {...reveal()} className="rounded-[28px] border border-line bg-card p-6 md:p-9" style={{ boxShadow: 'var(--shadow)' }}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="text-[24px] font-medium tracking-[-0.02em] text-ink">Monte o seu Estagiário de IA</h3>
            <span className="font-mono text-[12px] text-mut">{n} {n > 1 ? 'áreas' : 'área'} escolhida{n > 1 ? 's' : ''}</span>
          </div>
          <p className="mt-2 text-[15px] text-ink2">Escolha as áreas em que ele vai trabalhar. Cada área a mais soma {brl(IA.extra)} na implantação e {brl(IA.mExtra)} na manutenção.</p>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Áreas do direito">
            {AREAS.map(a => {
              const on = areas.includes(a)
              return (
                <button key={a} type="button" onClick={() => tog(a)} aria-pressed={on}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-[14px] font-medium transition-colors duration-200 ${on ? 'border-transparent btn-ink' : 'border-line2 text-ink hover:bg-bg'}`}>
                  {on ? <Check className="size-3.5" /> : <Plus className="size-3.5 text-mut" />}{a}
                </button>
              )
            })}
          </div>
          <div className="mt-8 grid gap-6 border-t border-line pt-7 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="eyebrow !text-[11px]">Implantação · pagamento único</p>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="relative inline-flex h-[54px] items-end overflow-hidden text-[52px] font-medium leading-none tracking-[-0.05em] text-ink" aria-live="polite">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={now} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>{brl(now)}</motion.span>
                  </AnimatePresence>
                </span>
                {lancOn() && <s className="text-[16px] text-mut">{brl(full)}</s>}
              </div>
              <p className="mt-2 text-[14.5px] text-ink2">+ {brl(mo)}/mês de manutenção: ajustes, modelos novos e atualizações</p>
            </div>
            <button type="button" disabled={!areas.length} onClick={() => cart.add('ia', areas)} className="btn-ink inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition active:scale-[.97] disabled:opacity-40">
              {inCart ? 'Atualizar no pedido' : 'Adicionar ao pedido'}<Plus className="size-4" />
            </button>
          </div>
        </motion.div>
        {/* Luiggi + GitHub real */}
        <motion.div {...reveal(0.06)} className="flex flex-col rounded-[28px] bg-[#0E1838] p-6 text-[#E9EDFF] md:p-8">
          <div className="flex items-center gap-3">
            <img src="assets/luiggi.webp" alt="Luiggi" className="size-12 rounded-full object-cover" loading="lazy" />
            <div><p className="text-[16px] font-medium">Luiggi</p><p className="text-[13.5px] text-[#E9EDFF]/60">Desenvolvedor Full-Stack e Mobile</p></div>
          </div>
          <p className="mt-6 text-[46px] font-medium leading-none tracking-[-0.05em]">{GH_TOTAL.toLocaleString('pt-BR')}</p>
          <p className="mt-2 text-[14.5px] text-[#E9EDFF]/70">contribuições no GitHub nos últimos 12 meses. O gráfico abaixo é o dele, dia a dia.</p>
          <div className="mt-6 overflow-hidden"><Heatmap className="w-full" /></div>
          <div className="mt-auto pt-6"><div className="rounded-2xl border border-white/10 bg-white/[.04] p-4"><p className="mb-2 text-[12px] font-mono uppercase tracking-[0.14em] text-[#E9EDFF]/50">O que você recebe</p><FileTree areas={areas} /></div></div>
        </motion.div>
      </div>
      {/* Outras soluções de tecnologia */}
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {[
          { id: 'agenda', I: CalendarCheck, t: 'Agendamento automatizado', d: PK.agenda.d, price: `${brl(today(PK.agenda))}`, sub: lancOn() ? `de ${brl(PK.agenda.p)} · pagamento único` : 'pagamento único' },
          { id: 'diag', I: Workflow, t: 'Automações sob medida', d: PK.diag.d, price: brl(PK.diag.p), sub: `diagnóstico · projetos a partir de ${brl(PK.diag.proj || 0)}` },
          { id: 'proto', I: Smartphone, t: 'Aplicativo sob medida', d: PK.proto.d, price: brl(PK.proto.p), sub: `protótipo · projetos a partir de ${brl(PK.proto.proj || 0)}` },
        ].map(({ id, I, t, d, price, sub }, j) => (
          <motion.article key={id} {...reveal(j * 0.05)} className="flex flex-col rounded-[24px] border border-line bg-card p-6">
            <I className="size-5 text-acc" />
            <h3 className="mt-6 text-[19px] font-medium tracking-[-0.01em] text-ink">{t}</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink2">{d}</p>
            <div className="mt-auto flex items-end justify-between gap-3 pt-6">
              <div><p className="text-[24px] font-medium tracking-[-0.03em] text-ink">{price}</p><p className="text-[12.5px] text-mut">{sub}</p></div>
              <button type="button" onClick={() => cart.add(id)} aria-label={`Adicionar ${t} ao pedido`} className="grid size-11 place-items-center rounded-full border border-line2 text-ink transition hover:bg-bg">{cart.has(id) ? <Check className="size-4" /> : <Plus className="size-4" />}</button>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

/* ───────────────────────── PRESENÇA DIGITAL ───────────────────────── */
const PRES: { t: string; d: string; p: string; tab: string; I: typeof Globe }[] = [
  { t: 'Perfil da Empresa no Google', d: 'Ficha criada ou otimizada, com contatos, categorias, fotos e apoio na verificação.', p: `${brl(today(PK.google))}`, tab: 'pres', I: Navigation },
  { t: 'Google + landing page', d: 'A ficha e uma página que leva direto ao seu WhatsApp, implantadas juntas.', p: `${brl(today(PK.combo))}`, tab: 'pres', I: MessageCircle },
  { t: 'Sites', d: 'Do essencial ao site com artigos por área e integrações.', p: `a partir de ${brl(today(PK.site1))}`, tab: 'sites', I: Globe },
  { t: 'Identidade visual e campanhas', d: 'Logo, cores e peças do dia a dia. Campanhas medidas por conversas, dentro das regras da OAB.', p: `a partir de ${brl(today(PK.marca1))}`, tab: 'marca', I: Target },
]
export function Presenca() {
  return (
    <Section id="presenca" label="Presença digital" className="pt-8 md:pt-10">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
        <motion.div {...reveal()} className="relative overflow-hidden rounded-[32px]">
          <img src="assets/img/ed-phone-m.webp" srcSet="assets/img/ed-phone-m.webp 1000w, assets/img/ed-phone.webp 2000w" sizes="(min-width: 1024px) 50vw, 100vw" alt="Ellen Conrado ao telefone" loading="lazy" className="aspect-[4/5] w-full object-cover md:aspect-[5/5.4]" style={{ objectPosition: '40% 40%' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 45%, rgba(20,10,20,.55))' }} />
          {/* Cartão de exemplo de uma ficha no Google (ilustrativo) */}
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
            className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white p-5 text-[#202124] shadow-[0_24px_60px_-20px_rgba(0,0,0,.5)] md:bottom-8 md:left-8 md:right-auto md:w-[360px]">
            <div className="flex items-center justify-between"><span className="rounded-full bg-[#F1F3F4] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5F6368]">Exemplo</span><span className="text-[12px] text-[#5F6368]">Ficha no Google</span></div>
            <p className="mt-3 text-[19px] font-medium leading-tight">Seu Nome Advocacia</p>
            <p className="mt-1 text-[13.5px] text-[#5F6368]">Advogado de família · Sua cidade</p>
            <p className="mt-1 text-[13.5px]"><span className="text-[#188038]">Aberto</span> <span className="text-[#5F6368]">· horário que você define</span></p>
            <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[11.5px] text-[#1A73E8]">
              {[[Phone, 'Ligar'], [Navigation, 'Rotas'], [Globe, 'Site'], [MessageCircle, 'WhatsApp']].map(([I, t]) => { const Ic = I as typeof Phone; return <span key={t as string} className="flex flex-col items-center gap-1"><span className="grid size-9 place-items-center rounded-full border border-[#DADCE0]"><Ic className="size-4" /></span>{t as string}</span> })}
            </div>
          </motion.div>
        </motion.div>
        <div>
          <motion.p {...reveal()} className="eyebrow">04 · Presença digital</motion.p>
          <motion.h2 {...reveal(0.05)} className="mt-4 max-w-[15ch] text-[clamp(34px,4.6vw,64px)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">Antes de ligar, o cliente <span className="serif text-acc">pesquisa o seu nome.</span></motion.h2>
          <motion.p {...reveal(0.1)} className="mt-6 max-w-[48ch] text-[17px] leading-relaxed text-ink2">Ficha no Google, página, site e identidade visual feitos juntos, para quem procura encontrar os dados certos e chegar até você pelo WhatsApp. Tudo dentro das regras de publicidade da OAB.</motion.p>
          <ul className="mt-10 border-t border-line">
            {PRES.map(({ t, d, p, tab, I }, j) => (
              <motion.li key={t} {...reveal(j * 0.05)} className="border-b border-line">
                <a href="#precos" onClick={() => goTab(tab)} className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 py-5">
                  <span className="mt-0.5 grid size-10 place-items-center rounded-full bg-accs text-acc"><I className="size-[18px]" /></span>
                  <span><span className="block text-[18px] font-medium tracking-[-0.01em] text-ink">{t}</span><span className="mt-1 block text-[14.5px] leading-snug text-ink2">{d}</span></span>
                  <span className="text-right"><span className="block whitespace-nowrap text-[15px] font-medium text-ink">{p}</span><span className="mt-1 inline-flex items-center gap-1 text-[13px] text-mut transition group-hover:text-ink">ver preço<ArrowUpRight className="size-3.5" /></span></span>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
