import { FR, OF, level, recommend, rx } from '@/data/quiz'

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

export async function rxPdf(answers: number[][], who: string) {
  const { jsPDF } = await import('jspdf')
  const R = rx(answers), rec = recommend(answers)
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const W = 210, M = 18, ink: [number, number, number] = [21, 18, 43], mut: [number, number, number] = [110, 106, 140]
  const wrap = (t: string, size: number, w: number) => { doc.setFontSize(size); return doc.splitTextToSize(t, w) as string[] }
  doc.setFillColor(236, 234, 248); doc.rect(0, 0, W, 42, 'F')
  doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...ink); doc.text('SEVEN', M, 16)
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(...mut); doc.text('Aceleradora de Negócios Jurídicos · sevenjur.com', M, 21)
  doc.setFont('helvetica', 'bold'); doc.setFontSize(22); doc.setTextColor(...ink); doc.text('Raio-X do escritório', M, 34)
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(...mut)
  doc.text(`${who ? who + ' · ' : ''}${new Date().toLocaleDateString('pt-BR')}`, W - M, 34, { align: 'right' })
  let y = 60
  doc.setFont('helvetica', 'bold'); doc.setFontSize(48); doc.setTextColor(...ink); doc.text(String(R.total), M, y + 6)
  const tw = doc.getTextWidth(String(R.total))
  doc.setFont('helvetica', 'normal'); doc.setFontSize(11); doc.setTextColor(...mut); doc.text('/100 · nota geral', M + tw + 3, y + 6)
  const lt = level(R.total).t; doc.setTextColor(...HEX[lvKey(R.total)]); doc.setFont('helvetica', 'bold'); doc.text(lt, M + tw + 3, y - 2)
  y += 20
  doc.setTextColor(...ink); doc.setFont('helvetica', 'bold'); const head = wrap(`O seu escritório trava em ${R.low.n.toLowerCase()}.`, 16, W - 2 * M); doc.text(head, M, y); y += head.length * 7 + 1
  doc.setFont('helvetica', 'normal'); doc.setTextColor(...mut); const rd = wrap(R.low.read, 11, W - 2 * M); doc.text(rd, M, y); y += rd.length * 5.4 + 8
  FR.forEach(f => {
    const v = R.s[f.k], k = lvKey(v)
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...ink); doc.text(f.n, M, y)
    doc.setFont('helvetica', 'normal'); doc.setTextColor(...HEX[k]); doc.text(`${v}/100 · ${level(v).t}`, W - M, y, { align: 'right' })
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
  rec.alts.forEach(k => { const t = wrap(`• ${OF[k].n}: ${OF[k].d}`, 10.5, W - 2 * M); doc.text(t, M, y); y += t.length * 5 + 2 })
  doc.setFontSize(8.5); doc.setTextColor(...mut)
  doc.text('Este Raio-X é uma leitura rápida a partir das suas respostas, não uma consultoria. Para um plano completo, fale com a Seven.', M, 285, { maxWidth: W - 2 * M })
  const name = `Raio-X do escritório${who ? ' - ' + who.replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, 50) : ''}.pdf`
  return saveFile(doc.output('blob'), name)
}
