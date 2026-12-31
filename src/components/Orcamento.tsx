import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useSpring } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Download, FileText, Globe, MapPin, Percent, MessageCircle, PanelsTopLeft, RotateCcw, Smartphone, Workflow, X, type LucideIcon } from 'lucide-react'
import { EASE, tomProps, type Tom } from '@/components/ui/kit'
import { Logo } from '@/components/Logo'
import { LANC, PK, brl, dEnd, lancOn, lp } from '@/data/catalog'
import { SVC, SVCS, answerText, estimate, moText, porteNow, priceLabel, priceText, summary, type Ans, type Svc } from '@/data/orcamento'
import { track } from '@/data/cart'
import { orcPdf } from '@/lib/pdf'
import { abreWhats, codigo, fmtTel, guarda, quemAtende, temWhats, waLink } from '@/lib/whats'
import { wa } from '@/components/Shop'

// Raio-X de orçamento: abre por cima do site, de qualquer botão, com openOrc('app').
export const openOrc = (id?: string) => dispatchEvent(new CustomEvent('seven:orc', { detail: id ?? null }))
export const ICON: Record<string, LucideIcon> = { app: Smartphone, auto: Workflow, ia: FileText, site: Globe, landing: PanelsTopLeft, google: MapPin }
const FRONT = { tc: 'Tecnologia', pr: 'Presença digital' }
const tagline = (s: Svc) => { if (s.kind === 'fixo') return s.id === 'ia' ? `A partir de ${brl(lp(PK.ia.p))}` : `Preço fixo: ${brl(lp(s.id === 'landing' ? PK.landing.p : PK.google.p))}`; const e = estimate(s, {}); return `A partir de ${brl(e.lo)}${e.lanc ? ' no lançamento' : ''}` }

/* número que desliza até o novo valor, sempre no formato brasileiro */
function Num({ v }: { v: number }) {
  const sp = useSpring(v, { stiffness: 120, damping: 24 }), ref = useRef<HTMLSpanElement>(null)
  useEffect(() => { sp.set(v) }, [v, sp])
  useMotionValueEvent(sp, 'change', x => { if (ref.current) ref.current.textContent = Math.round(Math.abs(x - v) < 60 ? v : x).toLocaleString('pt-BR') })
  return <span ref={ref} className="tabular-nums">{v.toLocaleString('pt-BR')}</span>
}

/* o valor ao vivo, no painel escuro */
function Live({ s, a }: { s: Svc; a: Ans }) {
  const e = estimate(s, a)
  return (
    <div className="rounded-[22px] border border-white/10 bg-white/[.04] p-5">
      <p className="text-[13px] text-white/55">{e.from ? 'Projetos a partir de' : `${priceLabel(s, e)}${e.aPartir ? ', a partir de' : ''}`}</p>
      <p className="mt-1.5 text-[clamp(24px,2.2vw,32px)] font-medium leading-none tracking-[-0.03em] text-white">
        R$&nbsp;<Num v={e.lo} />
        {e.hi !== e.lo && !e.aPartir && <span className="text-white/60"> a R$&nbsp;<Num v={e.hi} /></span>}
      </p>
      {e.lanc && e.fullLo > e.lo && <p className="mt-2 text-[13px] text-white/50">Valor cheio <s>{brl(e.fullLo)}</s><span className="ml-1.5 text-[#C4B2FF]">{LANC.pct}% de desconto até {dEnd()}</span></p>}
      {e.mo > 0 && <p className="mt-2 text-[13.5px] text-white/70">+ {s.kind === 'faixa' ? 'a partir de ' : ''}{moText(e)}</p>}
      {e.wk && <p className="mt-1 text-[13.5px] text-white/50">Prazo médio: {e.wk[0]} a {e.wk[1]} semanas</p>}
      {s.kind === 'faixa' && !e.from && <p className="mt-3 text-[12px] leading-snug text-white/45">As outras respostas não mudam o valor. Elas mostram para a equipe o que você quer.</p>}
    </div>
  )
}

