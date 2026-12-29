import { AREAS, LANC, PK, brl, dEnd, iaFull, iaMo, lancOn, lp } from '@/data/catalog'

// Raio-X de orçamento da Tecnologia e da Presença.
// Sob medida (aplicativo, automações, site): uma pergunta de porte escolhe o VALOR DE ENTRADA ("a partir de") de
// projetos daquele tamanho, sem teto, para ninguém se fixar num máximo. Nenhuma outra resposta mexe no preço. As outras perguntas são para entender o projeto, quase todas escritas,
// para a primeira conversa já começar sabendo o que a pessoa quer.
// Preço fixo (Estagiário de IA, landing page, Perfil no Google): o preço da tabela e um briefing curto.
//
// TABELA: valores de entrada por porte combinados com o Luiggi em 29/12/2026. Ajuste aqui, num lugar só.
// hi ausente = "a partir de"; hi igual a lo = preço exato (os pacotes de site).

export type Porte = { t: string; d: string; lo: number; hi?: number; mo: number; wk: [number, number]; lanc?: boolean }
export type Opt = { t: string; d?: string; mo?: number; addon?: string }
export type Q = {
  k: string; s: string; t: string; d?: string
  kind: 'porte' | 'one' | 'many' | 'text'
  o?: Opt[]; portes?: Porte[]
  ph?: string; long?: boolean    // long: caixa de texto grande, para escrever à vontade ou colar um texto pronto
}
export type Svc = {
  id: string; f: 'tc' | 'pr'; n: string; d: string; kind: 'faixa' | 'fixo'
  mo: { v: number; t: string; obrig: boolean }
  start?: { n: string; p: number; d: string }
  q: Q[]
}
export type Ans = Record<string, number | number[] | string | undefined>

const PORTE_APP: Porte[] = [
  { t: 'Essencial', d: 'Uma função principal, até 6 telas. Ex.: um portal onde o cliente acompanha o próprio processo.', lo: 9997, mo: 397, wk: [6, 10] },
  { t: 'Profissional', d: 'Algumas áreas, de 7 a 15 telas, com acesso para a equipe e para os clientes. Ex.: cadastro de casos com agenda e avisos.', lo: 19997, mo: 597, wk: [10, 16] },
  { t: 'Completo', d: 'Várias áreas, mais de 15 telas, aplicativo nas lojas ou ligação com outros sistemas. Ex.: o sistema do escritório com um app para os clientes.', lo: 39997, mo: 897, wk: [16, 24] },
  { t: 'Ainda não sei', d: 'A gente descobre junto no protótipo, e o valor fecha antes de começar.', lo: 9997, mo: 397, wk: [6, 16] },
]
const PORTE_AUTO: Porte[] = [
  { t: 'Uma tarefa', d: 'Ex.: o contato que chega pelo WhatsApp vai sozinho para a planilha e para a agenda.', lo: 1497, mo: 147, wk: [2, 3] },
  { t: 'Algumas tarefas', d: 'De 2 a 4 tarefas ligadas. Ex.: do primeiro contato ao contrato enviado para assinar.', lo: 2997, mo: 247, wk: [3, 6] },
  { t: 'A rotina inteira', d: '5 tarefas ou mais, ou com IA lendo e resumindo mensagens e documentos no meio do caminho.', lo: 5997, mo: 397, wk: [6, 10] },
  { t: 'Ainda não sei', d: 'O diagnóstico mapeia com você, e a proposta sai com preço fechado por tarefa.', lo: 1497, mo: 147, wk: [2, 6] },
]
const PORTE_SITE: Porte[] = [
  { t: 'Essencial', d: 'O site mais simples: até 4 páginas (início, sobre, áreas e contato), com WhatsApp e mapa.', lo: PK.site1.p, mo: PK.site1.m || 197, wk: [2, 3], lanc: true },
  { t: 'Profissional', d: 'Até 8 páginas: uma página para cada área de atuação e a apresentação da equipe.', lo: PK.site2.p, mo: PK.site2.m || 197, wk: [3, 5], lanc: true },
  { t: 'Avançado', d: 'Até 15 páginas, com artigos por área e ligação com agenda, formulário ou outras ferramentas.', lo: PK.site3.p, mo: PK.site3.m || 297, wk: [5, 8], lanc: true },
  { t: 'Sob medida', d: 'Para o que não cabe nos pacotes: mais de 15 páginas, área do cliente com login ou versão em outro idioma. Fica fora do lançamento.', lo: 7997, mo: 397, wk: [8, 12] },
  { t: 'Ainda não sei', d: 'A gente indica o pacote certo na conversa. O valor ao lado é o do Essencial, o ponto de partida.', lo: PK.site1.p, mo: 197, wk: [3, 8], lanc: true },
]
const PRAZO: Q = { k: 'prazo', s: 'Prazo', t: 'Para quando você precisa?', kind: 'one', o: [{ t: 'Sem pressa' }, { t: 'Nos próximos 3 meses' }, { t: 'Com urgência', d: 'A proposta diz se dá para fazer no prazo que você precisa' }] }

