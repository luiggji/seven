import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, FileDown, RotateCcw } from 'lucide-react'
import { FR, OF, level, recommend, rx } from '@/data/quiz'
import { NumberTicker } from '@/components/ui/number-ticker'
import { AnimatedCircularProgressBar } from '@/components/ui/circular-progress'
import { Highlighter } from '@/components/ui/highlighter'
import { Magnetic } from '@/components/ui/magnetic'
import { DOORS } from '@/components/doors'
import { FrontArt } from '@/components/fronts'
import { EASE } from '@/components/ui/kit'
import { rxPdf } from '@/lib/pdf'

const up = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease: EASE, delay: d } })

const CARD = {
  ed: { bg: '#2A1A1E', ink: '#FFFFFF', btn: '#FFFFFF', btnInk: '#2A1A1E', chip: 'rgba(0,0,0,.35)' },
  bx: { bg: '#0A1022', ink: '#FFFFFF', btn: '#F9DB5B', btnInk: '#0A1022', chip: 'rgba(0,0,0,.3)' },
  tc: { bg: '#1C1540', ink: '#FFFFFF', btn: '#FFFFFF', btnInk: '#1C1540', chip: 'rgba(0,0,0,.3)' },
  pr: { bg: '#0F0C1E', ink: '#FFFFFF', btn: '#7C5CFF', btnInk: '#FFFFFF', chip: 'rgba(0,0,0,.3)' },
} as const

