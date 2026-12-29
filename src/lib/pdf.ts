import { FR, OF, level, recommend, rx } from '@/data/quiz'
import { answerText, moText, priceLabel, priceText, type Ans, type Est, type Svc } from '@/data/orcamento'
import { LANC, brl } from '@/data/catalog'

type Dl = { save: (o: { filename: string; data: Blob }) => Promise<void> }
let DLP: Promise<Dl | null> | null = null
function dlp() {
  if (DLP || typeof window === 'undefined') return DLP
  try { const c = (window as unknown as { claude?: { use?: (k: string) => Promise<Dl> } }).claude; if (c && typeof c.use === 'function') DLP = c.use('downloads').catch(() => null) } catch { /* sem o recurso */ }
  return DLP
}
export async function saveFile(blob: Blob, name: string) {
  const p = dlp()
  if (p) { const dl = await Promise.race([p, new Promise<null>(r => setTimeout(() => r(null), 2500))]); if (dl) { try { await dl.save({ filename: name, data: blob }); return 'ok' } catch (e) { if ((e as { code?: string })?.code === 'declined') return 'declined' } } }
  const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); return 'ok'
}

const HEX: Record<string, [number, number, number]> = { lo: [217, 72, 95], mid: [199, 125, 18], hi: [18, 147, 107] }
const lvKey = (v: number) => (v < 40 ? 'lo' : v < 70 ? 'mid' : 'hi')

export async function rxPdf(answers: number[][], who: string, note = '') {
  const { jsPDF } = await import('jspdf')
  const R = rx(answers), rec = recommend(answers)
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const W = 210, M = 18, ink: [number, number, number] = [21, 18, 43], mut: [number, number, number] = [110, 106, 140]
  const wrap = (t: string, size: number, w: number) => { doc.setFontSize(size); return doc.splitTextToSize(t, w) as string[] }
  doc.setFillColor(236, 234, 248); doc.rect(0, 0, W, 42, 'F')
  doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...ink); doc.text('SEVEN', M, 16)
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(...mut); doc.text('Aceleradora de negócios jurídicos, sevenjur.com', M, 21)
  doc.setFont('helvetica', 'bold'); doc.setFontSize(22); doc.setTextColor(...ink); doc.text('Raio-X do escritório', M, 34)
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(...mut)
  doc.text(`${who ? who + ', ' : ''}${new Date().toLocaleDateString('pt-BR')}`, W - M, 34, { align: 'right' })
  let y = 60
  doc.setFont('helvetica', 'bold'); doc.setFontSize(48); doc.setTextColor(...ink); doc.text(String(R.total), M, y + 6)
  const tw = doc.getTextWidth(String(R.total))
  doc.setFont('helvetica', 'normal'); doc.setFontSize(11); doc.setTextColor(...mut); doc.text('/100, nota geral', M + tw + 3, y + 6)
  const lt = level(R.total).t; doc.setTextColor(...HEX[lvKey(R.total)]); doc.setFont('helvetica', 'bold'); doc.text(lt, M + tw + 3, y - 2)
  y += 20
  doc.setTextColor(...ink); doc.setFont('helvetica', 'bold'); const head = wrap(`O seu escritório trava em ${R.low.n.toLowerCase()}.`, 16, W - 2 * M); doc.text(head, M, y); y += head.length * 7 + 1
  doc.setFont('helvetica', 'normal'); doc.setTextColor(...mut); const rd = wrap(R.low.read, 11, W - 2 * M); doc.text(rd, M, y); y += rd.length * 5.4 + 8
  FR.forEach(f => {
    const v = R.s[f.k], k = lvKey(v)
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...ink); doc.text(f.n, M, y)
    doc.setFont('helvetica', 'normal'); doc.setTextColor(...HEX[k]); doc.text(`${v}/100, ${level(v).t}`, W - M, y, { align: 'right' })
    doc.setFillColor(228, 226, 240); doc.roundedRect(M, y + 2.5, W - 2 * M, 3, 1.5, 1.5, 'F')
    doc.setFillColor(...HEX[k]); doc.roundedRect(M, y + 2.5, Math.max(3, (W - 2 * M) * v / 100), 3, 1.5, 1.5, 'F')
    y += 13
  })
  y += 4
  doc.setFillColor(246, 245, 252); const o = OF[rec.offer]; const od = wrap(o.d, 11, W - 2 * M - 16)
  doc.roundedRect(M, y, W - 2 * M, 22 + od.length * 5.4, 4, 4, 'F')
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(...mut); doc.text('POR ONDE COMEÇAR', M + 8, y + 9)
  doc.setFont('helvetica', 'bold'); doc.setFontSize(14); doc.setTextColor(...ink); doc.text(o.n, M + 8, y + 16)
  doc.setFont('helvetica', 'normal'); doc.setFontSize(11); doc.setTextColor(...mut); doc.text(od, M + 8, y + 22.5); y += 30 + od.length * 5.4
  doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...ink); doc.text('Também faz sentido', M, y); y += 6
  doc.setFont('helvetica', 'normal'); doc.setTextColor(...mut)
  rec.alts.forEach(k => { const t = wrap(`${OF[k].n}: ${OF[k].d}`, 10.5, W - 2 * M); doc.text(t, M, y); y += t.length * 5 + 2 })
  if (note) {
    y += 4; doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...ink); doc.text('Nas suas palavras', M, y); y += 6
    doc.setFont('helvetica', 'normal'); doc.setTextColor(...mut); const t = wrap(note, 10.5, W - 2 * M).slice(0, Math.max(1, Math.floor((280 - y) / 5))); doc.text(t, M, y); y += t.length * 5
  }
  doc.setFontSize(8.5); doc.setTextColor(...mut)
  doc.text('Este Raio-X é uma leitura rápida a partir das suas respostas, não uma consultoria. Para um plano completo, fale com a Seven.', M, 285, { maxWidth: W - 2 * M })
  const name = `Raio-X do escritório${who ? ' - ' + who.replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, 50) : ''}.pdf`
  return saveFile(doc.output('blob'), name)
}