/* escolher o serviço */
function Escolha({ pick }: { pick: (id: string) => void }) {
  return (
    <div className="mx-auto w-full max-w-[760px]">
      <p className="text-[14px] text-acc">Raio-X de orçamento</p>
      <h2 className="mt-2 text-[clamp(28px,3.2vw,42px)] font-medium leading-[1.05] tracking-[-0.04em] text-ink">O que você quer <span className="serif text-acc">tirar do papel?</span></h2>
      <p className="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-ink2">Escolha o porte, conte a sua ideia com as suas palavras e veja o valor de entrada e o prazo. Tudo o que você escrever vai junto quando falar com a Seven.</p>
      {(['tc', 'pr'] as const).map(f => (
        <div key={f} className="mt-8">
          <p className="text-[13px] text-mut">{FRONT[f]}</p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {SVCS.filter(s => s.f === f).map(s => {
              const I = ICON[s.id]
              return (
                <motion.button key={s.id} type="button" onClick={() => pick(s.id)} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}
                  className="group flex flex-col rounded-[20px] border border-line bg-card p-4 text-left transition-colors hover:border-acc/50">
                  <span className="grid size-10 place-items-center rounded-xl bg-accs text-acc transition-colors group-hover:bg-acc group-hover:text-white"><I className="size-[18px]" /></span>
                  <span className="mt-4 block text-[16.5px] font-medium tracking-[-0.015em] text-ink">{s.n}</span>
                  <span className="mt-1 block flex-1 text-[13.5px] leading-snug text-ink2">{s.d}</span>
                  <span className="mt-4 flex items-center justify-between text-[12.5px] text-mut">{tagline(s)}<ArrowRight className="size-3.5 text-ink transition-transform group-hover:translate-x-0.5" /></span>
                </motion.button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

/* uma pergunta */
function Pergunta({ s, i, a, set, next }: { s: Svc; i: number; a: Ans; set: (k: string, v: Ans[string]) => void; next: () => void }) {
  const q = s.q[i], v = a[q.k]
  const [txt, setTxt] = useState(typeof v === 'string' ? v : '')
  const ta = useRef<HTMLTextAreaElement>(null)
  useEffect(() => { if (q.kind === 'text') setTimeout(() => ta.current?.focus({ preventScroll: true }), 300) }, [q.kind])
  const choose = (j: number) => {
    if (q.kind === 'one' || q.kind === 'porte') { set(q.k, j); setTimeout(next, 320) }
    else { const cur = Array.isArray(v) ? v : []; set(q.k, cur.includes(j) ? cur.filter(x => x !== j) : [...cur, j]) }
  }
  // teclas 1 a 9 escolhem, Enter segue
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'TEXTAREA' || (e.target as HTMLElement)?.tagName === 'INPUT') return
      const n = Number(e.key), len = (q.o || q.portes || []).length; if (len && n >= 1 && n <= len) { e.preventDefault(); choose(n - 1) }
      if (e.key === 'Enter' && q.kind === 'many') next()
    }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  })
  const sel = (j: number) => (Array.isArray(v) ? v.includes(j) : v === j)
  const many = q.kind === 'many', count = Array.isArray(v) ? v.length : 0
  return (
    <div className="mx-auto w-full max-w-[640px]">
      <p className="text-[13.5px] text-mut">Pergunta {i + 1} de {s.q.length}</p>
      <h2 className="mt-2 text-[clamp(24px,2.6vw,34px)] font-medium leading-[1.12] tracking-[-0.03em] text-ink">{q.t}</h2>
      {q.d && <p className="mt-2 text-[15.5px] leading-relaxed text-ink2">{q.d}</p>}
      {q.kind === 'porte' ? (<>
        {q.portes!.some(o => o.lanc) && lancOn() && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-acc/35 bg-acc/[.07] px-4 py-3.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-acc text-white"><Percent className="size-4" /></span>
            <p className="text-[14px] leading-snug text-ink2"><b className="font-medium text-ink">Lançamento: {LANC.pct}% de desconto nos sites até {dEnd()}.</b> O valor com desconto aparece em destaque e o valor cheio, riscado ao lado. O Sob medida fica fora do lançamento.</p>
          </div>
        )}
        <div role="radiogroup" aria-label={q.t} className="mt-5 grid gap-2">
          {q.portes!.map((o, j) => {
            const on = v === j
            return (
              <motion.button key={o.t} type="button" role="radio" aria-checked={on} onClick={() => choose(j)} whileTap={{ scale: 0.99 }}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE, delay: 0.05 + j * 0.04 }}
                className={`group grid gap-x-4 gap-y-1 rounded-2xl border px-4 py-4 text-left transition-[border-color,background-color,box-shadow] duration-300 sm:grid-cols-[1fr_auto] sm:items-center ${on ? 'border-acc bg-card shadow-[0_0_0_4px_color-mix(in_srgb,var(--acc)_14%,transparent)]' : 'border-line bg-card/60 hover:border-line2 hover:bg-card'}`}>
                <span className="min-w-0"><span className="block text-[16px] font-medium text-ink">{o.t}</span><span className="mt-0.5 block text-[13.5px] leading-snug text-ink2">{o.d}</span></span>
                <span className="sm:text-right">
                  <span className="block text-[12px] text-mut">{o.hi === undefined ? 'a partir de' : 'preço'}</span>
                  <span className="flex items-baseline gap-2 sm:justify-end"><span className="text-[17px] font-medium tabular-nums tracking-[-0.01em] text-ink">{brl(porteNow(o))}</span>{porteNow(o) < o.lo && <s className="text-[13px] tabular-nums text-mut">{brl(o.lo)}</s>}</span>
                  <span className="block text-[12.5px] text-mut">{o.wk[0]} a {o.wk[1]} semanas, + {brl(o.mo)}/mês</span>
                </span>
              </motion.button>
            )
          })}
        </div>
      </>) : q.kind === 'text' ? (
        <form className="mt-7" onSubmit={e => { e.preventDefault(); set(q.k, txt.trim()); next() }}>
          <label htmlFor="orc-txt" className="sr-only">{q.t}</label>
          <textarea id="orc-txt" ref={ta} rows={q.long ? 9 : 4} value={txt} onChange={e => setTxt(e.target.value)} placeholder={q.ph} maxLength={q.long ? 6000 : 1500}
            onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); set(q.k, txt.trim()); next() } }}
            className={`w-full rounded-2xl border border-line2 bg-card px-4 py-3.5 text-[16px] leading-relaxed text-ink outline-none transition placeholder:text-mut focus:border-[var(--acc)] ${q.long ? 'min-h-[220px] resize-y' : 'resize-none'}`} />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="submit" className="btn-ink inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium">{txt.trim() ? 'Continuar' : i === s.q.length - 1 ? 'Pular e ver o orçamento' : 'Pular'}<ArrowRight className="size-4" /></button>
            {q.long && <span className="text-[13px] text-mut">{txt.trim() ? `${txt.trim().split(/\s+/).length} palavras. ` : ''}Pode escrever à vontade.</span>}
          </div>
        </form>
      ) : (
        <>
          <div role={many ? 'group' : 'radiogroup'} aria-label={q.t} className={`mt-7 grid gap-2 ${q.o!.length > 6 ? 'sm:grid-cols-2' : ''}`}>
            {q.o!.map((o, j) => {
              const on = sel(j)
              return (
                <motion.button key={o.t} type="button" role={many ? 'checkbox' : 'radio'} aria-checked={on} onClick={() => choose(j)} whileTap={{ scale: 0.985 }}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE, delay: 0.05 + j * 0.035 }}
                  className={`group flex items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-[border-color,background-color,box-shadow] duration-300 ${on ? 'border-acc bg-card shadow-[0_0_0_4px_color-mix(in_srgb,var(--acc)_14%,transparent)]' : 'border-line bg-card/60 hover:border-line2 hover:bg-card'}`}>
                  <span className="hidden size-6 shrink-0 place-items-center rounded-md border border-line text-[11.5px] text-mut sm:grid">{j + 1}</span>
                  <span className="min-w-0 flex-1"><span className="block text-[15.5px] font-medium text-ink">{o.t}</span>{o.d && <span className="mt-0.5 block text-[13.5px] leading-snug text-ink2">{o.d}</span>}</span>
                  <span className={`grid size-6 shrink-0 place-items-center border transition-colors duration-300 ${many ? 'rounded-md' : 'rounded-full'} ${on ? 'border-acc bg-acc text-white' : 'border-line2'}`}>{on && <Check className="size-3.5" strokeWidth={3} />}</span>
                </motion.button>
              )
            })}
          </div>
          {many && (
            <div className="mt-5 flex items-center gap-3">
              <button type="button" onClick={next} className="btn-ink inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium">{count ? `Continuar com ${count}` : 'Pular'}<ArrowRight className="size-4" /></button>
              <span className="hidden text-[13px] text-mut sm:inline">Enter para seguir</span>
            </div>
          )}
        </>
      )}
    </div>
  )
}

