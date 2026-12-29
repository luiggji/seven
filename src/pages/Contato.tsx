import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowUp, Check, Pencil, RotateCcw } from 'lucide-react'
import { EASE } from '@/components/ui/kit'
import { QS, recommend, rx } from '@/data/quiz'
import { FR_BY } from '@/components/fronts'
import { track } from '@/data/cart'
import { SEVEN } from '@/data/catalog'
import { wa } from '@/components/Shop'

// Contato em forma de conversa: uma pergunta por vez, com idas e vindas
type A = { nome: string; momento: string; foco: string[]; detalhe: string; whats: string }
const MOMENTOS = QS[0].o.map(o => o.t)
const FOCOS: [string, string][] = [['ed', 'Gestão e método do escritório'], ['bx', 'Organizar processos, prazos e financeiro'], ['tc', 'Ganhar tempo com IA e automação'], ['pr', 'Ser encontrado no Google'], ['?', 'Ainda não sei']]
const STEPS = ['nome', 'momento', 'foco', 'detalhe', 'whats', 'fim'] as const
const fmtTel = (v: string) => { const d = v.replace(/\D/g, '').slice(0, 11); if (d.length <= 2) return d ? `(${d}` : ''; if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`; if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`; return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` }

function Bot({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.45, ease: EASE }} className="flex items-end gap-2.5">
      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line bg-bg"><img src="assets/seven-symbol.png" alt="" className="size-[58%] object-contain" /></span>
      <div className="max-w-[82%] rounded-[20px] rounded-bl-[6px] border border-line bg-bg px-4 py-3 text-[15.5px] leading-relaxed text-ink">{children}</div>
    </motion.div>
  )
}
function Me({ children, onEdit }: { children: React.ReactNode; onEdit?: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10, x: 10 }} animate={{ opacity: 1, y: 0, x: 0 }} transition={{ duration: 0.4, ease: EASE }} className="group flex items-center justify-end gap-2">
      {onEdit && <button type="button" onClick={onEdit} className="grid size-8 place-items-center rounded-full text-mut opacity-0 transition hover:bg-bg hover:text-ink focus:opacity-100 group-hover:opacity-100" aria-label="Editar esta resposta"><Pencil className="size-3.5" /></button>}
      <div className="btn-ink max-w-[82%] rounded-[20px] rounded-br-[6px] px-4 py-3 text-[15.5px] leading-relaxed">{children}</div>
    </motion.div>
  )
}
function Typing() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-end gap-2.5" aria-label="Digitando">
      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line bg-bg"><img src="assets/seven-symbol.png" alt="" className="size-[58%] object-contain" /></span>
      <div className="flex gap-1 rounded-[20px] rounded-bl-[6px] border border-line bg-bg px-4 py-4">
        {[0, 1, 2].map(i => <motion.span key={i} className="size-1.5 rounded-full bg-ink2" animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} />)}
      </div>
    </motion.div>
  )
}

export function ContatoPage({ done }: { done: number[][] | null }) {
  const R = done ? rx(done) : null, rec = done ? recommend(done).door : null
  const pre = (() => { if (typeof window === 'undefined') return null; try { return JSON.parse(sessionStorage.getItem('seven-orc') || 'null') as { foco: string; detalhe: string } | null } catch { return null } })()
  const [a, setA] = useState<A>({ nome: '', momento: done ? MOMENTOS[done[0][0]] : '', foco: pre ? [pre.foco] : rec ? [rec] : [], detalhe: pre?.detalhe || (() => { try { return localStorage.getItem('seven-rx-txt') || '' } catch { return '' } })(), whats: '' })
  const [step, setStep] = useState(0)
  const [typing, setTyping] = useState(false)
  const [txt, setTxt] = useState('')
  const [sent, setSent] = useState(false)
  const card = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), inp = useRef<HTMLInputElement & HTMLTextAreaElement>(null)
  const S = STEPS[step], first = a.nome.trim().split(' ')[0]

  // ao responder, a conversa fica no centro da tela
  useEffect(() => { if (step !== 1) return; const el = card.current; if (!el) return; const r = el.getBoundingClientRect(); if (r.bottom > innerHeight - 8) window.scrollBy({ top: r.top + r.height / 2 - innerHeight / 2, behavior: 'smooth' }) }, [step])
  useEffect(() => { if (step === 0) return; setTyping(true); const t = setTimeout(() => setTyping(false), 750); return () => clearTimeout(t) }, [step])
  useEffect(() => { const el = box.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }) }, [step, typing, sent])
  useEffect(() => { if (!typing && (S === 'nome' || S === 'detalhe' || S === 'whats')) setTimeout(() => inp.current?.focus({ preventScroll: true }), 60) }, [typing, S])

  const next = (patch: Partial<A>) => { setA(x => ({ ...x, ...patch })); setTxt(''); setStep(s => s + 1) }
  const back = (to: number) => { setSent(false); setStep(to); const k = STEPS[to]; setTxt(k === 'nome' ? a.nome : k === 'detalhe' ? a.detalhe : k === 'whats' ? a.whats : '') }
  // a mensagem no formato do WhatsApp, como o pedido da sacola: a equipe sabe na hora que veio do contato
  const msg = useMemo(() => ['*Contato pelo site da Seven*', '', `Olá! Sou ${a.nome.trim()}.`, `*Momento:* ${a.momento}`, `*Quero resolver:* ${a.foco.map(k => FOCOS.find(f => f[0] === k)?.[1]).filter(Boolean).join(', ') || 'ainda não sei'}`, ...(a.detalhe.trim() ? ['', a.detalhe.trim()] : []), ...(R ? ['', `_Meu Raio-X: ${R.total}/100, travando em ${R.low.n.toLowerCase()}_`] : [])].join('\n'), [a, R])
  const envia = () => { if (SEVEN.wa) window.open(`https://wa.me/${SEVEN.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener'); setSent(true); track('contato_enviado', { foco: a.foco.join(','), canal: 'whatsapp' }) }

  const bots: React.ReactNode[] = [
    <>Oi! Aqui é a equipe da Seven. <b className="font-medium">Como você prefere ser chamado?</b></>,
    <>Prazer, {first}! {R ? <>Vi que você fez o Raio-X: <b className="font-medium">{R.total}/100</b>, travando em {R.low.n.toLowerCase()}. </> : null}Me conta sobre o seu momento: <b className="font-medium">em que fase está a sua advocacia?</b></>,
    <>Entendi. <b className="font-medium">E o que você quer resolver primeiro?</b> Pode marcar mais de um.{rec ? <> Já deixei marcado o que o seu Raio-X indicou.</> : null}</>,
    <>Quer contar mais alguma coisa sobre o escritório? <span className="text-ink2">Se não, é só pular.</span></>,
    <>Perfeito. <b className="font-medium">Qual é o seu WhatsApp com DDD?</b> A equipe continua a conversa por lá, com um plano para o seu objetivo.</>,
    <>Pronto, {first}! Confira se está tudo certo:</>,
  ]
  const answers: React.ReactNode[] = [a.nome, a.momento, a.foco.map(k => FOCOS.find(f => f[0] === k)?.[1]).join(', '), a.detalhe || <span className="opacity-70">Pulei esta</span>, a.whats]

  return (
    <section aria-labelledby="h-ct" className="relative overflow-hidden px-5 pb-20 pt-[96px] md:px-10 md:pt-[100px]">
      <div className="mx-auto max-w-[1240px] text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="eyebrow">Contato</motion.p>
        <h1 id="h-ct" className="mx-auto mt-4 max-w-[18ch] text-[clamp(40px,5.4vw,84px)] font-medium leading-[0.96] tracking-[-0.05em] text-ink">
          <motion.span className="block" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}>Vamos conversar sobre</motion.span>
          <motion.span className="serif block text-acc" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}>o seu escritório.</motion.span>
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.35 }} className="mx-auto mt-4 max-w-[48ch] text-[16.5px] leading-relaxed text-ink2">Cinco perguntas rápidas aqui no chat. Depois, a equipe continua pelo WhatsApp com um plano para você.</motion.p>
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.3 }} ref={card} className="mx-auto mt-8 flex w-full max-w-[720px] flex-col overflow-hidden rounded-[28px] border border-line bg-card" style={{ boxShadow: 'var(--shadow)' }}>
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <div className="flex items-center gap-3">
            {step > 0 && !sent ? <button type="button" onClick={() => back(step - 1)} className="grid size-9 place-items-center rounded-full text-ink hover:bg-bg" aria-label="Voltar uma pergunta"><ArrowLeft className="size-4" /></button> : <span className="relative grid size-9 place-items-center rounded-full border border-line bg-bg"><img src="assets/seven-symbol.png" alt="" className="size-[58%] object-contain" /><span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-[var(--card)] bg-[var(--lv-hi)]" /></span>}
            <div className="text-left"><p className="text-[15px] font-medium text-ink">Equipe Seven</p><p className="text-[12.5px] text-mut">{typing ? 'digitando…' : 'responde pelo WhatsApp em horário comercial'}</p></div>
          </div>
          <div className="flex gap-1" aria-label={`Pergunta ${Math.min(step + 1, 5)} de 5`}>{[0, 1, 2, 3, 4].map(i => <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i < step ? 'w-4 bg-ink' : i === step ? 'w-6 bg-acc' : 'w-1.5 bg-line2'}`} />)}</div>
        </div>

        <div ref={box} data-lenis-prevent className="flex h-[min(40svh,380px)] min-h-[280px] flex-col gap-3 overflow-y-auto px-4 py-6 md:px-6" aria-live="polite">
          {STEPS.slice(0, step + 1).map((k, j) => (
            <div key={k} className="flex flex-col gap-3">
              {(j < step || !typing) && <Bot>{bots[j]}</Bot>}
              {j < step && j < 5 && <Me onEdit={sent ? undefined : () => back(j)}>{answers[j]}</Me>}
            </div>
          ))}
          <AnimatePresence>{typing && <Typing key="t" />}</AnimatePresence>
          {S === 'fim' && !typing && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: 0.1 }} className="ml-10 rounded-2xl border border-line bg-bg p-4">
              <div className="text-[14.5px] leading-relaxed text-ink">{wa(msg)}</div>
              <p className="mt-2 font-mono text-[12px] text-mut">WhatsApp: {a.whats}</p>
            </motion.div>
          )}
          {sent && (
            <Bot><span className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-[var(--lv-hi)]" /><span>{SEVEN.wa ? <>Mensagem enviada para o WhatsApp da Seven. <span className="text-ink2">Se ele não abriu, toque em enviar de novo.</span></> : <>Mensagem pronta! <span className="text-ink2">Nesta prévia nada é enviado. Com o número da Seven configurado, este botão abre o WhatsApp com tudo preenchido.</span></>}</span></span></Bot>
          )}
        </div>

        <div className="border-t border-line p-4 md:p-5">
          <AnimatePresence mode="wait">
            <motion.div key={S + String(typing) + String(sent)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease: EASE }}>
              {typing ? <p className="py-3 text-center text-[13.5px] text-mut">…</p>
                : S === 'nome' ? (
                  <form className="flex gap-2" onSubmit={e => { e.preventDefault(); if (txt.trim().length > 1) next({ nome: txt.trim() }) }}>
                    <label htmlFor="ct-nome" className="sr-only">Seu nome</label>
                    <input id="ct-nome" ref={inp} value={txt} onChange={e => setTxt(e.target.value)} placeholder="Seu nome" autoComplete="given-name" className="h-12 min-w-0 flex-1 rounded-full border border-line2 bg-bg px-5 text-[15.5px] text-ink outline-none focus:border-[var(--acc)]" />
                    <button type="submit" disabled={txt.trim().length < 2} aria-label="Enviar" className="btn-ink grid size-12 shrink-0 place-items-center rounded-full transition disabled:opacity-30"><ArrowUp className="size-5" /></button>
                  </form>
                ) : S === 'momento' ? (
                  <div className="flex flex-wrap gap-2">{MOMENTOS.map(m => <button key={m} type="button" onClick={() => next({ momento: m })} className={`h-11 rounded-full border px-4 text-[14.5px] font-medium transition ${a.momento === m ? 'border-[var(--acc)] text-ink' : 'border-line2 text-ink hover:bg-bg'}`}>{m}</button>)}</div>
                ) : S === 'foco' ? (
                  <div>
                    <div className="flex flex-wrap gap-2">{FOCOS.map(([k, t]) => { const on = a.foco.includes(k); return <button key={k} type="button" aria-pressed={on} onClick={() => setA(x => ({ ...x, foco: k === '?' ? (on ? [] : ['?']) : on ? x.foco.filter(y => y !== k) : [...x.foco.filter(y => y !== '?'), k] }))} className={`inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-[14.5px] font-medium transition ${on ? 'btn-ink border-transparent' : 'border-line2 text-ink hover:bg-bg'}`}>{on && <Check className="size-3.5" />}{t}</button> })}</div>
                    <div className="mt-3 flex justify-end"><button type="button" disabled={!a.foco.length} onClick={() => next({})} className="btn-ink inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-medium disabled:opacity-30">Continuar<ArrowUp className="size-4 rotate-90" /></button></div>
                  </div>
                ) : S === 'detalhe' ? (
                  <form className="flex items-end gap-2" onSubmit={e => { e.preventDefault(); next({ detalhe: txt.trim() }) }}>
                    <label htmlFor="ct-det" className="sr-only">Mais detalhes (opcional)</label>
                    <textarea id="ct-det" ref={inp} value={txt} onChange={e => setTxt(e.target.value)} rows={2} placeholder="Ex.: tenho 2 advogados e quero organizar os prazos" onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); next({ detalhe: txt.trim() }) } }} className="min-h-12 min-w-0 flex-1 resize-none rounded-[22px] border border-line2 bg-bg px-5 py-3 text-[15.5px] text-ink outline-none focus:border-[var(--acc)]" />
                    {txt.trim() ? <button type="submit" aria-label="Enviar" className="btn-ink grid size-12 shrink-0 place-items-center rounded-full"><ArrowUp className="size-5" /></button>
                      : <button type="button" onClick={() => next({ detalhe: '' })} className="inline-flex h-12 shrink-0 items-center rounded-full border border-line2 px-5 text-[14.5px] font-medium text-ink hover:bg-bg">Pular</button>}
                  </form>
                ) : S === 'whats' ? (
                  <form className="flex gap-2" onSubmit={e => { e.preventDefault(); if (txt.replace(/\D/g, '').length >= 10) next({ whats: txt }) }}>
                    <label htmlFor="ct-tel" className="sr-only">WhatsApp com DDD</label>
                    <input id="ct-tel" ref={inp} type="tel" inputMode="tel" value={txt} onChange={e => setTxt(fmtTel(e.target.value))} placeholder="(00) 00000-0000" autoComplete="tel" className="h-12 min-w-0 flex-1 rounded-full border border-line2 bg-bg px-5 text-[15.5px] text-ink outline-none focus:border-[var(--acc)]" />
                    <button type="submit" disabled={txt.replace(/\D/g, '').length < 10} aria-label="Enviar" className="btn-ink grid size-12 shrink-0 place-items-center rounded-full transition disabled:opacity-30"><ArrowUp className="size-5" /></button>
                  </form>
                ) : sent ? (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[14px] text-ink2">Obrigado, {first}. {rec ? <>Enquanto isso, veja <a className="font-medium text-ink underline underline-offset-4" href={`#/${FR_BY[rec].r}`}>{FR_BY[rec].n}</a>.</> : null}</p>
                    <button type="button" onClick={() => { setSent(false); setStep(0); setTxt(''); setA(x => ({ ...x, nome: '', detalhe: '', whats: '' })) }} className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[14px] font-medium text-ink2 hover:text-ink"><RotateCcw className="size-3.5" />Começar de novo</button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={envia} className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-[15px] font-medium text-[#05210F] transition hover:brightness-105">Enviar pelo WhatsApp<ArrowUp className="size-4 rotate-45" /></button>
                    {SEVEN.email && <a href={`mailto:${SEVEN.email}?subject=${encodeURIComponent(`Contato pelo site, ${a.nome.trim()}`)}&body=${encodeURIComponent(msg.replace(/[*_]/g, ''))}`} onClick={() => track('contato_enviado', { foco: a.foco.join(','), canal: 'email' })} className="inline-flex h-12 items-center rounded-full border border-line2 px-5 text-[14.5px] font-medium text-ink hover:bg-bg">Prefiro por e-mail</a>}
                    <button type="button" onClick={() => back(0)} className="inline-flex h-12 items-center rounded-full border border-line2 px-5 text-[14.5px] font-medium text-ink hover:bg-bg">Corrigir algo</button>
                  </div>
                )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
      <p className="mt-6 text-center text-[14px] text-ink2">Dúvidas sobre o 7Box: <a className="text-ink underline underline-offset-4" href="mailto:suporte@7bx.com.br">suporte@7bx.com.br</a></p>
    </section>
  )
}
