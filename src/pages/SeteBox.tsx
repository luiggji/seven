import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, Bell, BrainCircuit, Check, Columns3, FileText, Handshake, LayoutDashboard, Scale, Target, Users, Wallet, X } from 'lucide-react'
import { EASE, reveal } from '@/components/ui/kit'
import { BoxVideo, BrowserFrame } from '@/components/visuals'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'

const Y = '#F9DB5B', LI = '#C6A1F8'
const TRY = 'https://www.7bx.com.br', APP = 'https://app.7bx.com.br'

function Cta({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a href={TRY} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium text-[#120B33] transition hover:brightness-95" style={{ background: `linear-gradient(180deg, #FFD34E, #F5B301)` }}>Testar 15 dias grátis<ArrowUpRight className="size-4" /></a>
      <a href={APP} target="_blank" rel="noopener" className="inline-flex h-12 items-center rounded-full border border-white/20 px-6 text-[15px] font-medium text-white transition hover:bg-white/10">Já uso · Entrar</a>
    </div>
  )
}

const PAIRS: [string, string][] = [
  ['Clientes escapando sem você ver', 'Cada lead e cliente sob controle no CRM'],
  ['Financeiro confuso e reativo', 'Clareza financeira em tempo real'],
  ['Operação espalhada em planilhas', 'O escritório inteiro numa só plataforma'],
  ['Equipe sem indicadores', 'A performance de cada pessoa medida'],
  ['Decisões no achismo', 'Decisões baseadas em dados reais'],
]
const INTEL: [string, string][] = [
  ['Quanto dinheiro escapou este mês', 'O impacto de prazos perdidos e negócios que não fecharam, em números.'],
  ['Por que os clientes não fecharam', 'Onde cada negociação trava no funil, antes da assinatura do contrato.'],
  ['O melhor momento para fechar', 'Os padrões que encurtam o seu ciclo de vendas.'],
  ['Quanto você vai faturar', 'Previsão de receita a partir do seu funil real.'],
]
const STEPS: [string, string, 'ok' | 'now' | 'wait'][] = [['Petição', 'protocolada', 'ok'], ['Conciliação', 'realizada', 'ok'], ['Contestação', 'prazo em 3 dias', 'now'], ['Partilha', 'aguardando', 'wait'], ['Sentença', 'aguardando', 'wait']]
const MOD: { n: string; d: string; I: typeof Bell }[] = [
  { n: 'Painel de Trabalho', d: 'Tarefas em Kanban, lista ou calendário, com responsável e prazo.', I: Columns3 },
  { n: 'Negócios', d: 'CRM jurídico com funil e motivos de perda.', I: Handshake },
  { n: 'Contatos', d: 'Clientes e partes num cadastro só.', I: Users },
  { n: 'Casos e Processos', d: 'Cada caso com fases, prazos e documentos.', I: Scale },
  { n: 'Central de Intimações', d: 'As intimações reunidas num lugar.', I: Bell },
  { n: 'Studio de Documentos', d: 'Os documentos do escritório organizados.', I: FileText },
  { n: 'Financeiro', d: 'O que você fechou e o que entrou, lado a lado.', I: Wallet },
  { n: 'Gestão Estratégica', d: 'A visão de dono sobre a operação.', I: Target },
]

export function SeteBoxPage() {
  const shot = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: shot, offset: ['start end', 'start 30%'] })
  const rot = useTransform(scrollYProgress, [0, 1], [18, 0]), sc = useTransform(scrollYProgress, [0, 1], [0.9, 1])
  const [claro, setClaro] = useState(true)
  return (
    <div className="bg-[#0A0710] text-white">
      {/* hero com o vídeo da landing do 7Box */}
      <section aria-labelledby="h-bx" className="relative isolate overflow-hidden pt-[72px]">
        <BoxVideo dim={0.55} className="-z-10" />
        <div className="mx-auto flex min-h-[calc(100svh-72px)] max-w-[1240px] flex-col items-center justify-center px-5 py-20 text-center md:px-10">
          <motion.img src="assets/7box-logo.svg" alt="7Box" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="h-8 w-auto" />
          <h1 id="h-bx" className="mt-10 text-[clamp(44px,7.4vw,112px)] font-medium leading-[0.95] tracking-[-0.055em]">
            <motion.span className="block" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}>Pare de operar no escuro.</motion.span>
            <motion.span className="block bg-clip-text pb-[0.06em] text-transparent" style={{ backgroundImage: `linear-gradient(120deg, ${LI}, #8B5CF6 45%, ${Y})` }} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}>Opere no claro.</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-8 max-w-[52ch] text-[18px] leading-relaxed text-white/75">O 7Box reúne operação, financeiro e inteligência da sua banca num só painel, e mostra em tempo real onde o escritório ganha e onde perde dinheiro.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}><Cta className="mt-10 justify-center" /></motion.div>
          <p className="mt-5 font-mono text-[12px] text-white/50">Sem cartão · tudo liberado por 15 dias · sem fidelidade</p>
        </div>
      </section>

      {/* tela real, que endireita ao rolar */}
      <section aria-label="O painel do 7Box" className="px-5 md:px-10" style={{ perspective: 1400 }}>
        <motion.div ref={shot} style={{ rotateX: rot, scale: sc }} className="mx-auto -mt-16 max-w-[1100px] origin-top">
          <BrowserFrame src="assets/7box/screen-painel-1.webp" alt="Tela real do 7Box: Meu Painel, com meta mensal, alertas e performance" />
        </motion.div>
        <p className="mx-auto mt-4 max-w-[1100px] text-center text-[13px] text-white/45">Tela real do 7Box, com dados de demonstração.</p>
      </section>

      {/* no escuro × no claro */}
      <section aria-labelledby="h-real" className="px-5 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1100px]">
          <motion.h2 {...reveal()} id="h-real" className="max-w-[18ch] text-[clamp(34px,4.6vw,64px)] font-medium leading-[1.02] tracking-[-0.045em]">O mesmo escritório, <span className="text-white/40">no escuro</span> e <span style={{ color: Y }}>no claro.</span></motion.h2>
          <div role="tablist" aria-label="Comparar" className="mt-10 inline-flex rounded-full border border-white/15 p-1">
            {[[false, 'Hoje, no escuro'], [true, 'Com o 7Box, no claro']].map(([v, t]) => (
              <button key={t as string} role="tab" aria-selected={claro === v} onClick={() => setClaro(v as boolean)} className="relative h-10 rounded-full px-5 text-[14px] font-medium">
                {claro === v && <motion.span layoutId="bx-pill" className="absolute inset-0 rounded-full" style={{ background: v ? Y : 'rgba(255,255,255,.12)' }} transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <span className={`relative ${claro === v && v ? 'text-[#120B33]' : 'text-white'}`}>{t as string}</span>
              </button>
            ))}
          </div>
          <ul className="mt-8 border-t border-white/10">
            {PAIRS.map(([a, b], j) => (
              <li key={j} className="flex items-center gap-5 border-b border-white/10 py-5">
                <motion.span key={String(claro)} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4, delay: j * 0.05 }} className="grid size-9 shrink-0 place-items-center rounded-full" style={{ background: claro ? 'rgba(249,219,91,.16)' : 'rgba(255,255,255,.06)', color: claro ? Y : 'rgba(255,255,255,.45)' }}>{claro ? <Check className="size-4" /> : <X className="size-4" />}</motion.span>
                <motion.span key={'t' + String(claro)} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, ease: EASE, delay: j * 0.05 }} className={`text-[clamp(19px,2.2vw,28px)] font-medium tracking-[-0.02em] ${claro ? 'text-white' : 'text-white/45'}`}>{claro ? b : a}</motion.span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* o diferencial */}
      <section aria-labelledby="h-dif" className="px-5 pb-28 md:px-10 md:pb-36">
        <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center">
          <motion.h2 {...reveal()} id="h-dif" className="text-[clamp(32px,4vw,56px)] font-medium leading-[1.04] tracking-[-0.04em]">Todo sistema jurídico guarda o que aconteceu. <span style={{ color: LI }}>O 7Box diz o que fazer agora.</span></motion.h2>
          <motion.div {...reveal(0.08)} className="grid gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[.03] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/40">O que todo sistema guarda</p>
              <p className="mt-3 font-mono text-[13px] text-white/55">negócio #482 · último contato 31/08 · etapa: proposta enviada</p>
            </div>
            <div className="rounded-2xl p-5 text-[#120B33]" style={{ background: Y }}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#120B33]/60">O que o 7Box diz</p>
              <p className="mt-3 text-[19px] font-medium leading-snug">A Ana Martins não recebe notícia sua há 14 dias. A proposta está esfriando.</p>
              <span className="mt-4 inline-flex h-9 items-center rounded-full bg-[#120B33] px-4 text-[13.5px] font-medium text-white">Retomar o contato</span>
            </div>
            <p className="text-[13px] text-white/45">Exemplo com dados de demonstração.</p>
          </motion.div>
        </div>
      </section>

      {/* família: um caso acompanhado por dentro */}
      <section aria-labelledby="h-fam" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-36" style={{ background: 'linear-gradient(180deg, #10091F, #150C2B 46%, #0D0718)' }}>
        <div className="mx-auto max-w-[1100px] text-center">
          <motion.p {...reveal()} className="font-mono text-[12px] uppercase tracking-[0.16em] text-white/50">Especialidade de origem</motion.p>
          <motion.h2 {...reveal(0.05)} id="h-fam" className="mx-auto mt-5 max-w-[18ch] text-[clamp(32px,4.4vw,60px)] font-medium leading-[1.04] tracking-[-0.04em]">Nascemos para quem advoga <span style={{ color: Y }}>por famílias.</span></motion.h2>
          <motion.p {...reveal(0.1)} className="mx-auto mt-5 max-w-[56ch] text-[17px] leading-relaxed text-white/65">Guarda, divórcio, inventário e pensão alimentícia são as ações que o 7Box aprendeu a acompanhar primeiro, fase por fase, prazo por prazo.</motion.p>
          <motion.div {...reveal(0.12)} className="relative mx-auto mt-14 max-w-[920px] overflow-hidden rounded-[28px] border border-white/10 p-8 md:p-12" style={{ background: 'linear-gradient(180deg, #1D1240, #0F0A24)' }}>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">Um caso acompanhado por dentro · exemplo</p>
            <p className="mt-4 bg-clip-text text-[clamp(56px,11vw,150px)] font-semibold leading-none tracking-[-0.04em] text-transparent" style={{ backgroundImage: `linear-gradient(120deg, ${LI}, #8B5CF6, ${Y}, #FFD873, ${LI})`, backgroundSize: '200% 100%', animation: 'bxshine 8s linear infinite' }}>DIVÓRCIO</p>
            <ol className="mt-10 grid grid-cols-5 gap-2 text-left">
              {STEPS.map(([t, s, st], j) => (
                <motion.li key={t} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 + j * 0.12 }}>
                  <span className="block h-1 rounded-full" style={{ background: st === 'ok' ? LI : st === 'now' ? Y : 'rgba(255,255,255,.12)' }} />
                  <span className="mt-3 block text-[13px] font-medium md:text-[15px]">{t}</span>
                  <span className={`block text-[11.5px] md:text-[13px] ${st === 'now' ? 'text-[#F9DB5B]' : 'text-white/45'}`}>{s}</span>
                </motion.li>
              ))}
            </ol>
          </motion.div>
          <p className="mx-auto mt-8 max-w-[60ch] text-[15px] text-white/60">10 tipos de ação de Família e Sucessões mapeados por dentro, cada um com as fases, os prazos e os documentos que exige.</p>
        </div>
      </section>

      {/* inteligência */}
      <section aria-labelledby="h-int" className="px-5 py-28 md:px-10 md:py-36">
        <div className="mx-auto grid max-w-[1100px] gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <motion.span {...reveal()} className="grid size-12 place-items-center rounded-2xl" style={{ background: 'rgba(198,161,248,.14)', color: LI }}><BrainCircuit className="size-6" /></motion.span>
            <motion.h2 {...reveal(0.05)} id="h-int" className="mt-6 text-[clamp(32px,4vw,56px)] font-medium leading-[1.04] tracking-[-0.04em]">As respostas que nenhuma planilha te dá.</motion.h2>
            <motion.p {...reveal(0.1)} className="mt-5 max-w-[44ch] text-[17px] leading-relaxed text-white/65">O Centro de Inteligência transforma a operação da banca em decisão: mostra onde está o dinheiro e o que fazer em seguida.</motion.p>
          </div>
          <ol className="border-t border-white/10">
            {INTEL.map(([t, d], j) => (
              <motion.li key={t} {...reveal(j * 0.06)} className="grid grid-cols-[auto_1fr] gap-5 border-b border-white/10 py-6">
                <span className="font-mono text-[13px]" style={{ color: Y }}>0{j + 1}</span>
                <span><span className="block text-[21px] font-medium tracking-[-0.02em]">{t}</span><span className="mt-1 block text-[15px] text-white/60">{d}</span></span>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* módulos, com a segunda tela real */}
      <section aria-labelledby="h-mod" className="px-5 pb-28 md:px-10 md:pb-36">
        <div className="mx-auto max-w-[1100px]">
          <motion.h2 {...reveal()} id="h-mod" className="max-w-[20ch] text-[clamp(32px,4vw,56px)] font-medium leading-[1.04] tracking-[-0.04em]">Cada módulo resolve um problema real do seu dia.</motion.h2>
          <div className="mt-12 grid gap-3 md:grid-cols-4">
            <motion.article {...reveal()} className="overflow-hidden rounded-[24px] border border-white/10 bg-white/[.03] md:col-span-2 md:row-span-2">
              <div className="p-6"><LayoutDashboard className="size-5" style={{ color: LI }} /><h3 className="mt-5 text-[22px] font-medium">Meu Painel</h3><p className="mt-1 max-w-[40ch] text-[15px] text-white/60">Metas, TackScore, ranking e as missões do dia, tudo numa tela.</p></div>
              <img src="assets/7box/screen-painel-2.webp" alt="Tela real do 7Box: ranking da equipe e rendimento" loading="lazy" className="ml-6 w-[calc(100%-24px)] rounded-tl-[14px] border-l border-t border-white/10" />
            </motion.article>
            {MOD.map(({ n, d, I }, j) => (
              <motion.article key={n} {...reveal((j % 4) * 0.04)} className="rounded-[24px] border border-white/10 bg-white/[.03] p-6 transition-colors hover:bg-white/[.06]">
                <I className="size-5" style={{ color: LI }} />
                <h3 className="mt-7 text-[17px] font-medium">{n}</h3>
                <p className="mt-1 text-[14px] leading-snug text-white/60">{d}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* chamada final */}
      <section aria-label="Testar o 7Box" className="px-5 pb-28 md:px-10">
        <motion.div {...reveal()} className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[32px] p-10 text-center md:p-16" style={{ background: 'linear-gradient(135deg, #F0B905, #CB920B)' }}>
          <h2 className="mx-auto max-w-[18ch] text-[clamp(32px,4.4vw,60px)] font-medium leading-[1.02] tracking-[-0.045em] text-[#120B33]">15 dias com tudo liberado. Sem cartão.</h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-[17px] text-[#120B33]/75">Setup em poucos minutos, planos mensais sem fidelidade e migração assistida.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={TRY} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#120B33] px-6 text-[15px] font-medium text-white">Começar o teste no 7bx.com.br<ArrowUpRight className="size-4" /></a>
          </div>
        </motion.div>
      </section>

      <div className="bg-bg text-ink"><Faq group="7box" k="7Box · perguntas" title={<>Antes de <span className="serif text-acc">testar.</span></>} /><OtherFronts current="bx" /></div>
    </div>
  )
}
