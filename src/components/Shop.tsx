import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, CheckCheck, Copy, MessageCircle, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { EASE, Section, SH, type Tom } from '@/components/ui/kit'
import { abreWhats, codigo, fmtTel, guarda, quemAtende, temWhats, waLink } from '@/lib/whats'
import { LANC, MAN, PK, SEVEN, TABS, brl, dEnd, lancOn, metodos, nm, today, type Pkg } from '@/data/catalog'
import { cart, itM, itName, itP, itT, totals, track, useCart, type Item } from '@/data/cart'


export function PriceCard({ p, feat, i }: { p: Pkg; feat: boolean; i: number }) {
  const { items } = useCart()
  const inCart = items.some(x => x.id === p.id || (x.id === 'combo' && (p.id === 'google' || p.id === 'landing')))
  const monthlyOnly = p.man === 'mensal' && !p.p
  const buy = () => { cart.add(p.id); window.dispatchEvent(new CustomEvent('seven:checkout')) }
  return (
    <motion.article initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: i * 0.05 }}
      className={`relative flex flex-col rounded-[26px] border bg-card p-6 md:p-7 ${feat ? 'border-[var(--acc)]' : 'border-line'}`} style={{ boxShadow: feat ? '0 0 0 1px var(--acc)' : undefined }}>
      <p className={`min-h-[18px] text-[12.5px] font-medium ${feat ? 'text-acc' : 'text-mut'}`}>{p.hi || ''}</p>
      <h3 className="mt-1 text-[19px] font-medium leading-tight tracking-[-0.015em] text-ink">{nm(p)}</h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-ink2">{p.d}</p>
      <div className="mt-6">
        {monthlyOnly ? (
          <p className="flex items-baseline gap-1 text-ink"><span className="text-[38px] font-medium leading-none tracking-[-0.045em]">{brl(p.m || 0)}</span><span className="text-[14px] text-mut">/mês</span></p>
        ) : (
          <>
            <p className="flex flex-wrap items-baseline gap-x-2.5 text-ink">
              {p.from && <span className="text-[13px] text-mut">a partir de</span>}
              <span className="text-[38px] font-medium leading-none tracking-[-0.045em]">{brl(today(p))}</span>
              {!p.nol && lancOn() && <s className="text-[14.5px] text-mut">{brl(p.p)}</s>}
            </p>
            <p className="mt-1.5 text-[13px] text-mut">{p.pl || (p.nol ? (p.id === 'diag' ? 'diagnóstico' : 'protótipo') : 'pagamento único')}, {metodos()}</p>
          </>
        )}
        {!monthlyOnly && (p.m || p.manV) ? <p className="mt-3 rounded-xl bg-bg px-3 py-2 text-[13.5px] text-ink2">+ {brl(p.m || p.manV || 0)}/mês{p.man === 'opc' ? ' (opcional)' : ''}, {p.manT}</p> : null}
        {p.extra ? <p className="mt-2 px-1 text-[13px] text-mut">{p.extra}</p> : null}
        {p.proj ? <p className="mt-3 rounded-xl bg-bg px-3 py-2 text-[13.5px] text-ink2">Projeto a partir de {brl(p.proj)}, com preço fechado na proposta. O valor pago agora é abatido.</p> : null}
      </div>
      <ul className="mt-6 grid gap-2.5 border-t border-line pt-5">
        {p.inc.map(t => <li key={t} className="flex items-start gap-2.5 text-[14px] leading-snug text-ink"><Check className="mt-0.5 size-4 shrink-0 text-acc" />{t}</li>)}
      </ul>
      <div className="mt-auto flex gap-2 pt-7">
        {p.ia ? (
          <a href="#/tecnologia/montar" className="btn-ink inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full text-[14.5px] font-medium">Escolher as áreas<ArrowRight className="size-4" /></a>
        ) : (
          <>
            <button type="button" onClick={buy} className={`inline-flex h-11 flex-1 items-center justify-center rounded-full text-[14.5px] font-medium transition active:scale-[.97] ${feat ? 'bg-acc text-onacc' : 'btn-ink'}`}>Contratar</button>
            <button type="button" onClick={() => (inCart ? cart.open(true) : cart.add(p.id))} aria-label={inCart ? `${nm(p)} já está na sacola` : `Adicionar ${nm(p)} à sacola`} className="grid size-11 place-items-center rounded-full border border-line2 text-ink transition hover:bg-bg">{inCart ? <Check className="size-4" /> : <Plus className="size-4" />}</button>
          </>
        )}
      </div>
    </motion.article>
  )
}