export const SVCS: Svc[] = [
  {
    id: 'app', f: 'tc', n: 'Aplicativo ou sistema', d: 'Uma ferramenta própria, no celular ou no navegador.', kind: 'faixa',
    mo: { v: 397, t: 'Hospedagem, suporte e ajustes', obrig: true },
    start: { n: 'Protótipo navegável', p: PK.proto.p, d: 'Começa pelo protótipo das telas, abatido do valor do projeto.' },
    q: [
      { k: 'porte', s: 'Porte', t: 'Qual destes se parece mais com o que você imagina?', d: 'É só para o valor de entrada. O que você escrever nas próximas perguntas é o que define a proposta.', kind: 'porte', portes: PORTE_APP },
      { k: 'ideia', s: 'A ideia', t: 'Conte a ideia com as suas palavras.', d: 'Escreva à vontade, ou cole um texto que você já tenha preparado. Quanto mais detalhe, mais certeira fica a proposta.', kind: 'text', long: true, ph: 'Ex.: quero um aplicativo em que o cliente veja em que fase está o processo, mande documentos pelo celular e receba um aviso quando houver novidade, sem precisar me chamar no WhatsApp.' },
      { k: 'quem', s: 'Quem usa', t: 'Quem vai usar, e o que cada pessoa faz nele?', kind: 'text', ph: 'Ex.: eu e duas assistentes cadastramos os casos; os clientes só consultam e enviam documentos.' },
      { k: 'hoje', s: 'Como é hoje', t: 'Como isso é feito hoje?', d: 'Planilha, WhatsApp, papel, outro sistema: o que estiver no caminho.', kind: 'text', ph: 'Ex.: uma planilha por cliente e muita mensagem no WhatsApp perguntando como está o processo.' },
      { k: 'onde', s: 'Onde roda', t: 'Onde ele vai ser usado?', kind: 'one', o: [
        { t: 'No navegador', d: 'Abre no computador e no celular, sem instalar' },
        { t: 'Aplicativo de celular', d: 'Android e iPhone, nas lojas' },
        { t: 'Os dois' }, { t: 'Ainda não sei' },
      ] },
      { k: 'ref', s: 'Referências', t: 'Tem alguma referência?', d: 'Um aplicativo ou site parecido, um rascunho, o que não pode faltar. Pode pular.', kind: 'text', ph: 'Cole links ou descreva' },
      PRAZO,
    ],
  },
  {
    id: 'auto', f: 'tc', n: 'Automações', d: 'A tarefa que se repete toda semana passa a acontecer sozinha.', kind: 'faixa',
    mo: { v: 147, t: 'Monitoramento e ajustes', obrig: true },
    start: { n: 'Diagnóstico de automação', p: PK.diag.p, d: 'Começa por um diagnóstico das tarefas, abatido do valor do projeto.' },
    q: [
      { k: 'porte', s: 'Porte', t: 'Quanto você quer automatizar?', d: 'É só para o valor de entrada. O que você escrever a seguir é o que define a proposta.', kind: 'porte', portes: PORTE_AUTO },
      { k: 'tarefa', s: 'A tarefa hoje', t: 'Descreva a tarefa como ela acontece hoje, passo a passo.', d: 'Escreva à vontade, ou cole um texto pronto.', kind: 'text', long: true, ph: 'Ex.: o cliente manda mensagem no WhatsApp, eu copio nome e telefone para a planilha, marco a consulta na agenda e mando o contrato por e-mail para ele assinar.' },
      { k: 'ferr', s: 'Ferramentas', t: 'Quais ferramentas entram nisso?', d: 'Marque tudo o que fizer sentido.', kind: 'many', o: [
        { t: 'WhatsApp' }, { t: 'Formulário do site' }, { t: 'E-mail' }, { t: 'Planilha' }, { t: 'Agenda' }, { t: 'Sistema jurídico (7Box ou outro)' }, { t: 'Assinatura digital' },
      ] },
      { k: 'sozinho', s: 'O que muda', t: 'O que você quer que aconteça sozinho?', kind: 'text', ph: 'Ex.: o contato entrar na planilha e a consulta ser marcada, com confirmação para o cliente.' },
      { k: 'vol', s: 'Volume', t: 'Quantas vezes por mês isso acontece?', kind: 'one', o: [{ t: 'Até 50' }, { t: 'De 50 a 500' }, { t: 'Mais de 500' }, { t: 'Não sei' }] },
      { k: 'mais', s: 'Mais alguma coisa', t: 'Mais alguma coisa que a gente deve saber?', d: 'Pode pular.', kind: 'text', ph: 'Ex.: as mensagens chegam em dois números de WhatsApp diferentes.' },
    ],
  },
  {
    id: 'ia', f: 'tc', n: 'Estagiário de IA', d: 'Minutas no padrão do seu escritório, para revisar e assinar.', kind: 'fixo',
    mo: { v: iaMo(1), t: 'Ajustes, modelos novos e atualizações', obrig: true },
    q: [
      { k: 'areas', s: 'Áreas', t: 'Em quais áreas ele vai escrever?', d: 'O preço muda com o número de áreas.', kind: 'many', o: AREAS.map(t => ({ t })) },
      { k: 'pecas', s: 'Peças', t: 'Quais peças você mais faz?', kind: 'text', ph: 'Ex.: inicial de alimentos, contestação, acordo de guarda' },
      { k: 'mod', s: 'Modelos', t: 'Você tem peças-modelo prontas?', d: 'De 3 a 10 peças por área, sem dados de clientes.', kind: 'one', o: [{ t: 'Sim' }, { t: 'Algumas' }, { t: 'Ainda não', d: 'A Seven ajuda a escolher' }] },
      { k: 'tim', s: 'Timbrado', t: 'O escritório tem papel timbrado?', kind: 'one', o: [{ t: 'Sim' }, { t: 'Só o logo' }, { t: 'Ainda não' }] },
      { k: 'claude', s: 'Conta', t: 'Você já tem conta no Claude?', d: 'O estagiário é instalado na sua conta do Claude.', kind: 'one', o: [{ t: 'Sim' }, { t: 'Ainda não' }] },
    ],
  },
  {
    id: 'site', f: 'pr', n: 'Site', d: 'O site do escritório, do tamanho que ele precisa.', kind: 'faixa',
    mo: { v: 197, t: 'Hospedagem, segurança, backup e ajustes', obrig: true },
    q: [
      { k: 'porte', s: 'Porte', t: 'De que tamanho é o site?', kind: 'porte', portes: PORTE_SITE },
      { k: 'esc', s: 'O escritório', t: 'Conte sobre o escritório.', d: 'Áreas de atuação, cidade, para quem você trabalha e o que quer que a pessoa sinta ao entrar no site.', kind: 'text', long: true, ph: 'Ex.: advogada de família em Londrina, atendo principalmente mães em separação; quero um site acolhedor, que explique com calma e leve ao WhatsApp.' },
      { k: 'txt', s: 'Textos', t: 'Quem escreve os textos?', kind: 'one', o: [{ t: 'Eu já tenho' }, { t: 'A Seven escreve', d: 'O valor dos textos vem na proposta' }, { t: 'Metade e metade' }] },
      { k: 'marca', s: 'Identidade', t: 'O escritório já tem identidade visual?', kind: 'one', o: [{ t: 'Sim, logo, cores e fontes' }, { t: 'Só o logo' }, { t: 'Ainda não', d: 'A identidade visual é feita à parte, se você quiser', addon: 'marca1' }] },
      { k: 'dom', s: 'Domínio', t: 'O escritório já tem domínio?', d: 'O endereço do site, como seuescritorio.com.br.', kind: 'one', o: [{ t: 'Sim' }, { t: 'Ainda não', d: 'A Seven registra. O domínio é pago à parte, por ano' }] },
      { k: 'ref', s: 'Referências', t: 'Algum site que você gosta, e o que ele não pode deixar de ter?', d: 'Pode pular.', kind: 'text', ph: 'Cole links ou descreva o estilo e os recursos' },
      { ...PRAZO, o: [{ t: 'Sem pressa' }, { t: 'No próximo mês' }, { t: 'Com urgência', d: 'A proposta diz se dá para fazer no prazo que você precisa' }] },
    ],
  },
  {
    id: 'landing', f: 'pr', n: 'Landing page', d: 'Uma página que apresenta você e leva direto ao WhatsApp.', kind: 'fixo',
    mo: { v: PK.landing.m || 97, t: PK.landing.manT || 'Hospedagem e ajustes', obrig: true },
    q: [
      { k: 'sobre', s: 'Assunto', t: 'A página vai falar de quê?', kind: 'one', o: [{ t: 'Uma área de atuação' }, { t: 'O escritório todo' }, { t: 'Uma campanha de anúncios' }] },
      { k: 'obj', s: 'Objetivo', t: 'O que a pessoa deve fazer ao chegar na página?', kind: 'text', ph: 'Ex.: chamar no WhatsApp para falar de pensão' },
      { k: 'foto', s: 'Foto', t: 'Você tem foto profissional?', kind: 'one', o: [{ t: 'Sim' }, { t: 'Ainda não', d: 'A Seven indica como fazer' }] },
      { k: 'txt', s: 'Texto', t: 'E o texto da página?', kind: 'one', o: [{ t: 'Eu já tenho' }, { t: 'Preciso de ajuda' }] },
      { k: 'marca', s: 'Identidade', t: 'O escritório já tem identidade visual?', kind: 'one', o: [{ t: 'Sim' }, { t: 'Só o logo' }, { t: 'Ainda não', addon: 'marca1' }] },
    ],
  },
  {
    id: 'google', f: 'pr', n: 'Perfil no Google', d: 'Quem pesquisa a sua área na cidade encontra você.', kind: 'fixo',
    mo: { v: 0, t: 'Gestão mensal do perfil', obrig: false },
    q: [
      { k: 'tem', s: 'Perfil hoje', t: 'O escritório já tem perfil no Google?', kind: 'one', o: [{ t: 'Ainda não' }, { t: 'Tenho, mas está desatualizado' }, { t: 'Tenho e quero aparecer mais' }] },
      { k: 'end', s: 'Atendimento', t: 'Como você atende?', kind: 'one', o: [{ t: 'No escritório' }, { t: 'Só online' }, { t: 'Os dois' }] },
      { k: 'fotos', s: 'Fotos', t: 'Tem fotos do escritório e da equipe?', kind: 'one', o: [{ t: 'Sim' }, { t: 'Poucas' }, { t: 'Não' }] },
      { k: 'gestao', s: 'Gestão', t: 'Quer a gestão mensal depois da implantação?', d: 'Postagens, fotos novas, respostas às avaliações e um relatório por mês.', kind: 'one', o: [
        { t: 'Sim, quero', d: 'Recomendado: perfil parado perde posição', mo: PK.gmb.m }, { t: 'Depois eu decido' },
      ] },
    ],
  },
]
export const SVC: Record<string, Svc> = Object.fromEntries(SVCS.map(s => [s.id, s]))

