import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, Lock, MessageCircle, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { EASE, Section, SH } from '@/components/ui/kit'
import { LANC, MAN, PK, SEVEN, TABS, brl, dEnd, lancOn, metodos, nm, today, type Pkg } from '@/data/catalog'
import { CHECKOUT_URL, cart, checkout, itM, itName, itP, itT, totals, track, useCart, type Item } from '@/data/cart'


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
            <p className="mt-1.5 text-[13px] text-mut">{p.pl || (p.nol ? (p.id === 'diag' ? 'diagnóstico' : 'protótipo') : 'pagamento único')}, {metodos(!!p.m)}</p>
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

export function Precos({ only, k = 'Preços', title, id = 'precos' }: { only?: string[]; k?: string; title?: React.ReactNode; id?: string }) {
  const tabs = only ? TABS.filter(t => only.includes(t.k)) : TABS
  const [tab, setTab] = useState(tabs[0].k)
  useEffect(() => { const f = (e: Event) => { const x = (e as CustomEvent).detail; if (tabs.some(t => t.k === x)) setTab(x) }; addEventListener('seven:tab', f); return () => removeEventListener('seven:tab', f) }, [tabs])
  const T = tabs.find(t => t.k === tab) || tabs[0]
  return (
    <Section id={id} label="Preços">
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
// Sacola só com serviços de preço fixo. Ao pagar, abre o checkout da Stripe; na volta, a gaveta mostra o que foi
// contratado, o que vamos precisar e o botão para começar pelo WhatsApp. Sob medida (app, automações) não entra aqui:
// vai pelo Raio-X de orçamento.
type Step = 'pedido' | 'dados' | 'pagamento' | 'pronto'
const STEPS: [Step, string][] = [['pedido', 'Sua sacola'], ['dados', 'Seus dados'], ['pagamento', 'Pagamento'], ['pronto', 'Pronto']]
const tel = (v: string) => { const d = v.replace(/\D/g, ''); return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : v }
type Pago = { items: Item[]; c: { nome: string; email: string; whats: string; escritorio?: string }; test?: boolean }
const waPedido = (p: Pago) => {
  const L = ['Olá! Acabei de contratar pelo site da Seven:', ...p.items.map(x => `- ${itName(x)}${x.areas?.length ? ` (${x.areas.join(', ')})` : ''}`), '', `Nome: ${p.c.nome}`]
  if (p.c.escritorio) L.push(`Escritório: ${p.c.escritorio}`)
  return `https://wa.me/${SEVEN.wa}?text=${encodeURIComponent(L.join('\n'))}`
}

export function CartSheet() {
  const { items, open, cup } = useCart()
  const [step, setStep] = useState<Step>('pedido')
  const [f, setF] = useState({ nome: '', email: '', whats: '', escritorio: '' })
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false), [err, setErr] = useState(''), [volta, setVolta] = useState<'' | 'cancelado'>('')
  const [pago, setPago] = useState<Pago | null>(null)
  const T = totals(items, cup)
  useEffect(() => { const g = () => { cart.open(true); setStep('dados') }; addEventListener('seven:checkout', g); return () => removeEventListener('seven:checkout', g) }, [])
  // a volta da Stripe: ?pedido=ok ou ?pedido=cancelado
  useEffect(() => {
    const q = new URLSearchParams(location.search), st = q.get('pedido')
    if (!st) return
    history.replaceState(null, '', location.pathname + location.hash)
    if (st === 'ok') {
      try { const s = JSON.parse(localStorage.getItem('seven-pedido-pago') || 'null'); if (s?.items?.length) { setPago(s); localStorage.removeItem('seven-pedido-pago') } } catch { /* sem armazenamento */ }
      cart.clear(); setStep('pronto'); cart.open(true); track('purchase', { sid: q.get('sid') || '' })
    } else { setVolta('cancelado'); setStep('pedido'); cart.open(true) }
  }, [])
  useEffect(() => { if (!open) return; document.documentElement.classList.add('lock'); const k = (e: KeyboardEvent) => e.key === 'Escape' && cart.open(false); addEventListener('keydown', k); return () => { document.documentElement.classList.remove('lock'); removeEventListener('keydown', k) } }, [open])
  useEffect(() => { if (!items.length && step !== 'pronto') setStep('pedido') }, [items.length, step])
  const shown = step === 'pronto' && pago ? pago.items : items
  const needs = useMemo(() => [...new Set(shown.flatMap(x => PK[x.id]?.need || []))], [shown])
  const okDados = f.nome.trim().length > 1 && /\S+@\S+\.\S+/.test(f.email) && f.whats.replace(/\D/g, '').length >= 10
  const si = STEPS.findIndex(s => s[0] === step)
  const pagar = async () => {
    setBusy(true); setErr('')
    const r = await checkout({ nome: f.nome.trim(), email: f.email.trim(), whats: f.whats.trim(), escritorio: f.escritorio.trim() || undefined })
    track('begin_checkout', { value: T.pay })
    if (r.url) { location.href = r.url; return }
    setBusy(false)
    if (r.error) { setErr(r.error); return }
    // prévia: simula a volta de um pagamento aprovado
    setPago({ items, c: f, test: true }); cart.clear(); setStep('pronto')
  }
  const field = (k: keyof typeof f, label: string, type = 'text', ac = '', req = true) => (
    <label className="grid gap-1.5"><span className="text-[13.5px] font-medium text-ink">{label}{!req && <span className="font-normal text-mut"> (opcional)</span>}</span>
      <input type={type} value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} autoComplete={ac} required={req} className="h-12 rounded-xl border border-line2 bg-card px-4 text-[15px] text-ink outline-none transition focus:border-[var(--acc)]" /></label>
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
              {step === 'pedido' && volta === 'cancelado' && items.length > 0 && <p className="mb-4 rounded-2xl border border-line bg-card px-4 py-3 text-[14px] text-ink2">O pagamento não foi concluído e nada foi cobrado. O seu pedido continua aqui.</p>}
              {step === 'pedido' && (!items.length ? (
                <div className="grid place-items-center py-16 text-center"><ShoppingBag className="size-8 text-mut" /><p className="mt-4 text-[16px] font-medium text-ink">A sua sacola está vazia</p><p className="mt-1 max-w-[32ch] text-[14.5px] text-ink2">Junte aqui os serviços de preço fixo e pague tudo de uma vez. Projeto sob medida começa pelo Raio-X de orçamento.</p>
                  <a href="#/precos" onClick={() => cart.open(false)} className="btn-ink mt-6 inline-flex h-11 items-center rounded-full px-5 text-[14.5px] font-medium">Ver preços</a></div>
              ) : <ul className="grid gap-3">{items.map(row)}</ul>)}
              {step === 'dados' && (
                <form id="fDados" className="grid gap-4" onSubmit={e => { e.preventDefault(); if (okDados) { setStep('pagamento'); track('add_shipping_info') } }}>
                  <p className="text-[14.5px] text-ink2">Usamos estes dados só para o recibo e para combinar a entrega com você.</p>
                  {field('nome', 'Seu nome', 'text', 'name')}
                  {field('email', 'E-mail', 'email', 'email')}
                  {field('whats', 'WhatsApp com DDD', 'tel', 'tel')}
                  {field('escritorio', 'Nome do escritório', 'text', 'organization', false)}
                </form>
              )}
              {step === 'pagamento' && (
                <div className="grid gap-4">
                  <ul className="grid gap-2">{items.map(x => <li key={x.id} className="flex items-baseline justify-between gap-3 border-b border-line pb-2 text-[14.5px]"><span className="text-ink">{itName(x)}</span><span className="shrink-0 text-ink2">{itP(x) ? brl(itT(x)) : `${brl(itM(x))}/mês`}</span></li>)}</ul>
                  <div className="rounded-2xl border border-line bg-card p-4 text-[14px] leading-relaxed text-ink2">
                    <p className="flex items-center gap-2 font-medium text-ink"><Lock className="size-4" />Pagamento seguro pela Stripe</p>
                    <p className="mt-1">Você paga {metodos(T.m > 0)} na página da Stripe, que guarda os dados do cartão. A Seven não vê nem armazena o número do seu cartão.{T.m > 0 ? (T.once ? ' A mensalidade é cobrada no mesmo cartão a partir do 2º mês, e dá para cancelar quando quiser.' : ' A mensalidade é cobrada hoje e depois todo mês, e dá para cancelar quando quiser.') : ''}</p>
                    {!CHECKOUT_URL && <p className="mt-2 text-[13px] text-mut">Nesta prévia o pagamento está em modo de teste: nada é cobrado.</p>}
                  </div>
                  {err && <p role="alert" className="text-[14px] text-[var(--lv-lo)]">{err}</p>}
                </div>
              )}
              {step === 'pronto' && (
                <div>
                  <div className="grid size-12 place-items-center rounded-full bg-[var(--lv-hi)] text-white"><Check className="size-6" /></div>
                  <p className="mt-5 text-[22px] font-medium tracking-[-0.02em] text-ink">Pagamento confirmado{pago?.c.nome ? `, ${pago.c.nome.split(' ')[0]}` : ''}.</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink2">{pago?.test ? 'Modo de teste: nada foi cobrado e nada foi enviado. ' : 'O recibo chega no seu e-mail. '}O próximo passo é combinar a entrega pelo WhatsApp.</p>
                  {pago && <ul className="mt-6 grid gap-3">{pago.items.map(row)}</ul>}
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
                {step === 'pedido' && <button type="button" onClick={() => setStep('dados')} className="btn-ink mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-medium">Continuar<ArrowRight className="size-4" /></button>}
                {step === 'dados' && <button type="submit" form="fDados" disabled={!okDados} className="btn-ink mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-medium disabled:opacity-40">Revisar e pagar<ArrowRight className="size-4" /></button>}
                {step === 'pagamento' && <button type="button" disabled={busy} onClick={pagar} className="btn-ink mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-medium disabled:opacity-60">{busy ? 'Abrindo o pagamento…' : `Pagar ${brl(T.pay || T.m)} na Stripe${CHECKOUT_URL ? '' : ' (teste)'}`}{!busy && <ArrowRight className="size-4" />}</button>}
              </div>
            )}
            {step === 'pronto' && (
              <div className="grid gap-2 border-t border-line px-6 py-5">
                {SEVEN.wa && pago && <a href={waPedido(pago)} target="_blank" rel="noopener" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-[15px] font-medium text-[#05210F]"><MessageCircle className="size-4" />Combinar a entrega no WhatsApp</a>}
                {!SEVEN.wa && <p className="text-center text-[13.5px] text-ink2">A equipe chama você no WhatsApp {pago?.c.whats ? tel(pago.c.whats) : 'informado'}.</p>}
                <button type="button" onClick={() => { setPago(null); setStep('pedido'); cart.open(false) }} className="btn-ink inline-flex h-12 w-full items-center justify-center rounded-full text-[15px] font-medium">Concluir</button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export { MAN }