export function Precos({ only, k = 'Preços', title, id = 'precos', tone }: { only?: string[]; k?: string; title?: React.ReactNode; id?: string; tone?: Tom }) {
  const tabs = only ? TABS.filter(t => only.includes(t.k)) : TABS
  const [tab, setTab] = useState(tabs[0].k)
  useEffect(() => { const f = (e: Event) => { const x = (e as CustomEvent).detail; if (tabs.some(t => t.k === x)) setTab(x) }; addEventListener('seven:tab', f); return () => removeEventListener('seven:tab', f) }, [tabs])
  const T = tabs.find(t => t.k === tab) || tabs[0]
  return (
    <Section id={id} label="Preços" tone={tone}>
      <SH k={k} title={title || <>Preço na tela. <span className="serif text-acc">Sem “sob consulta”.</span></>}
        lead={lancOn() ? `Os pagamentos únicos estão com ${LANC.pct}% de desconto até ${dEnd()}; o preço riscado é o valor normal. Mensalidades à parte, sempre informadas.` : 'Pagamentos únicos e mensalidades sempre informados antes da compra.'} />
      {tabs.length > 1 && (
        <div className="mt-12 flex justify-start overflow-x-auto pb-1">
          <div role="tablist" aria-label="Categorias de preço" className="inline-flex gap-1 rounded-full border border-line bg-card p-1">
            {tabs.map(t => (
              <button key={t.k} role="tab" aria-selected={tab === t.k} onClick={() => setTab(t.k)} className="relative h-10 whitespace-nowrap rounded-full px-4 text-[14px] font-medium md:px-5">
                {tab === t.k && <motion.span layoutId={'tab-pill-' + id} className="btn-ink absolute inset-0 rounded-full" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <span className={`relative ${tab === t.k ? 'text-[var(--btn-ink)]' : 'text-ink2'}`}>{t.t}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div role="tabpanel" className={`${tabs.length > 1 ? 'mt-6' : 'mt-12'} grid gap-3 ${T.ids.length === 4 ? 'md:grid-cols-2 xl:grid-cols-4' : 'md:grid-cols-3'}`}>
        {T.ids.map((pid, i) => <PriceCard key={tab + pid} p={PK[pid]} feat={pid === T.feat} i={i} />)}
      </div>
      <p className="mt-6 max-w-[80ch] text-[13.5px] leading-relaxed text-mut">Os anúncios do tráfego pago são pagos direto às plataformas. A Seven não presta serviço jurídico: cuida de educação, software, tecnologia e presença digital para escritórios.</p>
    </Section>
  )
}

/* ───────────────────────── PEDIDO (gaveta) ───────────────────────── */
// A sacola junta os serviços de preço fixo e manda o pedido pronto para o WhatsApp da Seven. A equipe confere e
// responde com o link de pagamento da InfinitePay (Pix ou cartão em até 12x). O site não processa pagamento.
// Sob medida (aplicativo, automações) não entra aqui: vai pelo Raio-X de orçamento.
type Step = 'pedido' | 'dados' | 'enviar' | 'pronto'
const STEPS: [Step, string][] = [['pedido', 'Sua sacola'], ['dados', 'Seus dados'], ['enviar', 'Enviar o pedido'], ['pronto', 'Pedido enviado']]
type Cli = { nome: string; email: string; whats: string; escritorio: string }
type Pedido = { n: string; items: Item[]; c: Cli; cup: string; test: boolean }
const tel = (v: string) => { const d = v.replace(/\D/g, ''); return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : v }
// O texto do pedido, no formato do WhatsApp (*negrito*, _itálico_, listas). É o "template" da Seven:
// o número do pedido no topo, os itens numerados, o resumo e os dados de quem pediu.
const texto = (p: Pedido) => {
  const T = totals(p.items, p.cup)
  const L = [`*Pedido ${p.n}*`, '_Feito no site da Seven_', '', 'Olá! Quero fechar este pedido.', '', '*Itens*']
  p.items.forEach((x, k) => {
    L.push(`${k + 1}. *${itName(x)}*${x.areas?.length ? ` (${x.areas.join(', ')})` : ''}`)
    L.push(itP(x) ? `${brl(itT(x))}${itM(x) ? `, depois ${brl(itM(x))}/mês` : ', pagamento único'}` : `${brl(itM(x))}/mês`)
  })
  L.push('', '*Resumo*', `Total hoje: *${brl(T.pay || T.m)}*`)
  if (T.by === 'lanc' && T.full > T.pay) L.push(`_Com ${LANC.pct}% de lançamento. Sem desconto: ${brl(T.full)}_`)
  if (T.by === 'cup') L.push(`_Com o cupom ${p.cup}_`)
  if (T.m > 0 && T.once) L.push(`Mensalidades a partir do 2º mês: ${brl(T.m)}/mês`)
  L.push('', '*Meus dados*', `Nome: ${p.c.nome}`)
  if (p.c.escritorio) L.push(`Escritório: ${p.c.escritorio}`)
  L.push(`E-mail: ${p.c.email}`, `WhatsApp: ${tel(p.c.whats)}`, '', 'Pode me mandar o link de pagamento?')
  return L.join('\n')
}
// a resposta da equipe, para salvar como resposta rápida no WhatsApp Business (o link sai da InfinitePay)
export const resposta = (nome: string, n: string, link = '[link da cobrança na InfinitePay]') => [
  `Oi, ${nome}! Aqui é da equipe da Seven. Recebemos o seu pedido *${n}*.`, '',
  'Para pagar, é só abrir o link:', link, '',
  `${metodos()}. Assim que o pagamento cair, a gente te chama para combinar a entrega e o que vamos precisar de você.`,
].join('\n')
// mostra o texto como o WhatsApp mostra: *negrito* e _itálico_
export const wa = (t: string) => t.split('\n').map((l, i) => (
  <span key={i} className="block min-h-[1em]">{l.split(/(\*[^*]+\*|_[^_]+_)/g).map((c, j) => c.startsWith('*') && c.endsWith('*') && c.length > 2 ? <b key={j} className="font-semibold">{c.slice(1, -1)}</b> : c.startsWith('_') && c.endsWith('_') && c.length > 2 ? <i key={j}>{c.slice(1, -1)}</i> : c)}</span>
))
// a prévia da conversa: o pedido chegando no WhatsApp da Seven e a resposta da equipe com o link
function WaPreview({ p }: { p: Pedido }) {
  const hora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  return (
    <div className="overflow-hidden rounded-[22px] border border-line" data-mode="dark">
      <div className="flex items-center gap-3 bg-[#202C33] px-4 py-2.5 text-white">
        <img src={SEVEN.waFoto} alt="" className="size-9 rounded-full object-cover" />
        <span className="min-w-0 flex-1"><span className="block text-[14.5px] font-medium leading-tight">{SEVEN.waNome}</span><span className="block text-[12px] text-white/55">Conta comercial</span></span>
      </div>
      <div className="grid gap-2 bg-[#0B141A] px-3 py-4 text-[13.5px] leading-[1.42] text-[#E9EDEF]" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.035) 1px, transparent 1px)', backgroundSize: '14px 14px' }}>
        <motion.div initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.4, ease: EASE, delay: 0.15 }} className="relative ml-auto max-w-[90%] rounded-[12px] rounded-tr-[4px] bg-[#005C4B] px-3 pb-1.5 pt-2">
          {wa(texto(p))}
          <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-white/55">{hora}<CheckCheck className="size-3.5 text-[#53BDEB]" /></span>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.4, ease: EASE, delay: 0.9 }} className="max-w-[90%] rounded-[12px] rounded-tl-[4px] bg-[#202C33] px-3 pb-1.5 pt-2">
          {wa(resposta(p.c.nome.split(' ')[0] || 'tudo bem', p.n))}
          <span className="mt-1 block text-right text-[11px] text-white/45">{hora}</span>
        </motion.div>
      </div>
    </div>
  )
}
const waUrl = (p: Pedido) => waLink(texto(p))
// as etapas depois do envio, na ordem em que acontecem (docs/ARQUITETURA-DE-PEDIDOS.md)
const depois = (p: Pedido): [string, string][] => {
  const T = totals(p.items, p.cup)
  return [
    ['A equipe confere o pedido', `Responde no seu WhatsApp, ${tel(p.c.whats)}, com o link de pagamento do pedido ${p.n}.`],
    ['Você paga pelo link', `${metodos()}, pela InfinitePay. O comprovante chega na hora.`],
    ['A gente marca o início', 'Combina o dia do começo e pede os materiais da lista abaixo, só o que vamos usar.'],
    ['Entrega e acompanhamento', T.m > 0 && T.once ? `No prazo de cada serviço. A mensalidade de ${brl(T.m)} começa no 2º mês.` : T.m > 0 ? `A gestão começa no primeiro mês, com ${brl(T.m)} por mês.` : 'No prazo de cada serviço, com você acompanhando cada etapa.'],
  ]
}

export function CartSheet() {
  const { items, open, cup } = useCart()
  const [step, setStep] = useState<Step>('pedido')
  const [f, setF] = useState<Cli>({ nome: '', email: '', whats: '', escritorio: '' })
  const [code, setCode] = useState('')
  const [ped, setPed] = useState<Pedido | null>(null), [copiado, setCopiado] = useState(false), [num, setNum] = useState('')
  const T = totals(items, cup)
  useEffect(() => { const g = () => { cart.open(true); setStep('dados') }; addEventListener('seven:checkout', g); return () => removeEventListener('seven:checkout', g) }, [])
  useEffect(() => { if (!open) return; document.documentElement.classList.add('lock'); const k = (e: KeyboardEvent) => e.key === 'Escape' && cart.open(false); addEventListener('keydown', k); return () => { document.documentElement.classList.remove('lock'); removeEventListener('keydown', k) } }, [open])
  useEffect(() => { if (!items.length && step !== 'pronto') setStep('pedido') }, [items.length, step])
  const shown = step === 'pronto' && ped ? ped.items : items
  const needs = useMemo(() => [...new Set(shown.flatMap(x => PK[x.id]?.need || []))], [shown])
  const okDados = f.nome.trim().length > 1 && /\S+@\S+\.\S+/.test(f.email) && f.whats.replace(/\D/g, '').length >= 10
  const si = STEPS.findIndex(s => s[0] === step)
  useEffect(() => { if (step === 'enviar' && !num) setNum(codigo('S7')) }, [step, num])
  const rascunho: Pedido = { n: num || 'S7-0000-XXXX', items, c: { nome: f.nome.trim(), email: f.email.trim(), whats: f.whats.trim(), escritorio: f.escritorio.trim() }, cup, test: !temWhats() }
  const enviar = () => {
    const p: Pedido = { n: num || codigo('S7'), items, c: { nome: f.nome.trim(), email: f.email.trim(), whats: f.whats.trim(), escritorio: f.escritorio.trim() }, cup, test: !temWhats() }
    abreWhats(texto(p))
    guarda('seven-pedidos', p)
    track('generate_lead', { value: T.pay, pedido: p.n, itens: items.map(x => x.id).join(',') })
    setPed(p); setNum(''); cart.clear(); setStep('pronto')
  }
  const copiar = async () => { if (!ped) return; try { await navigator.clipboard.writeText(texto(ped)); setCopiado(true); setTimeout(() => setCopiado(false), 2200) } catch { /* sem área de transferência */ } }
  const field = (k: keyof Cli, label: string, type = 'text', ac = '', req = true) => (
    <label className="grid gap-1.5"><span className="text-[13.5px] font-medium text-ink">{label}{!req && <span className="font-normal text-mut"> (opcional)</span>}</span>
      <input type={type} value={f[k]} onChange={e => setF({ ...f, [k]: k === 'whats' ? fmtTel(e.target.value) : e.target.value })} inputMode={k === 'whats' ? 'tel' : undefined} placeholder={k === 'whats' ? '(00) 00000-0000' : undefined} autoComplete={ac} required={req} className="h-12 rounded-xl border border-line2 bg-card px-4 text-[15px] text-ink outline-none transition focus:border-[var(--acc)]" /></label>
  )
  const row = (x: Item) => (
    <li key={x.id} className="rounded-2xl border border-line bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div><p className="text-[15.5px] font-medium text-ink">{itName(x)}</p>{x.areas?.length ? <p className="mt-0.5 text-[13px] text-ink2">{x.areas.join(', ')}</p> : null}</div>
        {step !== 'pronto' && <button type="button" onClick={() => cart.del(x.id)} aria-label={`Tirar ${itName(x)} da sacola`} className="grid size-8 shrink-0 place-items-center rounded-full text-mut hover:bg-bg hover:text-ink"><Trash2 className="size-4" /></button>}
      </div>
      <div className="mt-3 flex items-baseline justify-between text-[14px]">
        <span className="text-ink2">{itM(x) ? `+ ${brl(itM(x))}/mês` : PK[x.id].man === 'nao' ? 'Sem mensalidade' : ''}</span>
        <span className="text-ink">{itT(x) < itP(x) && <s className="mr-2 text-mut">{brl(itP(x))}</s>}<b className="font-medium">{itP(x) ? brl(itT(x)) : brl(itM(x)) + '/mês'}</b></span>
      </div>
    </li>
  )
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[95]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label="Fechar a sacola" onClick={() => cart.open(false)} className="absolute inset-0 bg-[#0B0B0E]/45 backdrop-blur-[2px]" />
          <motion.aside role="dialog" aria-modal="true" aria-label="Sua sacola" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.55, ease: EASE }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col border-l border-line bg-bg">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div className="flex items-center gap-3">
                {si > 0 && step !== 'pronto' && <button type="button" onClick={() => setStep(STEPS[si - 1][0])} aria-label="Voltar" className="grid size-9 place-items-center rounded-full text-ink hover:bg-card"><ArrowLeft className="size-4" /></button>}
                <p className="text-[17px] font-medium text-ink">{STEPS[si][1]}</p>
              </div>
              <button type="button" onClick={() => cart.open(false)} className="grid size-9 place-items-center rounded-full text-ink hover:bg-card" aria-label="Fechar"><X className="size-4" /></button>
            </div>
            <div className="flex gap-1.5 px-6 pt-4" aria-hidden="true">{STEPS.map((s, j) => <span key={s[0]} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${j <= si ? 'bg-ink' : 'bg-line2'}`} />)}</div>
            <div className="flex-1 overflow-y-auto px-6 py-6" data-lenis-prevent>
              {step === 'pedido' && (!items.length ? (
                <div className="grid place-items-center py-16 text-center"><ShoppingBag className="size-8 text-mut" /><p className="mt-4 text-[16px] font-medium text-ink">A sua sacola está vazia</p><p className="mt-1 max-w-[32ch] text-[14.5px] text-ink2">Junte aqui os serviços de preço fixo e mande tudo num pedido só. Projeto sob medida começa pelo Raio-X de orçamento.</p>
                  <a href="#/precos" onClick={() => cart.open(false)} className="btn-ink mt-6 inline-flex h-11 items-center rounded-full px-5 text-[14.5px] font-medium">Ver preços</a></div>
              ) : <ul className="grid gap-3">{items.map(row)}</ul>)}
              {step === 'dados' && (
                <form id="fDados" className="grid gap-4" onSubmit={e => { e.preventDefault(); if (okDados) { setStep('enviar'); track('add_shipping_info') } }}>
                  <p className="text-[14.5px] text-ink2">Os seus dados vão junto no pedido, para a equipe já responder com tudo certo.</p>
                  {field('nome', 'Seu nome', 'text', 'name')}
                  {field('email', 'E-mail', 'email', 'email')}
                  {field('whats', 'WhatsApp com DDD', 'tel', 'tel')}
                  {field('escritorio', 'Nome do escritório', 'text', 'organization', false)}
                </form>
              )}
              {step === 'enviar' && (
                <div className="grid gap-4">
                  <p className="text-[14.5px] leading-relaxed text-ink2">A conversa abre no WhatsApp da {quemAtende()}. O pedido já vai escrito: é só tocar em enviar. A equipe confere e responde com o link de pagamento da InfinitePay, {metodos()}.</p>
                  <WaPreview p={rascunho} />
                  <p className="text-[13px] leading-relaxed text-mut">A resposta acima é um exemplo. Pagou, a gente combina a entrega e o que precisa de você.{!temWhats() ? ' Nesta prévia o número ainda não está configurado: o pedido não sai daqui.' : ''}</p>
                </div>
              )}
              {step === 'pronto' && ped && (
                <div>
                  <div className="grid size-12 place-items-center rounded-full bg-[var(--lv-hi)] text-white"><Check className="size-6" /></div>
                  <p className="mt-5 text-[22px] font-medium tracking-[-0.02em] text-ink">{ped.test ? 'Pedido pronto' : 'Pedido enviado'}, {ped.c.nome.split(' ')[0]}.</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink2">{ped.test ? 'Na prévia o pedido não foi enviado. ' : 'Se o WhatsApp não abriu, use o botão abaixo. '}A equipe responde no seu WhatsApp, {tel(ped.c.whats)}, com o link de pagamento.</p>
                  <p className="mt-4 text-[13.5px] text-mut">Número do pedido: <b className="font-medium text-ink">{ped.n}</b></p>
                  <ul className="mt-4 grid gap-3">{ped.items.map(row)}</ul>
                  <p className="mt-7 eyebrow !text-[11px]">O que acontece agora</p>
                  <ol className="mt-3 grid gap-0">{depois(ped).map(([t, d], j, A) => (
                    <li key={t} className="relative grid grid-cols-[28px_1fr] gap-3 pb-4 last:pb-0">
                      {j < A.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[13.5px] top-7 w-px bg-line2" />}
                      <span className={`relative grid size-7 place-items-center rounded-full border text-[12px] font-medium ${j === 0 ? 'border-transparent bg-ink text-[var(--btn-ink)]' : 'border-line2 text-ink2'}`}>{j + 1}</span>
                      <span><span className="block text-[15px] font-medium text-ink">{t}</span><span className="mt-0.5 block text-[14px] leading-relaxed text-ink2">{d}</span></span>
                    </li>
                  ))}</ol>
                  {needs.length > 0 && (<><p className="mt-7 eyebrow !text-[11px]">O que vamos precisar de você</p>
                    <ul className="mt-3 grid gap-2">{needs.map(t => <li key={t} className="flex items-start gap-2.5 text-[14.5px] text-ink"><Check className="mt-0.5 size-4 shrink-0 text-acc" />{t}</li>)}</ul></>)}
                </div>
              )}
            </div>
            {items.length > 0 && step !== 'pronto' && (
              <div className="border-t border-line px-6 py-5">
                {step === 'pedido' && (
                  <form className="mb-4 flex gap-2" onSubmit={e => { e.preventDefault(); cart.coupon(code) }}>
                    <label htmlFor="cup" className="sr-only">Cupom</label>
                    <input id="cup" value={code} onChange={e => setCode(e.target.value)} placeholder="Cupom" className="h-10 min-w-0 flex-1 rounded-full border border-line2 bg-card px-4 text-[14px] uppercase text-ink outline-none placeholder:normal-case placeholder:text-mut focus:border-[var(--acc)]" />
                    <button type="submit" className="h-10 rounded-full border border-line2 px-4 text-[14px] font-medium text-ink hover:bg-card">Aplicar</button>
                  </form>
                )}
                {cup && step === 'pedido' && <p className={`-mt-2 mb-3 text-[13px] ${T.cupOk ? 'text-[var(--lv-hi)]' : 'text-[var(--lv-lo)]'}`}>{T.cupOk ? `Cupom ${cup} aplicado` : `Cupom ${cup} não encontrado`}</p>}
                <dl className="grid gap-1.5 text-[14.5px]">
                  {T.full > T.pay && <div className="flex justify-between text-ink2"><dt>Sem desconto</dt><dd><s>{brl(T.full)}</s></dd></div>}
                  <div className="flex items-baseline justify-between text-ink"><dt className="font-medium">Hoje{T.by === 'lanc' ? ` (lançamento ${LANC.pct}%)` : T.by === 'cup' ? ' (cupom)' : ''}</dt><dd className="text-[24px] font-medium tracking-[-0.03em]">{brl(T.pay || T.m)}</dd></div>
                  {T.m > 0 && T.once && <div className="flex justify-between text-ink2"><dt>Mensalidades a partir do 2º mês</dt><dd>{brl(T.m)}/mês</dd></div>}
                  {T.m > 0 && !T.once && <div className="flex justify-between text-ink2"><dt>Depois, todo mês</dt><dd>{brl(T.m)}/mês</dd></div>}
                </dl>
                <p className="mt-2 text-[12.5px] text-mut">Pagamento pela InfinitePay: {metodos()}.</p>
                {step === 'pedido' && <button type="button" onClick={() => setStep('dados')} className="btn-ink mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-medium">Continuar<ArrowRight className="size-4" /></button>}
                {step === 'dados' && <button type="submit" form="fDados" disabled={!okDados} className="btn-ink mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-medium disabled:opacity-40">Revisar o pedido<ArrowRight className="size-4" /></button>}
                {step === 'enviar' && <button type="button" onClick={enviar} className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-[15px] font-medium text-[#05210F] transition hover:brightness-105"><MessageCircle className="size-4" />Enviar o pedido pelo WhatsApp{temWhats() ? '' : ' (prévia)'}</button>}
              </div>
            )}
            {step === 'pronto' && ped && (
              <div className="grid gap-2 border-t border-line px-6 py-5">
                {temWhats() && <a href={waUrl(ped)} target="_blank" rel="noopener" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-[15px] font-medium text-[#05210F]"><MessageCircle className="size-4" />Abrir o WhatsApp de novo</a>}
                <button type="button" onClick={copiar} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-line2 text-[15px] font-medium text-ink hover:bg-card">{copiado ? <><Check className="size-4" />Pedido copiado</> : <><Copy className="size-4" />Copiar o pedido</>}</button>
                <button type="button" onClick={() => { setPed(null); setStep('pedido'); cart.open(false) }} className="btn-ink inline-flex h-12 w-full items-center justify-center rounded-full text-[15px] font-medium">Concluir</button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export { MAN }