/* ── o cálculo ── */
export type Est = {
  lo: number; hi: number; fullLo: number; fullHi: number; lanc: boolean
  mo: number; moT: string; moObrig: boolean
  wk: [number, number] | null
  porte: string | null          // o porte escolhido, quando o serviço é sob medida
  from: boolean                 // ainda sem porte: mostra o menor valor de entrada
  aPartir: boolean              // valor de entrada, sem teto
  addons: { n: string; p: number; now: number }[]
  answered: number
}
const filled = (v: Ans[string]) => v !== undefined && v !== '' && !(Array.isArray(v) && !v.length)
const picked = (q: Q, a: Ans): Opt[] => {
  const v = a[q.k]
  if (!q.o || v === undefined || typeof v === 'string') return []
  return (Array.isArray(v) ? v : [v]).map(i => q.o![i]).filter(Boolean)
}
export function estimate(s: Svc, a: Ans): Est {
  const answered = s.q.filter(q => filled(a[q.k])).length
  const addons = s.q.flatMap(q => picked(q, a)).flatMap(o => (o.addon && PK[o.addon] ? [PK[o.addon]] : [])).map(k => ({ n: k.n, p: k.p, now: lp(k.p) }))
  if (s.kind === 'fixo') {
    let p = 0, m = s.mo.v
    if (s.id === 'ia') { const n = Math.max(1, (a.areas as number[] | undefined)?.length || 1); p = iaFull(n); m = iaMo(n) }
    if (s.id === 'landing') p = PK.landing.p
    if (s.id === 'google') { p = PK.google.p; m = picked(s.q.find(q => q.k === 'gestao')!, a)[0]?.mo || 0 }
    return { lo: lp(p), hi: lp(p), fullLo: p, fullHi: p, lanc: lancOn(), mo: m, moT: s.mo.t, moObrig: s.mo.obrig || m > 0, wk: null, porte: null, from: false, aPartir: false, addons, answered }
  }
  const pq = s.q.find(q => q.kind === 'porte')!, ps = pq.portes!, i = a[pq.k]
  const P = typeof i === 'number' ? ps[i] : null
  const base = P || ps.reduce((m, x) => (x.lo < m.lo ? x : m), ps[0])
  const on = lancOn() && !!base.lanc, hi = base.hi ?? base.lo
  return {
    lo: on ? lp(base.lo) : base.lo, hi: on ? lp(hi) : hi, fullLo: base.lo, fullHi: hi, lanc: on,
    mo: base.mo, moT: s.mo.t, moObrig: s.mo.obrig, wk: P ? P.wk : null, porte: P ? P.t : null, from: !P, aPartir: !P || base.hi === undefined, addons, answered,
  }
}

