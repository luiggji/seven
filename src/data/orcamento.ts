import { AREAS, LANC, PK, brl, iaFull, iaMo, lancOn, lp } from '@/data/catalog'

// Raio-X de orçamento da Tecnologia e da Presença.
// Serviços sob medida (aplicativo, automações, site) saem com uma faixa de preço, a mensalidade e o prazo,
// e mostram o que mais pesou no valor. Serviços de preço fixo (Estagiário de IA, landing page, Perfil no Google)
// mostram o preço da tabela e guardam o briefing, para a conversa começar com informação.
//
// TABELA-RASCUNHO: todos os valores abaixo (lo/hi, mul, mo, wk) são uma proposta da Seven para a Ellen e o Luiggi
// aprovarem. Os mínimos batem com o "a partir de" do catálogo. Ajuste aqui, num lugar só.

export type Opt = {
  t: string; d?: string
  lo?: number; hi?: number   // soma ao valor (de / até)
  mul?: number               // multiplica o valor-base
  base?: [number, number]    // troca o valor-base (ex.: faixa de páginas do site)
  lanc?: boolean             // o valor-base desta opção entra no desconto de lançamento
  mo?: number                // soma à mensalidade
  moBase?: number            // troca a mensalidade-base
  wk?: number                // multiplica o prazo
  wkBase?: [number, number]  // troca o prazo-base, em semanas
}
export type Q = { k: string; s: string; t: string; d?: string; kind: 'one' | 'many' | 'text'; o?: Opt[]; ph?: string }
export type Svc = {
  id: string; f: 'tc' | 'pr'; n: string; d: string; kind: 'faixa' | 'fixo'
  base?: [number, number]; wk?: [number, number]; mo: { v: number; t: string; obrig: boolean }
  start?: { n: string; p: number; d: string }
  q: Q[]
}
export type Ans = Record<string, number | number[] | string | undefined>

const A = (t: string, lo: number, hi: number, extra: Partial<Opt> = {}): Opt => ({ t, lo, hi, ...extra })

