import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, Bell, BrainCircuit, Check, Columns3, FileText, Handshake, LayoutDashboard, Scale, Target, Users, Wallet, X } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Beam, Spot, Words } from '@/components/ui/fx'
import { BoxVideo, BrowserFrame } from '@/components/visuals'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'

const Y = '#F9DB5B', LI = '#C6A1F8', V = '#1B0E4A'
const TRY = 'https://www.7bx.com.br', APP = 'https://app.7bx.com.br'

const PAIRS: [string, string][] = [
  ['Clientes escapando sem você ver', 'Cada lead e cliente sob controle no CRM'],
  ['Financeiro confuso e reativo', 'Clareza financeira em tempo real'],
  ['Operação espalhada em planilhas', 'O escritório inteiro numa só plataforma'],
  ['Equipe sem indicadores', 'A performance de cada pessoa medida'],
  ['Decisões no achismo', 'Decisões baseadas em dados reais'],
]
const INTEL: [string, string][] = [
  ['Quanto dinheiro escapou este mês', 'O impacto de prazos perdidos e negócios que não fecharam, em números.'],
  ['Por que os clientes não fecharam', 'Onde cada negociação trava no funil, antes da assinatura.'],
  ['O melhor momento para fechar', 'Os padrões que encurtam o seu ciclo de vendas.'],
  ['Quanto você vai faturar', 'Previsão de receita a partir do seu funil real.'],
]
const STEPS: [string, string, 'ok' | 'now' | 'wait'][] = [['Petição', 'protocolada', 'ok'], ['Conciliação', 'realizada', 'ok'], ['Contestação', 'prazo em 3 dias', 'now'], ['Partilha', 'aguardando', 'wait'], ['Sentença', 'aguardando', 'wait']]
const MOD: { n: string; d: string; I: typeof Bell }[] = [
  { n: 'Meu Painel', d: 'Metas, TackScore, ranking e as missões do dia.', I: LayoutDashboard },
  { n: 'Painel de Trabalho', d: 'Tarefas em Kanban, lista ou calendário.', I: Columns3 },
  { n: 'Negócios', d: 'CRM jurídico com funil e motivos de perda.', I: Handshake },
  { n: 'Contatos', d: 'Clientes e partes num cadastro só.', I: Users },
  { n: 'Casos e Processos', d: 'Cada caso com fases, prazos e documentos.', I: Scale },
  { n: 'Central de Intimações', d: 'As intimações reunidas num lugar.', I: Bell },
  { n: 'Studio de Documentos', d: 'Os documentos do escritório organizados.', I: FileText },
  { n: 'Financeiro', d: 'O que você fechou e o que entrou, lado a lado.', I: Wallet },
  { n: 'Centro de Inteligência', d: 'Onde está o dinheiro e o que fazer em seguida.', I: BrainCircuit },
  { n: 'Gestão Estratégica', d: 'A visão de dono sobre a operação.', I: Target },
]
// Planos conferidos no 7bx.com.br em 18/12/2026
const PLANS = [
  { k: 'Starter', n: 'Caixa Essencial', d: 'Assuma o controle do seu escritório', p: '397', pts: ['Até 40 processos monitorados', 'Até 3 usuários', 'Kanban, lista e calendário', 'Dashboard financeiro'] },
  { k: 'Growth', n: 'Caixa Estratégica', d: 'Transforme organização em crescimento', p: '597', pts: ['Até 80 processos monitorados', 'Até 10 usuários', 'CRM jurídico com funil', 'Gestão de equipes'] },
  { k: 'Scale', n: 'Caixa Inteligente', d: 'Pare de reagir. Comece a prever.', p: '797', hi: 'Mais escolhido', pts: ['Até 120 processos monitorados', 'Até 25 usuários', 'Previsão semanal de receita', 'Leitura automática de intimações'] },
  { k: 'Enterprise', n: 'Caixa Elite', d: 'Gerencie como uma empresa de verdade', p: '1.297', pts: ['Até 200 processos monitorados', 'Até 50 usuários', 'Modo CEO e Office Score', 'Lucro real por processo e cliente'] },
]

function TestBtn({ className = '', label = 'Testar 15 dias grátis' }: { className?: string; label?: string }) {
  return <a href={TRY} target="_blank" rel="noopener" className={`group inline-flex h-[52px] items-center gap-2 rounded-full px-6 text-[15.5px] font-medium text-[#1B0E4A] shadow-[0_10px_30px_-10px_rgba(249,219,91,.7)] transition hover:brightness-105 active:scale-[.98] ${className}`} style={{ background: 'linear-gradient(180deg, #FFD95E, #F5B301)' }}>{label}<ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
}