// o orçamento estimado, em uma página, para o cliente guardar ou mandar para o sócio
export async function orcPdf(s: Svc, a: Ans, e: Est, who: string) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const W = 210, M = 18, ink: [number, number, number] = [21, 18, 43], mut: [number, number, number] = [110, 106, 140]
  const nb = (t: string) => t.replace(/\u00a0/g, ' ')
  const wrap = (t: string, size: number, w: number) => { doc.setFontSize(size); return doc.splitTextToSize(t, w) as string[] }
  const room = (h: number) => { if (y + h > 278) { doc.addPage(); y = 22 } }
  doc.setFillColor(236, 234, 248); doc.rect(0, 0, W, 42, 'F')
  doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...ink); doc.text('SEVEN', M, 16)
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(...mut); doc.text('Aceleradora de negócios jurídicos, sevenjur.com', M, 21)
  doc.setFont('helvetica', 'bold'); doc.setFontSize(22); doc.setTextColor(...ink); doc.text(`Orçamento: ${s.n}`, M, 34)
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(...mut); doc.text(`${who ? who + ', ' : ''}${new Date().toLocaleDateString('pt-BR')}`, W - M, 34, { align: 'right' })
  let y = 58
  doc.setFontSize(10); doc.setTextColor(...mut); doc.text(nb(priceLabel(s, e)).toUpperCase(), M, y); y += 9
  doc.setFont('helvetica', 'bold'); doc.setFontSize(26); doc.setTextColor(...ink); doc.text(nb(priceText(s, e)), M, y); y += 7
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10.5); doc.setTextColor(...mut)
  if (e.lanc) { doc.text(nb(`Com o desconto de lançamento de ${LANC.pct}%. Valor cheio: ${e.fullLo === e.fullHi ? brl(e.fullLo) : `${brl(e.fullLo)} a ${brl(e.fullHi)}`}.`), M, y); y += 6 }
  if (e.mo > 0) { doc.setTextColor(...ink); doc.text(nb(`Mensalidade: ${s.kind === 'faixa' ? 'a partir de ' : ''}${moText(e)}, ${e.moT.toLowerCase()}.`), M, y); y += 6 }
  if (e.wk) { doc.setTextColor(...ink); doc.text(`Prazo médio: ${e.wk[0]} a ${e.wk[1]} semanas.`, M, y); y += 6 }
  if (s.start) { doc.setTextColor(...mut); const t = wrap(nb(`${s.start.d} ${s.start.n}: ${brl(s.start.p)}.`), 10.5, W - 2 * M); doc.text(t, M, y); y += t.length * 5 + 1 }
  e.addons.forEach(x => { doc.setTextColor(...mut); const t = wrap(nb(`Se quiser junto: ${x.n}, ${brl(x.now)}, contratada à parte.`), 10.5, W - 2 * M); doc.text(t, M, y); y += t.length * 5 + 1 })
  y += 5; doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...ink); doc.text('O que você contou', M, y); y += 7
  s.q.forEach(q => {
    const t = answerText(q, a); if (!t) return
    const l = wrap(t, 10.5, W - 2 * M)
    l.forEach((line, k) => {
      if (k === 0) { room(10); doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(...mut); doc.text(q.t, M, y); y += 4.6 }
      room(5); doc.setFontSize(10.5); doc.setTextColor(...ink); doc.text(line, M, y); y += 5
    })
    y += 3
  })
  const pages = doc.getNumberOfPages()
  for (let k = 1; k <= pages; k++) {
    doc.setPage(k); doc.setFontSize(8.5); doc.setTextColor(...mut)
    doc.text(s.kind === 'fixo' ? 'Preço da tabela da Seven. A equipe confirma os detalhes antes de começar.' : e.aPartir ? 'Valor de entrada para projetos deste porte. O valor fechado vem na proposta, depois de uma conversa com a Seven.' : 'Preço da tabela para este porte. A equipe confirma os detalhes antes de começar.', M, 289, { maxWidth: W - 2 * M - 12 })
    if (pages > 1) doc.text(`${k}/${pages}`, W - M, 289, { align: 'right' })
  }
  const name = `Orçamento Seven - ${s.n}${who ? ' - ' + who.replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, 40) : ''}.pdf`
  return saveFile(doc.output('blob'), name)
}