/* o resultado */
function Resultado({ s, a, redo, close }: { s: Svc; a: Ans; redo: () => void; close: () => void }) {
  const e = estimate(s, a)
  const [f, setF] = useState({ nome: '', whats: '', email: '' }), [sent, setSent] = useState(''), [pdf, setPdf] = useState(false), [cod] = useState(() => codigo('ORC'))
  const ok = f.nome.trim().length > 1 && f.whats.replace(/\D/g, '').length >= 10
  const msg = summary(s, a, e, f, cod)
  const inc = s.id === 'ia' ? PK.ia.inc : s.id === 'landing' ? PK.landing.inc : s.id === 'google' ? PK.google.inc : null
  const contou = s.q.filter(q => q.kind === 'text' && answerText(q, a))
  useEffect(() => { track('orcamento_calculado', { servico: s.id, de: e.lo, ate: e.hi }) }, [s.id, e.lo, e.hi])
  // manda o resumo pronto para o WhatsApp (no mesmo clique, para o navegador não bloquear) e guarda uma cópia local
  const send = () => {
    if (!ok) return
    abreWhats(msg)
    guarda('seven-orc-leads', { n: cod, servico: s.id, a, de: e.lo, ate: e.hi, ...f }, 20)
    track('orcamento_enviado', { servico: s.id, orcamento: cod, whatsapp: temWhats() }); setSent(cod)
  }
  const contato = () => { try { sessionStorage.setItem('seven-orc', JSON.stringify({ foco: s.f, detalhe: msg })) } catch { /* sem armazenamento */ } close(); location.hash = '#/contato' }
  return (
    <div className="mx-auto w-full max-w-[760px]">
      <p className="text-[14px] text-acc">Seu orçamento</p>
      <h2 className="mt-1 text-[clamp(26px,3vw,40px)] font-medium leading-[1.05] tracking-[-0.04em] text-ink">{s.n}</h2>
      <div className="mt-6 overflow-hidden rounded-[26px] border border-line2 bg-card" style={{ boxShadow: 'var(--shadow)' }}>
        <div className="relative p-6 md:p-8">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 90% at 100% 0%, color-mix(in srgb, var(--acc) 16%, transparent), transparent 70%)' }} />
          <p className="relative text-[13.5px] text-mut">{priceLabel(s, e)}</p>
          <p className="relative mt-1 text-[clamp(32px,4.6vw,56px)] font-medium leading-none tracking-[-0.045em] text-ink">{e.aPartir ? <><span className="mr-2 align-baseline text-[0.42em] font-normal tracking-[-0.01em] text-ink2">a partir de</span>{brl(e.lo)}</> : priceText(s, e)}</p>
          {e.lanc && e.fullLo > e.lo && (
            <div className="relative mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-acc/30 bg-acc/[.07] px-4 py-3 text-[14px]">
              <span className="text-mut">Valor cheio <s className="tabular-nums">{brl(e.fullLo)}</s></span>
              <span className="font-medium text-ink">{LANC.pct}% de desconto de lançamento</span>
              <span className="text-ink2">até {dEnd()}. Depois, volta ao valor cheio.</span>
            </div>
          )}
          <div className="relative mt-5 grid gap-2 sm:grid-cols-2">
            {e.mo > 0 && <div className="rounded-2xl bg-bg px-4 py-3"><p className="text-[12.5px] text-mut">Mensalidade{e.moObrig ? '' : ', opcional'}</p><p className="mt-0.5 text-[16px] font-medium text-ink">{s.kind === 'faixa' ? 'a partir de ' : ''}{brl(e.mo)}/mês</p><p className="text-[12.5px] text-ink2">{e.moT}</p></div>}
            {e.wk && <div className="rounded-2xl bg-bg px-4 py-3"><p className="text-[12.5px] text-mut">Prazo médio</p><p className="mt-0.5 text-[16px] font-medium text-ink">{e.wk[0]} a {e.wk[1]} semanas</p><p className="text-[12.5px] text-ink2">Depois de aprovar a proposta</p></div>}
            {s.id === 'google' && e.mo === 0 && <div className="rounded-2xl bg-bg px-4 py-3"><p className="text-[12.5px] text-mut">Gestão mensal, recomendada</p><p className="mt-0.5 text-[16px] font-medium text-ink">{brl(PK.gmb.m || 0)}/mês</p><p className="text-[12.5px] text-ink2">Perfil parado perde posição na busca</p></div>}
          </div>
        </div>
        {(s.kind === 'faixa' || s.start || inc || e.addons.length > 0) && (
          <div className="grid gap-px border-t border-line bg-line md:grid-cols-2">
            {s.kind === 'faixa' && (
              <div className={`bg-card p-6 ${s.start ? '' : 'md:col-span-2'}`}>
                <p className="text-[13.5px] font-medium text-ink">{e.aPartir ? 'Por que “a partir de”' : 'O preço do pacote'}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-ink2">{e.aPartir ? (s.id === 'site'
                  ? <>É o valor de entrada {e.porte && e.porte !== 'Ainda não sei' && e.porte !== 'Sob medida' ? `do Site ${e.porte}` : e.porte === 'Sob medida' ? 'de um site sob medida' : 'dos sites, o do Essencial'}. Textos escritos pela Seven, páginas a mais ou ligações com outras ferramentas entram na proposta, e você aprova o valor antes de começar.</>
                  : <>É o valor de entrada dos projetos {e.porte && e.porte !== 'Ainda não sei' ? `de porte ${e.porte.toLowerCase()}` : 'deste tipo'}. O valor fechado sai da proposta, depois que a equipe lê o que você escreveu, e você aprova antes de começar. Nada começa sem você saber o preço.</>) : 'É o preço da tabela para este porte. Os detalhes a equipe confirma com você antes de começar.'}</p>
              </div>
            )}
            {s.start && <div className="bg-card p-6"><p className="text-[13.5px] font-medium text-ink">Como começa</p><p className="mt-2 text-[14px] leading-relaxed text-ink2">{s.start.d}</p><p className="mt-2 text-[14px] text-ink">{s.start.n}: <b className="font-medium">{brl(s.start.p)}</b></p></div>}
            {e.addons.map(x => <div key={x.n} className="bg-card p-6 md:col-span-2"><p className="text-[13.5px] font-medium text-ink">Se quiser junto: {x.n}</p><p className="mt-1.5 text-[14px] text-ink2">{brl(x.now)}{x.now < x.p ? ` no lançamento (valor cheio ${brl(x.p)})` : ''}, contratada à parte. Não entra no valor acima.</p></div>)}
            {inc && <div className="bg-card p-6 md:col-span-2"><p className="text-[13.5px] font-medium text-ink">O que está incluído</p><ul className="mt-3 grid gap-1.5 sm:grid-cols-2">{inc.map(t => <li key={t} className="flex gap-2 text-[14px] text-ink2"><Check className="mt-0.5 size-4 shrink-0 text-acc" />{t}</li>)}</ul></div>}
          </div>
        )}
        {contou.length > 0 && (
          <div className="border-t border-line bg-card p-6">
            <p className="text-[13.5px] font-medium text-ink">O que você contou</p>
            <dl className="mt-3 grid gap-3">{contou.map(q => <div key={q.k}><dt className="text-[12.5px] text-mut">{q.s}</dt><dd className="mt-0.5 line-clamp-4 whitespace-pre-line text-[14.5px] leading-relaxed text-ink">{answerText(q, a)}</dd></div>)}</dl>
          </div>
        )}
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-mut">{s.kind === 'fixo' ? 'Preço da tabela da Seven. A equipe confirma os detalhes com você antes de começar.' : e.aPartir ? 'Valor de entrada para projetos deste porte. O valor fechado vem na proposta, depois de uma conversa com a equipe.' : 'Preço da tabela para este porte. A equipe confirma os detalhes com você antes de começar.'}</p>

      {/* mandar para a Seven */}
      <div className="mt-8 rounded-[26px] border border-line bg-card p-6 md:p-7">
        <AnimatePresence mode="wait" initial={false}>
          {!sent ? (
            <motion.div key="f" exit={{ opacity: 0, y: -6 }}>
              <p className="text-[18px] font-medium tracking-[-0.015em] text-ink">Mande para a Seven com as suas respostas</p>
              <p className="mt-1 text-[14px] text-ink2">O resumo vai escrito, com o código {cod}. A conversa abre no WhatsApp da {quemAtende()}, e a equipe responde já sabendo o que você quer.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <label className="grid gap-1.5"><span className="text-[13px] font-medium text-ink">Nome</span><input value={f.nome} onChange={x => setF({ ...f, nome: x.target.value })} autoComplete="name" className="h-12 rounded-xl border border-line2 bg-bg px-4 text-[15px] text-ink outline-none transition focus:border-[var(--acc)]" /></label>
                <label className="grid gap-1.5"><span className="text-[13px] font-medium text-ink">WhatsApp com DDD</span><input value={f.whats} onChange={x => setF({ ...f, whats: fmtTel(x.target.value) })} inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" className="h-12 rounded-xl border border-line2 bg-bg px-4 text-[15px] text-ink outline-none transition placeholder:text-mut focus:border-[var(--acc)]" /></label>
                <label className="grid gap-1.5"><span className="text-[13px] font-medium text-ink">E-mail <span className="font-normal text-mut">(opcional)</span></span><input type="email" value={f.email} onChange={x => setF({ ...f, email: x.target.value })} autoComplete="email" className="h-12 rounded-xl border border-line2 bg-bg px-4 text-[15px] text-ink outline-none transition focus:border-[var(--acc)]" /></label>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" onClick={send} disabled={!ok} className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-6 text-[15px] font-medium text-[#05210F] transition hover:brightness-105 disabled:opacity-35"><MessageCircle className="size-4" />Enviar pelo WhatsApp</button>
                <button type="button" onClick={async () => { setPdf(true); await orcPdf(s, a, e, f.nome.trim()); setPdf(false) }} className="inline-flex h-12 items-center gap-2 rounded-full border border-line2 px-5 text-[15px] font-medium text-ink transition hover:bg-bg"><Download className="size-4" />{pdf ? 'Gerando…' : 'Baixar em PDF'}</button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <span className="grid size-11 place-items-center rounded-full bg-acc text-white"><Check className="size-5" strokeWidth={3} /></span>
              <p className="mt-4 text-[20px] font-medium tracking-[-0.02em] text-ink">{temWhats() ? 'Pronto' : 'Resumo pronto'}, {f.nome.trim().split(' ')[0]}. Orçamento {sent}.</p>
              <p className="mt-1.5 max-w-[58ch] text-[14.5px] leading-relaxed text-ink2">{temWhats() ? <>Se o WhatsApp não abriu, use o botão abaixo. A equipe lê as suas respostas e manda a proposta com o valor fechado no {f.whats}. Você aprova antes de pagar qualquer coisa.</> : <>Nesta prévia o número ainda não está configurado: nada foi enviado. No site no ar, este botão abre o WhatsApp com o resumo pronto.</>}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {temWhats() ? <a href={waLink(msg)} target="_blank" rel="noopener" className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 text-[14.5px] font-medium text-[#05210F]"><MessageCircle className="size-4" />Abrir o WhatsApp de novo</a>
                  : <button type="button" onClick={contato} className="btn-ink inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-medium">Continuar no contato<ArrowUpRight className="size-4" /></button>}
                <button type="button" onClick={async () => { await orcPdf(s, a, e, f.nome.trim()) }} className="inline-flex h-11 items-center gap-2 rounded-full border border-line2 px-5 text-[14.5px] font-medium text-ink"><Download className="size-4" />Baixar em PDF</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <details className="group mt-6 rounded-2xl border border-line bg-card/60 px-5 py-4">
        <summary className="cursor-pointer list-none text-[14.5px] font-medium text-ink">Ver a mensagem que vai para o WhatsApp</summary>
        <div className="mt-3 max-w-[460px] rounded-[12px] rounded-tr-[4px] bg-[#005C4B] px-3 pb-2 pt-2 text-[13.5px] leading-[1.42] text-[#E9EDEF]">{wa(msg)}</div>
      </details>
      <details className="group mt-3 rounded-2xl border border-line bg-card/60 px-5 py-4">
        <summary className="cursor-pointer list-none text-[14.5px] font-medium text-ink">Ver as suas respostas</summary>
        <dl className="mt-3 grid gap-2.5">{s.q.map(q => { const t = answerText(q, a); return t ? <div key={q.k}><dt className="text-[12.5px] text-mut">{q.t}</dt><dd className="text-[14.5px] text-ink">{t}</dd></div> : null })}</dl>
      </details>
      <button type="button" onClick={redo} className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-ink2 hover:text-ink"><RotateCcw className="size-3.5" />Refazer ou escolher outro serviço</button>
    </div>
  )
}

export function OrcLayer() {
  const [open, setOpen] = useState(false), [sid, setSid] = useState<string | null>(null), [i, setI] = useState(0), [a, setA] = useState<Ans>({}), [dir, setDir] = useState(1)
  const main = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const h = (e: Event) => { const id = (e as CustomEvent<string | null>).detail; setSid(id && SVC[id] ? id : null); setI(0); setA({}); setDir(1); setOpen(true); track('orcamento_aberto', { servico: id || 'escolha' }) }
    addEventListener('seven:orc', h); return () => removeEventListener('seven:orc', h)
  }, [])
  useEffect(() => {
    if (!open) return
    document.documentElement.classList.add('lock')
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', k); return () => { document.documentElement.classList.remove('lock'); removeEventListener('keydown', k) }
  }, [open])
  useEffect(() => { main.current?.scrollTo({ top: 0 }) }, [i, sid])
  const s = sid ? SVC[sid] : null
  const done = s ? i >= s.q.length : false
  const go = (n: number) => { setDir(n > i ? 1 : -1); setI(n) }
  const set = (k: string, v: Ans[string]) => setA(x => ({ ...x, [k]: v }))
  const stepKey = !s ? 'pick' : done ? 'res' : `q${i}`
  const progress = useMemo(() => (s ? Math.min(1, i / s.q.length) : 0), [s, i])
  return (
    <AnimatePresence>
      {open && (
        <motion.div key="orc" data-mode="light" role="dialog" aria-modal="true" aria-label="Raio-X de orçamento" data-lenis-prevent className="fixed inset-0 z-[96]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <button type="button" aria-label="Fechar" onClick={() => setOpen(false)} className="absolute inset-0 bg-[#07060F]/55 backdrop-blur-[3px]" />
          <motion.div initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }} transition={{ duration: 0.5, ease: EASE }}
            className="absolute inset-0 grid overflow-hidden bg-bg md:inset-4 md:rounded-[28px] md:border md:border-line lg:grid-cols-[380px_1fr]">
            {/* o painel escuro: serviço, passos e o valor ao vivo */}
            <aside data-mode="dark" className="relative hidden flex-col overflow-hidden bg-[#15122B] p-8 text-white lg:flex">
              <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(80% 50% at 20% 0%, rgba(124,92,255,.35), transparent 70%)' }} />
              <div className="relative"><Logo h={22} className="text-white" /></div>
              <p className="relative mt-10 text-[13px] text-white/55">Raio-X de orçamento{s ? `, ${FRONT[s.f]}` : ''}</p>
              <p className="serif relative mt-1 text-[34px] leading-[1.02] text-white">{s ? s.n : 'Escolha o serviço'}</p>
              {s && (
                <ol className="relative mt-7 grid gap-0.5 overflow-y-auto pr-2 [scrollbar-width:thin]">
                  {s.q.map((q, j) => {
                    const ans = answerText(q, a), cur = j === i && !done
                    return (
                      <li key={q.k}>
                        <button type="button" disabled={j > i && !ans} onClick={() => go(j)} className={`flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left transition-colors ${cur ? 'bg-white/[.07]' : 'hover:bg-white/[.04]'} disabled:pointer-events-none`}>
                          <span className={`grid size-6 shrink-0 place-items-center rounded-full border text-[11px] transition-colors ${ans ? 'border-[#B9A3FF] bg-[#B9A3FF] text-[#15122B]' : cur ? 'border-white/60 text-white' : 'border-white/20 text-white/40'}`}>{ans ? <Check className="size-3" strokeWidth={3} /> : j + 1}</span>
                          <span className="min-w-0"><span className={`block text-[14px] ${cur || ans ? 'text-white' : 'text-white/45'}`}>{q.s}</span>{ans && <span className="block truncate text-[12px] text-white/45">{ans}</span>}</span>
                        </button>
                      </li>
                    )
                  })}
                </ol>
              )}
              {!s && <p className="relative mt-5 max-w-[30ch] text-[15px] leading-relaxed text-white/60">Tecnologia e Presença são feitas sob medida. O Raio-X mostra o valor de entrada e leva a sua ideia, com as suas palavras, para a primeira conversa.</p>}
              <div className="relative mt-auto pt-6">{s && <Live s={s} a={a} />}</div>
            </aside>
            {/* a pergunta */}
            <div className="relative flex min-h-0 flex-col">
              <div className="flex items-center gap-3 border-b border-line px-4 py-3 md:px-6">
                {s ? <button type="button" onClick={() => (i > 0 ? go(i - 1) : (setSid(null), setI(0)))} aria-label="Voltar" className="grid size-10 place-items-center rounded-full text-ink transition hover:bg-card"><ArrowLeft className="size-4" /></button> : <span className="size-10" />}
                <div className="flex-1">
                  {s ? (
                    <>
                      <p className="text-[13px] text-mut lg:hidden">{s.n}{!done ? `, ${i + 1} de ${s.q.length}` : ''}</p>
                      <div className="mt-1 h-[3px] overflow-hidden rounded-full bg-line lg:mt-0"><motion.div className="h-full origin-left rounded-full bg-acc" animate={{ scaleX: done ? 1 : progress }} transition={{ duration: 0.5, ease: EASE }} /></div>
                    </>
                  ) : <p className="text-[14px] font-medium text-ink">Raio-X de orçamento</p>}
                </div>
                <button type="button" onClick={() => setOpen(false)} aria-label="Fechar" className="grid size-10 place-items-center rounded-full text-ink transition hover:bg-card"><X className="size-4" /></button>
              </div>
              {/* no celular, o valor ao vivo fica numa faixa */}
              {s && !done && (() => { const e = estimate(s, a); return <div className="flex items-baseline justify-between border-b border-line px-5 py-2.5 lg:hidden"><span className="text-[12.5px] text-mut">{s.kind === 'fixo' ? 'Preço' : e.aPartir ? 'A partir de' : 'Valor'}</span><span className="text-[15px] font-medium text-ink">{e.aPartir ? brl(e.lo) : priceText(s, e)}{e.mo > 0 ? <span className="text-[12.5px] font-normal text-mut"> + {brl(e.mo)}/mês</span> : null}</span></div> })()}
              <div ref={main} className="relative min-h-0 flex-1 overflow-y-auto px-5 py-8 md:px-10 md:py-12" data-lenis-prevent>
                <AnimatePresence mode="wait" initial={false} custom={dir}>
                  <motion.div key={`${sid}-${stepKey}`} custom={dir} initial={{ opacity: 0, x: 24 * dir, filter: 'blur(4px)' }} animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, x: -24 * dir, filter: 'blur(4px)' }} transition={{ duration: 0.35, ease: EASE }} className="flex min-h-full items-start lg:items-center">
                    {!s ? <Escolha pick={id => { setSid(id); setI(0); setA({}); setDir(1) }} />
                      : done ? <Resultado s={s} a={a} redo={() => { setSid(null); setI(0); setA({}) }} close={() => setOpen(false)} />
                        : <Pergunta key={i} s={s} i={i} a={a} set={set} next={() => go(i + 1)} />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* a chamada nas páginas: um cartão por serviço da frente */
export function OrcChamada({ f, id, tone }: { f: 'tc' | 'pr'; id?: string; tone?: Tom }) {
  const list = SVCS.filter(s => s.f === f)
  return (
    <section id={id} aria-labelledby={`h-orc-${f}`} {...tomProps(tone)} className="relative px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <p className="eyebrow">Raio-X de orçamento</p>
            <h2 id={`h-orc-${f}`} className="mt-4 text-[clamp(32px,4vw,56px)] font-medium leading-[1.02] tracking-[-0.045em] text-ink">Quanto custa <span className="serif text-acc">o seu projeto?</span></h2>
          </div>
          <p className="max-w-[48ch] text-[16.5px] leading-relaxed text-ink2">{f === 'tc' ? 'Cada aplicativo e cada automação é sob medida. Escolha o porte, conte a ideia com as suas palavras e veja o valor de entrada e o prazo, antes da primeira conversa.' : 'Escolha o que você precisa, conte sobre o escritório e veja o preço e a mensalidade. O que você escrever vai junto quando falar com a Seven.'}</p>
        </div>
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {list.map((s, j) => {
            const I = ICON[s.id]
            return (
              <motion.button key={s.id} type="button" onClick={() => openOrc(s.id)} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.6, ease: EASE, delay: j * 0.07 }} whileHover={{ y: -5 }}
                className="group relative flex flex-col overflow-hidden rounded-[26px] border border-line bg-card p-6 text-left transition-colors hover:border-acc/50" style={{ boxShadow: 'var(--shadow)' }}>
                <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" style={{ background: 'color-mix(in srgb, var(--acc) 30%, transparent)' }} />
                <span className="relative grid size-12 place-items-center rounded-2xl bg-accs text-acc transition-colors duration-500 group-hover:bg-acc group-hover:text-white"><I className="size-5" /></span>
                <span className="relative mt-8 block text-[22px] font-medium tracking-[-0.025em] text-ink">{s.n}</span>
                <span className="relative mt-1.5 block flex-1 text-[15px] leading-relaxed text-ink2">{s.d}</span>
                <span className="relative mt-6 flex items-center justify-between border-t border-line pt-4 text-[14px]">
                  <span className="text-mut">{tagline(s)}</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-ink">{s.kind === 'fixo' ? 'Montar o meu' : 'Calcular'}<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></span>
                </span>
              </motion.button>
            )
          })}
        </div>
        <button type="button" onClick={() => openOrc()} className="mt-6 text-[14.5px] font-medium text-ink underline decoration-line2 underline-offset-[6px] transition hover:decoration-ink">Ver todos os serviços de Tecnologia e Presença</button>
      </div>
    </section>
  )
}