export function SeteBoxPage() {
  const shot = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: shot, offset: ['start end', 'start 25%'] })
  const rot = useTransform(scrollYProgress, [0, 1], [22, 0]), sc = useTransform(scrollYProgress, [0, 1], [0.88, 1]), op = useTransform(scrollYProgress, [0, 0.4], [0.4, 1])
  const [claro, setClaro] = useState(true)
  return (
    <div>
      {/* hero: o logo do 7Box num fundo vivo, com a luz do vídeo da landing passando por trás */}
      <section aria-labelledby="h-bx" className="relative isolate overflow-hidden pt-[72px] text-white" style={{ background: V }}>
        <span className="bx-glow absolute -inset-[20%] -z-10" style={{ background: 'radial-gradient(38% 42% at 22% 18%, rgba(124,77,255,.95), transparent 70%), radial-gradient(34% 40% at 86% 70%, rgba(198,161,248,.7), transparent 70%), radial-gradient(20% 22% at 80% 18%, rgba(249,219,91,.45), transparent 70%), radial-gradient(60% 50% at 50% 115%, #3B2B92, transparent 70%)' }} />
        <span className="absolute inset-0 -z-10 opacity-40 mix-blend-screen"><BoxVideo dim={0} /></span>
        <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.14]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)', backgroundSize: '48px 48px', maskImage: 'radial-gradient(ellipse at 50% 30%, #000 10%, transparent 60%)' }} />
        <div className="mx-auto flex max-w-[1240px] flex-col items-center px-5 pb-10 pt-16 text-center md:px-10 md:pt-24">
          <motion.img src="assets/7box-logo.svg" alt="7Box" initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1, ease: EASE }} className="h-11 w-auto md:h-14" />
          <h1 id="h-bx" className="mt-10 text-[clamp(42px,6.6vw,104px)] font-medium leading-[0.95] tracking-[-0.055em]">
            <Words text="Pare de operar no escuro." className="block" delay={0.2} />
            <motion.span className="block bg-clip-text pb-[0.08em] text-transparent" style={{ backgroundImage: `linear-gradient(110deg, ${LI}, #FFFFFF 40%, ${Y} 70%, ${LI})`, backgroundSize: '200% 100%', animation: 'bxshine 7s linear infinite' }} initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1, ease: EASE, delay: 0.55 }}>Opere no claro.</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.75 }} className="mt-7 max-w-[54ch] text-[18px] leading-relaxed text-white/80">O software jurídico que reúne operação, financeiro e inteligência da banca num só painel, e mostra em tempo real onde o escritório ganha e onde perde dinheiro.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.9 }} className="mt-10 flex flex-wrap justify-center gap-3">
            <TestBtn />
            <a href={APP} target="_blank" rel="noopener" className="inline-flex h-[52px] items-center rounded-full border border-white/25 bg-white/5 px-6 text-[15.5px] font-medium backdrop-blur transition hover:bg-white/15">Já uso · Entrar</a>
          </motion.div>
          <motion.ul initial="h" animate="v" variants={{ v: { transition: { staggerChildren: 0.08, delayChildren: 1.05 } } }} className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13.5px] text-white/70">
            {['Sem cartão', 'Tudo liberado por 15 dias', 'Sem fidelidade', 'Migração assistida'].map(t => <motion.li key={t} variants={{ h: { opacity: 0, y: 6 }, v: { opacity: 1, y: 0 } }} className="flex items-center gap-1.5"><Check className="size-3.5" style={{ color: Y }} />{t}</motion.li>)}
          </motion.ul>
          <div className="mt-16 w-full max-w-[1100px] [perspective:1400px]">
            <motion.div ref={shot} style={{ rotateX: rot, scale: sc, opacity: op }} className="relative origin-bottom">
              <BrowserFrame src="assets/7box/screen-painel-1.webp" alt="Tela real do 7Box: Meu Painel, com meta mensal, alertas e performance" />
              <span aria-hidden="true" className="absolute -inset-x-10 -bottom-10 -z-10 h-1/2 rounded-full blur-3xl" style={{ background: 'radial-gradient(closest-side, rgba(249,219,91,.35), transparent)' }} />
            </motion.div>
            <p className="mt-4 text-[12.5px] text-white/50">Tela real do 7Box, com dados de demonstração.</p>
          </div>
        </div>
      </section>

      {/* no escuro × no claro */}
      <Section id="claro" label="No escuro e no claro">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <motion.p {...reveal()} className="eyebrow">A realidade</motion.p>
            <motion.h2 {...reveal(0.05)} className="mt-4 max-w-[14ch] text-[clamp(34px,4.4vw,60px)] font-medium leading-[1.02] tracking-[-0.045em] text-ink">O mesmo escritório, <span className="text-mut">no escuro</span> e <span className="serif text-acc">no claro.</span></motion.h2>
            <motion.div {...reveal(0.1)} role="tablist" aria-label="Comparar" className="mt-8 inline-flex rounded-full border border-line bg-card p-1">
              {[[false, 'Hoje, no escuro'], [true, 'Com o 7Box']].map(([v, t]) => (
                <button key={t as string} role="tab" aria-selected={claro === v} onClick={() => setClaro(v as boolean)} className="relative h-10 rounded-full px-5 text-[14px] font-medium">
                  {claro === v && <motion.span layoutId="bx-pill" className="absolute inset-0 rounded-full" style={{ background: v ? Y : V }} transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                  <span className={`relative ${claro === v ? (v ? 'text-[#1B0E4A]' : 'text-white') : 'text-ink2'}`}>{t as string}</span>
                </button>
              ))}
            </motion.div>
          </div>
          <motion.ul {...reveal(0.08)} className="overflow-hidden rounded-[28px] border border-line bg-card transition-colors duration-500" style={{ background: claro ? undefined : V }}>
            {PAIRS.map(([a, b], j) => (
              <li key={j} className={`flex items-center gap-4 border-b px-6 py-5 last:border-b-0 ${claro ? 'border-line' : 'border-white/10'}`}>
                <motion.span key={String(claro)} initial={{ scale: 0.4, rotate: -40, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 20, delay: j * 0.05 }} className="grid size-9 shrink-0 place-items-center rounded-full" style={{ background: claro ? 'rgba(249,219,91,.25)' : 'rgba(255,255,255,.08)', color: claro ? '#8A6A00' : 'rgba(255,255,255,.5)' }}>{claro ? <Check className="size-4" /> : <X className="size-4" />}</motion.span>
                <motion.span key={'t' + String(claro)} initial={{ opacity: 0, x: -10, filter: 'blur(4px)' }} animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }} transition={{ duration: 0.45, ease: EASE, delay: j * 0.05 }} className={`text-[clamp(17px,1.8vw,22px)] font-medium tracking-[-0.015em] ${claro ? 'text-ink' : 'text-white/55'}`}>{claro ? b : a}</motion.span>
              </li>
            ))}
          </motion.ul>
        </div>
      </Section>

      {/* família: um caso acompanhado por dentro */}
      <Section id="familia" label="Feito para quem advoga por famílias">
        <motion.div {...reveal()} className="relative overflow-hidden rounded-[36px] p-8 text-center text-white md:p-14" style={{ background: 'linear-gradient(180deg, #1D1240, #0F0A24)' }}>
          <Beam size={180} duration={10} from={LI} to={Y} />
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-white/50">Especialidade de origem</p>
          <h2 className="mx-auto mt-5 max-w-[18ch] text-[clamp(32px,4.2vw,56px)] font-medium leading-[1.04] tracking-[-0.04em]">Nascemos para quem advoga <span style={{ color: Y }}>por famílias.</span></h2>
          <p className="mx-auto mt-5 max-w-[56ch] text-[17px] leading-relaxed text-white/65">Guarda, divórcio, inventário e pensão alimentícia são as ações que o 7Box aprendeu a acompanhar primeiro, fase por fase, prazo por prazo.</p>
          <p className="mt-10 bg-clip-text text-[clamp(54px,11vw,150px)] font-semibold leading-none tracking-[-0.04em] text-transparent" style={{ backgroundImage: `linear-gradient(120deg, ${LI}, #8B5CF6, ${Y}, #FFD873, ${LI})`, backgroundSize: '200% 100%', animation: 'bxshine 8s linear infinite' }}>DIVÓRCIO</p>
          <ol className="mx-auto mt-10 grid max-w-[900px] grid-cols-5 gap-2 text-left">
            {STEPS.map(([t, s, st], j) => (
              <motion.li key={t} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 + j * 0.14 }}>
                <span className="relative block h-1 overflow-hidden rounded-full bg-white/10"><motion.span className="absolute inset-y-0 left-0 rounded-full" style={{ background: st === 'ok' ? LI : st === 'now' ? Y : 'transparent' }} initial={{ width: 0 }} whileInView={{ width: '100%' }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.3 + j * 0.18 }} /></span>
                <span className="mt-3 block text-[13px] font-medium md:text-[15px]">{t}</span>
                <span className={`block text-[11.5px] md:text-[13px] ${st === 'now' ? 'text-[#F9DB5B]' : 'text-white/45'}`}>{s}</span>
              </motion.li>
            ))}
          </ol>
          <p className="mx-auto mt-8 max-w-[60ch] text-[14.5px] text-white/55">Exemplo. São 10 tipos de ação de Família e Sucessões mapeados por dentro, cada um com fases, prazos e documentos.</p>
        </motion.div>
      </Section>

      {/* o diferencial e a inteligência */}
      <Section id="inteligencia" label="Centro de Inteligência">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <SH className="md:grid-cols-1" k="Centro de Inteligência" title={<>As respostas que <span className="serif text-acc">nenhuma planilha te dá.</span></>} />
            <motion.div {...reveal(0.1)} className="mt-10 grid gap-3">
              <div className="rounded-2xl border border-line bg-card p-5"><p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mut">O que todo sistema guarda</p><p className="mt-2 font-mono text-[13px] text-ink2">negócio #482 · último contato 31/08 · etapa: proposta enviada</p></div>
              <div className="relative overflow-hidden rounded-2xl p-5 text-[#1B0E4A]" style={{ background: Y }}>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1B0E4A]/60">O que o 7Box diz</p>
                <p className="mt-2 text-[19px] font-medium leading-snug">A Ana Martins não recebe notícia sua há 14 dias. A proposta está esfriando.</p>
                <span className="mt-4 inline-flex h-9 items-center rounded-full bg-[#1B0E4A] px-4 text-[13.5px] font-medium text-white">Retomar o contato</span>
              </div>
              <p className="text-[13px] text-mut">Exemplo com dados de demonstração.</p>
            </motion.div>
          </div>
          <ol className="border-t border-line">
            {INTEL.map(([t, d], j) => (
              <motion.li key={t} {...reveal(j * 0.07)} className="group grid grid-cols-[auto_1fr] gap-5 border-b border-line py-6">
                <span className="grid size-10 place-items-center rounded-full border border-line2 font-mono text-[13px] text-ink transition-colors duration-300 group-hover:border-transparent group-hover:bg-[#F9DB5B] group-hover:text-[#1B0E4A]">0{j + 1}</span>
                <span><span className="block text-[21px] font-medium tracking-[-0.02em] text-ink">{t}</span><span className="mt-1 block text-[15px] text-ink2">{d}</span></span>
              </motion.li>
            ))}
          </ol>
        </div>
      </Section>

      {/* módulos */}
      <Section id="modulos" label="Módulos">
        <SH k="Módulos" title={<>Cada módulo resolve <span className="serif text-acc">um problema real do seu dia.</span></>} />
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          <motion.div {...reveal()} className="md:col-span-3">
            <Spot className="rounded-[28px]" color={Y}>
              <article className="grid overflow-hidden rounded-[28px] border border-line bg-card lg:grid-cols-[.8fr_1.2fr]">
                <div className="flex flex-col p-8 md:p-10">
                  <LayoutDashboard className="size-6 text-acc" />
                  <h3 className="mt-8 text-[28px] font-medium tracking-[-0.025em] text-ink">Meu Painel</h3>
                  <p className="mt-2 max-w-[40ch] text-[16px] leading-relaxed text-ink2">Metas, TackScore, ranking da equipe e as missões do dia numa tela só. É o primeiro lugar que você abre de manhã.</p>
                  <ul className="mt-8 grid gap-2.5 text-[14.5px] text-ink">{['Meta do mês e quanto falta', 'Ranking e rendimento da equipe', 'Alertas do que não pode esperar'].map(t => <li key={t} className="flex items-center gap-2.5"><Check className="size-4 text-acc" />{t}</li>)}</ul>
                </div>
                <div className="relative min-h-[260px] overflow-hidden" style={{ background: 'linear-gradient(135deg, #1B0E4A, #3B2B92)' }}>
                  <motion.img initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE }} src="assets/7box/screen-painel-2.webp" alt="Tela real do 7Box: ranking da equipe e rendimento" loading="lazy" className="absolute left-8 top-8 w-[120%] max-w-none rounded-tl-[14px] border-l border-t border-white/15 shadow-2xl" />
                </div>
              </article>
            </Spot>
          </motion.div>
          {MOD.slice(1).map(({ n, d, I }, j) => (
            <motion.div key={n} {...reveal((j % 3) * 0.06)}>
              <Spot className="h-full rounded-[22px]" color={Y}>
                <article className="group flex h-full items-start gap-4 rounded-[22px] border border-line bg-card p-6 transition-transform duration-300 hover:-translate-y-0.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accs text-acc transition-colors duration-300 group-hover:bg-[#F9DB5B] group-hover:text-[#1B0E4A]"><I className="size-5" /></span>
                  <span><span className="block text-[16.5px] font-medium leading-tight text-ink">{n}</span><span className="mt-1.5 block text-[14px] leading-snug text-ink2">{d}</span></span>
                </article>
              </Spot>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* planos */}
      <Section id="planos" label="Planos do 7Box">
        <SH k="Planos" title={<>Escolha até onde <span className="serif text-acc">o escritório vai chegar.</span></>} lead="Todos com 15 dias grátis, tudo liberado, sem cartão para começar, migração assistida e sem fidelidade." />
        <div className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((p, j) => (
            <motion.div key={p.n} {...reveal(j * 0.06)}>
              <article className={`relative flex h-full flex-col overflow-hidden rounded-[26px] border p-7 ${p.hi ? 'border-transparent text-white' : 'border-line bg-card text-ink'}`} style={p.hi ? { background: V } : undefined}>
                {p.hi && <><Beam size={140} duration={7} from={Y} to={LI} width={2} /><span className="absolute right-5 top-5 rounded-full px-2.5 py-1 text-[11.5px] font-medium text-[#1B0E4A]" style={{ background: Y }}>{p.hi}</span></>}
                <p className={`font-mono text-[11.5px] uppercase tracking-[0.14em] ${p.hi ? 'text-white/55' : 'text-mut'}`}>{p.k}</p>
                <h3 className="mt-3 text-[22px] font-medium tracking-[-0.02em]">{p.n}</h3>
                <p className={`mt-1 min-h-[2.8em] text-[14px] leading-snug ${p.hi ? 'text-white/70' : 'text-ink2'}`}>{p.d}</p>
                <p className="mt-6 flex items-baseline gap-1"><span className="text-[15px]">R$</span><span className="text-[44px] font-medium leading-none tracking-[-0.05em]">{p.p}</span><span className={`text-[14px] ${p.hi ? 'text-white/60' : 'text-mut'}`}>/mês</span></p>
                <ul className={`mt-6 grid gap-2.5 border-t pt-5 ${p.hi ? 'border-white/12' : 'border-line'}`}>{p.pts.map(t => <li key={t} className="flex items-start gap-2 text-[14px]"><Check className="mt-0.5 size-4 shrink-0" style={{ color: p.hi ? Y : 'var(--acc)' }} />{t}</li>)}</ul>
                <a href={TRY} target="_blank" rel="noopener" className={`mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-full pt-0 text-[14.5px] font-medium ${p.hi ? 'text-[#1B0E4A]' : 'btn-ink'}`} style={p.hi ? { background: Y, marginTop: 28 } : { marginTop: 28 }}>Começar teste grátis<ArrowUpRight className="size-4" /></a>
              </article>
            </motion.div>
          ))}
        </div>
        <p className="mt-5 text-[13px] text-mut">Planos e valores do site oficial do 7Box, conferidos em 18/12/2026. O teste e a assinatura são feitos direto no 7bx.com.br.</p>
      </Section>

      <Section label="Testar o 7Box" className="pt-0 md:pt-0">
        <motion.div {...reveal()} className="relative overflow-hidden rounded-[36px] p-10 text-center md:p-16" style={{ background: 'linear-gradient(135deg, #F7C933, #E9A80A)' }}>
          <h2 className="mx-auto max-w-[18ch] text-[clamp(32px,4.4vw,60px)] font-medium leading-[1.02] tracking-[-0.045em] text-[#1B0E4A]">15 dias com tudo liberado. Sem cartão.</h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-[17px] text-[#1B0E4A]/75">Comece hoje e veja onde o seu escritório ganha e perde dinheiro já na primeira semana de uso.</p>
          <a href={TRY} target="_blank" rel="noopener" className="mt-9 inline-flex h-[52px] items-center gap-2 rounded-full bg-[#1B0E4A] px-7 text-[15.5px] font-medium text-white transition hover:scale-[1.02]">Começar o teste no 7bx.com.br<ArrowUpRight className="size-4" /></a>
        </motion.div>
      </Section>
      <Faq group="7box" k="7Box · perguntas" title={<>Antes de <span className="serif text-acc">testar.</span></>} />
      <OtherFronts current="bx" />
    </div>
  )
}