export const answerText = (q: Q, a: Ans) => {
  const v = a[q.k]
  if (v === undefined || !filled(v)) return ''
  if (typeof v === 'string') return v
  if (q.kind === 'porte') return typeof v === 'number' ? q.portes?.[v]?.t || '' : ''
  return (Array.isArray(v) ? v : [v]).map(i => q.o?.[i]?.t).filter(Boolean).join(', ')
}
export const priceText = (_s: Svc, e: Est) => (e.aPartir ? `a partir de ${brl(e.lo)}` : e.lo === e.hi ? brl(e.lo) : `${brl(e.lo)} a ${brl(e.hi)}`)
export const moText = (e: Est) => (e.mo > 0 ? `${brl(e.mo)}/mês${e.moObrig ? '' : ' (opcional)'}` : '')
export const priceLabel = (s: Svc, e: Est) => (s.kind === 'fixo' ? 'Preço' : !e.porte ? 'Projetos a partir de' : s.id === 'site' ? (e.porte === 'Ainda não sei' ? 'Sites' : e.porte === 'Sob medida' ? 'Site sob medida' : `Site ${e.porte}`) : `Porte ${e.porte.toLowerCase()}`)
export const porteNow = (o: Porte) => (o.lanc && lancOn() ? lp(o.lo) : o.lo)
export const porteText = (o: Porte) => (o.hi === undefined ? `a partir de ${brl(porteNow(o))}` : brl(porteNow(o)))