export function Result({ answers, onContinue, onReset, onGo, inline = false, cta = 'Continuar para o site' }: { answers: number[][]; onContinue: () => void; onReset: () => void; onGo: (href: string) => void; inline?: boolean; cta?: string }) {
  const R = rx(answers), rec = recommend(answers), first = OF[rec.offer], D = DOORS[rec.door], C = CARD[rec.door], lvl = level(R.total), lowLv = level(R.s[R.low.k])
  const [who, setWho] = useState(''), [pdf, setPdf] = useState<'' | 'busy' | 'ok' | 'err'>('')
  const [note, setNote] = useState(() => { try { return localStorage.getItem('seven-rx-txt') || '' } catch { return '' } })
  const saveNote = (v: string) => { setNote(v); try { localStorage.setItem('seven-rx-txt', v) } catch { /* sem armazenamento */ } }
  const go = (href: string) => (e: React.MouseEvent) => { if (href.startsWith('#')) { e.preventDefault(); onGo(href) } }
  return (
    <motion.div layoutId={inline ? undefined : 'raiox'} className="relative w-full overflow-hidden rounded-[32px] border border-line bg-card" style={{ boxShadow: 'var(--shadow)' }} transition={{ duration: 0.8, ease: EASE }}>
      <div className="grid lg:grid-cols-[1.18fr_.82fr]">
        <div className="p-6 md:p-10">
          <motion.p {...up(0.25)} className="eyebrow">Seu Raio-X das quatro frentes</motion.p>
          <motion.div {...up(0.32)} className="mt-5 flex flex-wrap items-end gap-x-5 gap-y-2">
            <span className="flex items-baseline leading-none">
              <NumberTicker value={R.total} delay={0.5} className="text-[88px] font-medium tracking-[-0.06em] text-ink md:text-[112px]" />
              <span className="ml-1 font-mono text-[15px] text-mut">/100</span>
            </span>
            <span className="mb-3 text-[15px] font-medium" style={{ color: lvl.c }}>{lvl.t}</span>
          </motion.div>
          <motion.h2 {...up(0.45)} className="mt-5 max-w-[22ch] text-[28px] font-medium leading-[1.12] tracking-[-0.03em] text-ink md:text-[34px]">
            O seu escritório trava em{' '}
            <Highlighter action="underline" color={lowLv.c} strokeWidth={3} animationDuration={900} iterations={1} padding={1} delay={1700}>
              <span className="serif text-[1.12em]" style={{ color: lowLv.c }}>{R.low.n.toLowerCase()}</span>
            </Highlighter>.
          </motion.h2>
          <motion.p {...up(0.55)} className="mt-3 max-w-[48ch] text-[15.5px] leading-relaxed text-ink2">{R.low.read}</motion.p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FR.map((f, j) => {
              const v = R.s[f.k], l = level(v), low = f.k === R.low.k
              return (
                <motion.div key={f.k} {...up(0.6 + j * 0.08)} className="rounded-2xl border p-3 text-center"
                  style={{ borderColor: low ? `color-mix(in srgb, ${l.c} 55%, transparent)` : 'var(--line)', background: low ? `color-mix(in srgb, ${l.c} 8%, transparent)` : 'transparent' }}>
                  <AnimatedCircularProgressBar value={v} delay={0.75 + j * 0.12} className="mx-auto size-[84px]" gaugePrimaryColor={l.c} gaugeSecondaryColor="var(--line)">
                    <NumberTicker value={v} delay={0.75 + j * 0.12} className="text-[22px] font-medium tracking-[-0.03em] text-ink" />
                  </AnimatedCircularProgressBar>
                  <p className="mt-2 text-[14px] font-medium leading-tight text-ink">{f.n}</p>
                  <p className="mt-0.5 text-[12.5px] font-medium" style={{ color: l.c }}>{low ? 'Onde trava' : l.t}</p>
                </motion.div>
              )
            })}
          </div>
          <motion.div {...up(1.05)} className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11.5px] text-mut">
            {[['--lv-lo', '0–39 atenção'], ['--lv-mid', '40–69 em construção'], ['--lv-hi', '70–100 em dia']].map(([c, t]) => <span key={c}><i className="mr-1.5 inline-block h-[3px] w-4 rounded-full align-middle" style={{ background: `var(${c})` }} />{t}</span>)}
          </motion.div>
        </div>

        <motion.aside {...up(0.7)} className="flex flex-col gap-4 border-t border-line p-6 md:p-10 lg:border-l lg:border-t-0" style={{ background: 'color-mix(in srgb, var(--bg) 50%, var(--card))' }}>
          <p className="eyebrow">Por onde começar</p>
          <a href={first.href} onClick={go(first.href)} target={first.href.startsWith('http') ? '_blank' : undefined} rel="noopener"
            className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-3xl p-6 transition-transform duration-500 ease-out-expo hover:-translate-y-1" style={{ background: C.bg, color: C.ink }}>
            <span className="absolute inset-x-0 top-0 h-[58%] overflow-hidden"><FrontArt k={rec.door} small /><span className="absolute inset-x-0 bottom-0 h-1/2" style={{ background: `linear-gradient(180deg, transparent, ${C.bg})` }} /></span>
            <span className="relative mt-auto block pt-28 text-[13.5px] opacity-70">{D.n}</span>
            <span className="relative mt-1 block text-[25px] font-medium leading-tight tracking-[-0.02em]" style={rec.door === 'ed' ? D.titleStyle : undefined}>{first.n}</span>
            <span className="relative mt-2 block max-w-[34ch] text-[14px] leading-snug opacity-80">{first.d}</span>
            <span className="relative mt-4 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-medium transition-[gap] duration-300 group-hover:gap-3" style={{ background: C.btn, color: C.btnInk }}>
              {first.cta}<ArrowUpRight className="size-4" />
            </span>
          </a>
          <div className="rounded-2xl border border-line bg-card">
            <p className="px-4 pt-3 eyebrow !text-[11px]">Também faz sentido</p>
            {rec.alts.map(k => (
              <a key={k} href={OF[k].href} onClick={go(OF[k].href)} target={OF[k].href.startsWith('http') ? '_blank' : undefined} rel="noopener"
                className="group flex items-center justify-between gap-3 border-t border-line px-4 py-3 first-of-type:border-t-0 hover:bg-bg/60">
                <span><span className="block text-[14.5px] font-medium text-ink">{OF[k].n}</span><span className="text-[12.5px] text-ink2">{DOORS[OF[k].door].label}</span></span>
                <ArrowUpRight className="size-4 text-mut transition group-hover:text-ink" />
              </a>
            ))}
          </div>
          <label className="grid gap-1.5">
            <span className="text-[14px] font-medium text-ink">Quer contar com as suas palavras o que mais trava hoje?</span>
            <span className="text-[12.5px] text-mut">Opcional. Vai junto no PDF e quando você falar com a Seven.</span>
            <textarea value={note} onChange={e => saveNote(e.target.value)} rows={3} maxLength={1500} placeholder="Ex.: atendo bem, mas metade dos clientes some depois da consulta e eu não sei por quê."
              className="mt-1 w-full resize-none rounded-2xl border border-line2 bg-card px-4 py-3 text-[14.5px] leading-relaxed text-ink outline-none transition placeholder:text-mut focus:border-[var(--acc)]" />
          </label>
          <form className="flex gap-2" onSubmit={async e => { e.preventDefault(); setPdf('busy'); try { const r = await rxPdf(answers, who.trim(), note.trim()); setPdf(r === 'ok' ? 'ok' : 'err') } catch { setPdf('err') } }}>
            <label className="sr-only" htmlFor="rxWho">Seu nome ou do escritório (aparece no PDF)</label>
            <input id="rxWho" value={who} onChange={e => setWho(e.target.value)} placeholder="Seu nome (opcional)" autoComplete="name"
              className="h-11 min-w-0 flex-1 rounded-full border border-line2 bg-card px-4 text-[14px] text-ink outline-none placeholder:text-mut focus:border-[var(--acc)]" />
            <button type="submit" disabled={pdf === 'busy'} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-line2 px-4 text-[14px] font-medium text-ink transition hover:bg-card disabled:opacity-50">
              <FileDown className="size-4" />{pdf === 'busy' ? 'Gerando…' : pdf === 'ok' ? 'Baixado' : 'PDF'}
            </button>
          </form>
          {pdf === 'err' && <p className="text-[13px] text-[var(--lv-lo)]">Não foi possível gerar o PDF agora. Tente de novo.</p>}
        </motion.aside>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-4 md:px-10">
        <button type="button" onClick={onReset} className="inline-flex h-10 items-center gap-2 text-[14px] font-medium text-ink2 hover:text-ink"><RotateCcw className="size-4" />Refazer</button>
        <Magnetic intensity={0.25} range={120}>
          <button type="button" onClick={onContinue} className="btn-ink group inline-flex h-12 items-center gap-3 rounded-full pl-6 pr-2 text-[15px] font-medium transition active:scale-[.97]">
            {cta}
            <span className="grid size-8 place-items-center rounded-full bg-bg text-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5"><ArrowRight className="size-4" /></span>
          </button>
        </Magnetic>
      </div>
    </motion.div>
  )
}