export const SVCS: Svc[] = [
  {
    id: 'app', f: 'tc', n: 'Aplicativo ou sistema', d: 'Uma ferramenta própria, no celular ou no navegador.', kind: 'faixa',
    base: [15000, 20000], wk: [8, 12], mo: { v: 397, t: 'Hospedagem, suporte e ajustes', obrig: true },
    start: { n: 'Protótipo navegável', p: PK.proto.p, d: 'Começa pelo protótipo das telas, abatido do valor do projeto.' },
    q: [
      { k: 'onde', s: 'Onde roda', t: 'Onde ele vai ser usado?', kind: 'one', o: [
        { t: 'No navegador', d: 'Abre no computador e no celular, sem instalar', mul: 1 },
        { t: 'Aplicativo de celular', d: 'Android e iPhone, nas lojas', mul: 1.35, mo: 200, wk: 1.2 },
        { t: 'Os dois', d: 'Navegador e aplicativo nas lojas', mul: 1.6, mo: 250, wk: 1.3 },
      ] },
      { k: 'quem', s: 'Quem usa', t: 'Quem vai usar?', kind: 'one', o: [
        { t: 'Só a equipe do escritório', mul: 1 },
        { t: 'A equipe e os clientes', d: 'Cada cliente vê só o que é dele', mul: 1.2 },
        { t: 'Qualquer pessoa', d: 'Aberto ao público, com cadastro', mul: 1.4, mo: 150 },
      ] },
      { k: 'tam', s: 'Tamanho', t: 'Que tamanho você imagina?', d: 'Cada tela é uma página do aplicativo, como a lista de clientes ou a agenda.', kind: 'one', o: [
        { t: 'Pequeno', d: 'Até 6 telas, uma função principal', mul: 1 },
        { t: 'Médio', d: 'De 7 a 15 telas', mul: 1.5, wk: 1.4 },
        { t: 'Grande', d: 'Mais de 15 telas, várias áreas', mul: 2.1, wk: 1.9 },
        { t: 'Ainda não sei', d: 'A gente descobre junto, no protótipo', mul: 1.3, wk: 1.2 },
      ] },
      { k: 'func', s: 'Funções', t: 'O que ele precisa fazer?', d: 'Marque tudo o que fizer sentido.', kind: 'many', o: [
        A('Login e níveis de acesso', 1500, 2500),
        A('Cadastro de clientes e casos', 2000, 3500),
        A('Agenda e lembretes', 1500, 2500),
        A('Documentos e assinatura digital', 2500, 4000),
        A('Pagamentos e cobranças', 3000, 5000),
        A('Avisos por WhatsApp ou e-mail', 2000, 3500),
        A('Painel com números e relatórios', 2500, 4000),
        A('Inteligência artificial', 3000, 6000, { d: 'Resumos, minutas, triagem de mensagens', mo: 150 }),
      ] },
      { k: 'integ', s: 'Integrações', t: 'Ele precisa conversar com outros sistemas?', d: 'Por exemplo: 7Box, Google Agenda, planilhas ou o sistema do tribunal.', kind: 'one', o: [
        { t: 'Não' }, A('Com 1 ou 2 sistemas', 2500, 4000), A('Com 3 ou mais', 6000, 10000, { wk: 1.2 }), A('Não sei', 1500, 4000),
      ] },
      { k: 'marca', s: 'Identidade', t: 'O escritório já tem identidade visual?', kind: 'one', o: [
        { t: 'Sim, logo, cores e fontes' }, A('Só o logo', 1500, 2500, { d: 'A Seven completa as cores e o visual das telas' }), A('Ainda não', 3000, 4500, { d: 'A Seven cria o visual do aplicativo' }),
      ] },
      { k: 'prazo', s: 'Prazo', t: 'Para quando você precisa?', kind: 'one', o: [
        { t: 'Sem pressa' }, { t: 'Em até 3 meses' }, { t: 'Com urgência', d: 'Menos de 2 meses, com equipe dedicada', mul: 1.2, wk: 0.75 },
      ] },
      { k: 'dor', s: 'O problema', t: 'Em uma frase: que problema ele resolve, e para quem?', kind: 'text', ph: 'Ex.: os clientes perguntam toda hora como está o processo' },
    ],
  },
  {
    id: 'auto', f: 'tc', n: 'Automações', d: 'A tarefa que se repete toda semana passa a acontecer sozinha.', kind: 'faixa',
    base: [1497, 2497], wk: [2, 4], mo: { v: 147, t: 'Monitoramento e ajustes', obrig: true },
    start: { n: 'Diagnóstico de automação', p: PK.diag.p, d: 'Começa por um diagnóstico das tarefas, abatido do valor do projeto.' },
    q: [
      { k: 'qtd', s: 'Quantas', t: 'Quantas tarefas você quer automatizar?', kind: 'one', o: [
        { t: 'Uma', mul: 1 }, { t: 'De 2 a 4', mul: 2.2, wk: 1.6 }, { t: '5 ou mais', mul: 3.8, wk: 2.4 }, { t: 'Ainda não sei', d: 'O diagnóstico mapeia com você', mul: 1.6, wk: 1.3 },
      ] },
      { k: 'ini', s: 'Onde começa', t: 'Onde essas tarefas começam hoje?', d: 'Marque tudo o que fizer sentido.', kind: 'many', o: [
        A('WhatsApp', 200, 400), A('Formulário do site', 200, 400), A('E-mail', 200, 400), A('Planilha', 150, 300), A('Sistema jurídico (7Box ou outro)', 400, 800), A('Agenda', 150, 300),
      ] },
      { k: 'fim', s: 'O que acontece', t: 'O que precisa acontecer sozinho?', d: 'Marque tudo o que fizer sentido.', kind: 'many', o: [
        A('Salvar o contato numa planilha ou sistema', 200, 400), A('Marcar na agenda', 300, 500), A('Enviar mensagens ou lembretes', 400, 700), A('Gerar documento ou contrato', 600, 1000),
        A('Mandar para assinatura digital', 500, 900), A('Calcular e avisar prazos', 800, 1500), A('Montar relatórios', 500, 900),
      ] },
      { k: 'vol', s: 'Volume', t: 'Quantas vezes por mês isso acontece?', kind: 'one', o: [
        { t: 'Até 50' }, A('De 50 a 500', 300, 600, { mo: 100 }), A('Mais de 500', 800, 1500, { mo: 250 }),
      ] },
      { k: 'ia', s: 'IA', t: 'Precisa de IA no meio do caminho?', d: 'Para ler, resumir ou classificar mensagens e documentos.', kind: 'one', o: [
        { t: 'Não' }, A('Sim', 1200, 2500, { mo: 100 }), { t: 'Não sei' },
      ] },
      { k: 'ferr', s: 'Ferramentas', t: 'As ferramentas que vão ser usadas já estão assinadas?', d: 'Algumas automações usam serviços pagos à parte, como a assinatura digital.', kind: 'one', o: [
        { t: 'Sim, já uso tudo' }, { t: 'Algumas' }, { t: 'Preciso de indicação' },
      ] },
      { k: 'dor', s: 'A tarefa', t: 'Qual tarefa mais toma o seu tempo hoje?', kind: 'text', ph: 'Ex.: copiar os dados de cada cliente do WhatsApp para a planilha' },
    ],
  },
  {
    id: 'ia', f: 'tc', n: 'Estagiário de IA', d: 'Minutas no padrão do seu escritório, para revisar e assinar.', kind: 'fixo',
    mo: { v: iaMo(1), t: 'Ajustes, modelos novos e atualizações', obrig: true },
    q: [
      { k: 'areas', s: 'Áreas', t: 'Em quais áreas ele vai escrever?', d: 'O preço muda com o número de áreas.', kind: 'many', o: AREAS.map(t => ({ t })) },
      { k: 'vol', s: 'Volume', t: 'Quantas peças o escritório faz por mês?', kind: 'one', o: [{ t: 'Até 10' }, { t: 'De 10 a 40' }, { t: 'Mais de 40' }] },
      { k: 'mod', s: 'Modelos', t: 'Você tem peças-modelo prontas?', d: 'De 3 a 10 peças por área, sem dados de clientes.', kind: 'one', o: [{ t: 'Sim' }, { t: 'Algumas' }, { t: 'Ainda não', d: 'A Seven ajuda a escolher' }] },
      { k: 'tim', s: 'Timbrado', t: 'O escritório tem papel timbrado?', kind: 'one', o: [{ t: 'Sim' }, { t: 'Só o logo' }, { t: 'Ainda não' }] },
      { k: 'claude', s: 'Conta', t: 'Você já tem conta no Claude?', d: 'O estagiário é instalado na sua conta do Claude.', kind: 'one', o: [{ t: 'Sim' }, { t: 'Ainda não' }] },
      { k: 'pecas', s: 'Peças', t: 'Quais peças você mais faz?', kind: 'text', ph: 'Ex.: inicial de alimentos, contestação, acordo de guarda' },
    ],
  },
  {
    id: 'site', f: 'pr', n: 'Site', d: 'O site do escritório, do tamanho que ele precisa.', kind: 'faixa',
    base: [PK.site1.p, PK.site3.p], wk: [3, 6], mo: { v: 197, t: 'Hospedagem, segurança, backup e ajustes', obrig: true },
    q: [
      { k: 'pag', s: 'Páginas', t: 'Quantas páginas o site precisa ter?', d: 'Início, sobre, uma por área de atuação, contato.', kind: 'one', o: [
        { t: 'Até 4', d: PK.site1.n, base: [PK.site1.p, PK.site1.p], lanc: true, moBase: PK.site1.m, wkBase: [2, 3] },
        { t: 'De 5 a 8', d: PK.site2.n, base: [PK.site2.p, PK.site2.p], lanc: true, moBase: PK.site2.m, wkBase: [3, 5] },
        { t: 'De 9 a 15', d: PK.site3.n, base: [PK.site3.p, PK.site3.p], lanc: true, moBase: PK.site3.m, wkBase: [5, 8] },
        { t: 'Mais de 15', d: 'Projeto sob medida', base: [7997, 11997], moBase: 397, wkBase: [8, 12] },
        { t: 'Ainda não sei', d: 'A gente define junto', base: [PK.site1.p, PK.site3.p], lanc: true, moBase: 197, wkBase: [3, 6] },
      ] },
      { k: 'txt', s: 'Textos', t: 'Quem escreve os textos?', kind: 'one', o: [
        { t: 'Eu já tenho' }, A('A Seven escreve', 600, 1800, { d: 'Textos por área, revisados por você' }), A('Metade e metade', 300, 900),
      ] },
      { k: 'marca', s: 'Identidade', t: 'O escritório já tem identidade visual?', kind: 'one', o: [
        { t: 'Sim' }, { t: 'Só o logo' }, A('Ainda não', PK.marca1.p, PK.marca1.p, { d: `Inclui a ${PK.marca1.n}`, lanc: true }),
      ] },
      { k: 'rec', s: 'Recursos', t: 'O que mais o site precisa ter?', d: 'Marque o que fizer sentido. Pode não marcar nada.', kind: 'many', o: [
        A('Artigos por área', 800, 1500, { d: 'Conteúdo que ajuda a aparecer nas buscas', mo: 100 }), A('Agendamento de consultas', 600, 1200), A('Área do cliente com login', 2500, 4500),
        A('Ligação com o 7Box ou outro sistema', 1000, 2000), A('Versão em outro idioma', 1200, 2500),
      ] },
      { k: 'dom', s: 'Domínio', t: 'O escritório já tem domínio?', d: 'O endereço do site, como seuescritorio.com.br.', kind: 'one', o: [{ t: 'Sim' }, { t: 'Ainda não', d: 'A Seven registra. O domínio é pago à parte, por ano' }] },
      { k: 'prazo', s: 'Prazo', t: 'Para quando você precisa?', kind: 'one', o: [{ t: 'Sem pressa' }, { t: 'Em até 1 mês' }, { t: 'Com urgência', mul: 1.15, wk: 0.7 }] },
      { k: 'ref', s: 'Referência', t: 'Algum site que você gosta como referência?', kind: 'text', ph: 'Cole o endereço ou descreva o estilo' },
    ],
  },
  {
    id: 'landing', f: 'pr', n: 'Landing page', d: 'Uma página que apresenta você e leva direto ao WhatsApp.', kind: 'fixo',
    mo: { v: PK.landing.m || 97, t: PK.landing.manT || 'Hospedagem e ajustes', obrig: true },
    q: [
      { k: 'sobre', s: 'Assunto', t: 'A página vai falar de quê?', kind: 'one', o: [{ t: 'Uma área de atuação' }, { t: 'O escritório todo' }, { t: 'Uma campanha de anúncios' }] },
      { k: 'foto', s: 'Foto', t: 'Você tem foto profissional?', kind: 'one', o: [{ t: 'Sim' }, { t: 'Ainda não', d: 'A Seven indica como fazer' }] },
      { k: 'txt', s: 'Texto', t: 'E o texto da página?', kind: 'one', o: [{ t: 'Eu já tenho' }, { t: 'Preciso de ajuda' }] },
      { k: 'marca', s: 'Identidade', t: 'O escritório já tem identidade visual?', kind: 'one', o: [{ t: 'Sim' }, { t: 'Só o logo' }, { t: 'Ainda não' }] },
      { k: 'dom', s: 'Domínio', t: 'O escritório já tem domínio?', kind: 'one', o: [{ t: 'Sim' }, { t: 'Ainda não' }] },
      { k: 'obj', s: 'Objetivo', t: 'O que a pessoa deve fazer ao chegar na página?', kind: 'text', ph: 'Ex.: chamar no WhatsApp para falar de pensão' },
    ],
  },
  {
    id: 'google', f: 'pr', n: 'Perfil no Google', d: 'Quem pesquisa a sua área na cidade encontra você.', kind: 'fixo',
    mo: { v: 0, t: 'Gestão mensal do perfil', obrig: false },
    q: [
      { k: 'tem', s: 'Perfil hoje', t: 'O escritório já tem perfil no Google?', kind: 'one', o: [{ t: 'Ainda não' }, { t: 'Tenho, mas está desatualizado' }, { t: 'Tenho e quero aparecer mais' }] },
      { k: 'end', s: 'Atendimento', t: 'Como você atende?', kind: 'one', o: [{ t: 'No escritório' }, { t: 'Só online' }, { t: 'Os dois' }] },
      { k: 'fotos', s: 'Fotos', t: 'Tem fotos do escritório e da equipe?', kind: 'one', o: [{ t: 'Sim' }, { t: 'Poucas' }, { t: 'Não' }] },
      { k: 'aval', s: 'Avaliações', t: 'Quantas avaliações o perfil tem hoje?', kind: 'one', o: [{ t: 'Nenhuma' }, { t: 'Até 10' }, { t: 'Mais de 10' }] },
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
  pesos: { t: string; v: number }[]
  answered: number
}
const round = (v: number) => (v < 10000 ? Math.round(v / 100) * 100 : Math.round(v / 500) * 500)
const picked = (q: Q, a: Ans): Opt[] => {
  const v = a[q.k]
  if (!q.o || v === undefined || typeof v === 'string') return []
  return (Array.isArray(v) ? v : [v]).map(i => q.o![i]).filter(Boolean)
}
export function estimate(s: Svc, a: Ans): Est {
  const answered = s.q.filter(q => a[q.k] !== undefined && a[q.k] !== '' && !(Array.isArray(a[q.k]) && !(a[q.k] as number[]).length)).length
  if (s.kind === 'fixo') {
    let p = 0, m = s.mo.v
    if (s.id === 'ia') { const n = Math.max(1, (a.areas as number[] | undefined)?.length || 1); p = iaFull(n); m = iaMo(n) }
    if (s.id === 'landing') p = PK.landing.p
    if (s.id === 'google') { p = PK.google.p; m = picked(s.q[4], a)[0]?.mo || 0 }
    return { lo: lp(p), hi: lp(p), fullLo: p, fullHi: p, lanc: lancOn(), mo: m, moT: s.mo.t, moObrig: s.mo.obrig || m > 0, wk: null, pesos: [], answered }
  }
  let [b0, b1] = s.base!, launchBase = false, mul = 1, lo = 0, hi = 0, loL = 0, hiL = 0, mo = s.mo.v, wk0 = s.wk![0], wk1 = s.wk![1], wkMul = 1
  const pesos: { t: string; v: number }[] = []
  for (const q of s.q) for (const o of picked(q, a)) {
    if (o.base) { [b0, b1] = o.base; launchBase = !!o.lanc }
    if (o.moBase) mo = o.moBase
    if (o.wkBase) [wk0, wk1] = o.wkBase
  }
  for (const q of s.q) for (const o of picked(q, a)) {
    if (o.mul) mul *= o.mul
    if (o.lo || o.hi) { const l = o.lo || 0, h = o.hi || 0; if (o.lanc) { loL += l; hiL += h } else { lo += l; hi += h } }
    if (o.mo) mo += o.mo
    if (o.wk) wkMul *= o.wk
    const avg = (b0 + b1) / 2, v = (o.mul ? (o.mul - 1) * avg : 0) + ((o.lo || 0) + (o.hi || 0)) / 2
    if (v > 0) pesos.push({ v: round(v), t: q.kind === 'many' ? o.t : `${q.s}: ${o.t.charAt(0).toLowerCase()}${o.t.slice(1)}` })
  }
  const fullLo = round(b0 * mul + lo + loL), fullHi = round(b1 * mul + hi + hiL)
  const on = lancOn() && (launchBase || loL > 0)
  const lb0 = launchBase ? lp(b0) : b0, lb1 = launchBase ? lp(b1) : b1
  const lLo = round(lb0 * mul + lo + lp(loL)), lHi = round(lb1 * mul + hi + lp(hiL))
  const w0 = Math.max(1, Math.round(wk0 * wkMul)), w1 = Math.max(w0 + 1, Math.round(wk1 * wkMul))
  return { lo: on ? lLo : fullLo, hi: on ? lHi : fullHi, fullLo, fullHi, lanc: on, mo, moT: s.mo.t, moObrig: s.mo.obrig, wk: [w0, w1], pesos: pesos.sort((x, y) => y.v - x.v).slice(0, 3), answered }
}

export const answerText = (q: Q, a: Ans) => {
  const v = a[q.k]
  if (v === undefined || v === '' || (Array.isArray(v) && !v.length)) return ''
  if (typeof v === 'string') return v
  return (Array.isArray(v) ? v : [v]).map(i => q.o?.[i]?.t).filter(Boolean).join(', ')
}
export const priceText = (s: Svc, e: Est) => (e.lo === e.hi ? brl(e.lo) : `${brl(e.lo)} a ${brl(e.hi)}`)
export const moText = (e: Est) => (e.mo > 0 ? `${brl(e.mo)}/mês${e.moObrig ? '' : ' (opcional)'}` : '')

// o texto que vai para o WhatsApp, para o contato e para o PDF
export function summary(s: Svc, a: Ans, e: Est, who?: { nome?: string; whats?: string; email?: string }) {
  const L = [`Olá! Fiz o Raio-X de orçamento no site da Seven.`, ``, `Serviço: ${s.n}`, `${s.kind === 'fixo' ? 'Preço' : 'Estimativa'}: ${priceText(s, e)}${e.lanc ? ` (com o lançamento de ${LANC.pct}%)` : ''}`]
  if (e.mo > 0) L.push(`Mensalidade: ${moText(e)}, ${e.moT.toLowerCase()}`)
  if (e.wk) L.push(`Prazo estimado: ${e.wk[0]} a ${e.wk[1]} semanas`)
  L.push(``, `Minhas respostas:`)
  s.q.forEach(q => { const t = answerText(q, a); if (t) L.push(`- ${q.s}: ${t}`) })
  if (who?.nome) L.push(``, `Nome: ${who.nome}`)
  if (who?.whats) L.push(`WhatsApp: ${who.whats}`)
  if (who?.email) L.push(`E-mail: ${who.email}`)
  return L.join('\n')
}