// o texto que vai para o WhatsApp, para o contato e para o PDF
// O texto que vai para o WhatsApp, no mesmo molde do pedido da sacola: código no topo, *negrito* nos títulos.
export function summary(s: Svc, a: Ans, e: Est, who?: { nome?: string; whats?: string; email?: string }, n?: string) {
  const L = [n ? `*Orçamento ${n}*` : '*Orçamento*', '_Raio-X de orçamento, site da Seven_', '', 'Olá! Fiz o Raio-X e quero a proposta.', '', `*${s.n}*`]
  if (e.porte) L.push(`Porte: ${e.porte}`)
  L.push(`${s.kind === 'fixo' ? 'Preço' : 'Valor'}: ${priceText(s, e)}`)
  if (e.lanc) L.push(`_Valor cheio ${brl(e.fullLo)}, com ${LANC.pct}% de lançamento até ${dEnd()}_`)
  if (e.mo > 0) L.push(`Mensalidade: ${s.kind === 'faixa' ? 'a partir de ' : ''}${moText(e)}, ${e.moT.toLowerCase()}`)
  if (e.wk) L.push(`Prazo médio: ${e.wk[0]} a ${e.wk[1]} semanas`)
  const ans = s.q.filter(q => q.kind !== 'porte').map(q => [q.s, answerText(q, a)] as const).filter(([, t]) => t)
  if (ans.length) { L.push('', '*O que eu contei*'); ans.forEach(([q, t]) => L.push(`- ${q}: ${t}`)) }
  if (who?.nome || who?.whats || who?.email) {
    L.push('', '*Meus dados*')
    if (who.nome) L.push(`Nome: ${who.nome}`)
    if (who.whats) L.push(`WhatsApp: ${who.whats}`)
    if (who.email) L.push(`E-mail: ${who.email}`)
  }
  L.push('', 'Pode me mandar a proposta?')
  return L.join('\n')
}
