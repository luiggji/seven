// Raio-X do escritório: as mesmas 7 perguntas e a mesma pontuação da V1 (já calibradas).
export type Opt = { t: string; s?: string; w: Record<string, number> };
export type Q = { k: string; q: string; h?: string; m?: number; o: Opt[] };

export const QS: Q[] = [
  { k: 'Momento', q: 'Em que momento está a sua advocacia?', h: 'Escolha a frase mais próxima de hoje.', o: [
    { t: 'Estou começando', s: 'Primeiros clientes, estrutura em construção', w: { gratis: 2, ment: 2, google: 2, landing: 2, cursos: 1 } },
    { t: 'Tenho clientes, mas falta estrutura', s: 'Atendo bem, mas tudo depende de mim', w: { ment: 3, box: 2, caixa: 2, auto: 1 } },
    { t: 'Tenho equipe e quero crescer', s: 'Preciso de processo, números e presença', w: { box: 3, site: 2, trafego: 2, caixa: 1, app: 1 } },
    { t: 'Quero modernizar o que já funciona', s: 'Ganhar tempo com tecnologia', w: { ia: 3, auto: 2, app: 2, box: 1 } } ] },
  { k: 'O que pesa', q: 'O que mais pesa na sua semana hoje?', o: [
    { t: 'Não sei quanto o escritório realmente fatura', w: { box: 3, caixa: 3, ment: 1 } },
    { t: 'Peças e tarefas repetitivas tomam horas', w: { ia: 4, auto: 2 } },
    { t: 'Poucos clientes chegam até mim', w: { google: 3, landing: 2, ment: 2, trafego: 1 } },
    { t: 'Atendo, mas o cliente some depois da consulta', w: { ment: 4, auto: 1 } },
    { t: 'Prazos e processos espalhados', w: { box: 4, auto: 1 } },
    { t: 'Não sei por onde começar a estruturar', w: { gratis: 3, ment: 2, caixa: 1 } } ] },
  { k: 'Como chegam', q: 'Como o cliente encontra você hoje?', o: [
    { t: 'Só por indicação', w: { google: 3, landing: 2 } },
    { t: 'Pelo Instagram', w: { landing: 3, google: 2, ident: 1 } },
    { t: 'Pelo Google, mas não tenho site', w: { landing: 2, site: 2 } },
    { t: 'Tenho site, mas ele está desatualizado', w: { site: 3, ident: 1 } },
    { t: 'Google e site já estão em dia', w: { trafego: 3 } } ] },
  { k: 'Tecnologia', q: 'Como a tecnologia entra no seu escritório?', o: [
    { t: 'Quase nada: papel, planilhas e WhatsApp', w: { box: 3, auto: 1, cursos: 1 } },
    { t: 'Uso IA às vezes, cada um de um jeito', w: { ia: 3, caixa: 1 } },
    { t: 'Já uso um sistema de gestão', w: { auto: 2, ia: 1, app: 1, box: -3 } },
    { t: 'Já automatizo algumas coisas', w: { app: 3, ia: 1 } } ] },
  { k: 'Tirar da mesa', q: 'O que você tiraria da sua mesa amanhã?', h: 'Pode escolher até três.', m: 3, o: [
    { t: 'Rascunhar minutas de peças', w: { ia: 4 } },
    { t: 'Marcar e confirmar consultas', w: { auto: 4 } },
    { t: 'Controlar o financeiro', w: { box: 3, caixa: 1 } },
    { t: 'Acompanhar prazos e intimações', w: { box: 3 } },
    { t: 'Pensar no marketing do escritório', w: { trafego: 2, ident: 1, ment: 1 } },
    { t: 'Um processo que só o meu escritório tem', w: { app: 4 } } ] },
  { k: 'Como aprende', q: 'Como você prefere aprender gestão?', o: [
    { t: 'Com acompanhamento, em turma pequena', w: { ment: 4 } },
    { t: 'Em comunidade, com encontros ao vivo', w: { caixa: 4 } },
    { t: 'No meu ritmo, com aulas curtas', w: { cursos: 4 } },
    { t: 'Começando por algo gratuito', w: { gratis: 4 } },
    { t: 'Prefiro que façam por mim', w: { google: 1, landing: 1, auto: 1, ia: 1, ment: -2, caixa: -2, cursos: -2, gratis: -1 } } ] },
  { k: 'Vitória em 90 dias', q: 'O que seria uma vitória nos próximos 90 dias?', o: [
    { t: 'Ser encontrado por quem procura um advogado', w: { google: 3, landing: 2, site: 1 } },
    { t: 'Financeiro e prazos sob controle', w: { box: 3, caixa: 1 } },
    { t: 'Ganhar horas na semana', w: { ia: 2, auto: 2 } },
    { t: 'Ter um plano claro para o escritório', w: { ment: 3, caixa: 1 } },
    { t: 'Lançar uma ferramenta própria', w: { app: 4 } } ] },
];

export type FrontKey = 'g' | 'o' | 't' | 'p';
export type Door = 'ed' | 'bx' | 'tc' | 'pr';
export const FR: { k: FrontKey; n: string; door: Door; color: string; read: string }[] = [
  { k: 'g', n: 'Gestão', door: 'ed', color: 'var(--f-g)', read: 'O escritório ainda depende muito de você. Números claros, processos e um plano são o primeiro passo.' },
  { k: 'o', n: 'Organização', door: 'bx', color: 'var(--f-o)', read: 'Prazos, processos e financeiro estão espalhados. Reunir tudo num só lugar devolve controle e tempo.' },
  { k: 't', n: 'Tecnologia', door: 'tc', color: 'var(--f-t)', read: 'Tarefas repetitivas ainda tomam horas da semana. A tecnologia pode tirar isso da sua mesa.' },
  { k: 'p', n: 'Presença digital', door: 'pr', color: 'var(--f-p)', read: 'Quem procura um advogado ainda não encontra você com facilidade. Estar bem no Google é o começo.' },
];

const RXB: Record<string, number>[][] = [
  [{ g: 20, o: 20, t: 25, p: 20 }, { g: 35, o: 30, t: 30, p: 35 }, { g: 55, o: 50, t: 40, p: 45 }, { g: 65, o: 60, t: 45, p: 55 }],
  [{ g: -10, o: -5 }, { t: -8 }, { p: -8 }, { g: -8, p: -3 }, { o: -10 }, { g: -10 }],
  [{ p: 15 }, { p: 35 }, { p: 45 }, { p: 50 }, { p: 85 }],
  [{ t: 20, o: 15 }, { t: 40, o: 25 }, { t: 45, o: 65 }, { t: 75, o: 60 }],
  [{ t: -3 }, { t: -2, o: -2 }, { o: -3, g: -2 }, { o: -3 }, { p: -3 }, { t: -2 }],
];

export function rx(a: number[][]) {
  const at = (i: number) => (a[i] || [0])[0];
  const b = RXB[0][at(0)];
  const s: Record<string, number> = { ...b };
  s.p = Math.round(0.35 * b.p + 0.65 * RXB[2][at(2)].p);
  s.t = Math.round(0.35 * b.t + 0.65 * RXB[3][at(3)].t);
  s.o = Math.round(0.4 * b.o + 0.6 * RXB[3][at(3)].o);
  [1, 4].forEach(qi => (a[qi] || []).forEach(oi => Object.entries(RXB[qi][oi] || {}).forEach(([k, v]) => (s[k] += v))));
  Object.keys(s).forEach(k => (s[k] = Math.max(12, Math.min(95, s[k]))));
  const low = FR.slice().sort((x, y) => s[x.k] - s[y.k])[0];
  const total = Math.round(FR.reduce((t, f) => t + s[f.k], 0) / FR.length);
  return { s: s as Record<FrontKey, number>, low, total };
}

export const level = (v: number) => (v < 40 ? { t: 'Atenção', c: 'var(--lv-lo)' } : v < 70 ? { t: 'Em construção', c: 'var(--lv-mid)' } : { t: 'Em dia', c: 'var(--lv-hi)' });

export const OF: Record<string, { n: string; door: Door; d: string; cta: string; href: string }> = {
  ment: { n: 'Mentoria Virada Estratégica', door: 'ed', d: 'Turma pequena e encontros ao vivo com a Ellen para destravar contatos, consulta e proposta.', cta: 'Conhecer a mentoria', href: 'https://ellenconrado.com/mentoria/' },
  caixa: { n: 'Caixa Forte', door: 'ed', d: 'Comunidade de gestão com um tema por mês: financeiro, IA, processos, atendimento e honorários.', cta: 'Conhecer a Caixa Forte', href: 'https://ellenconrado.com/caixa-forte/' },
  cursos: { n: 'Cursos rápidos', door: 'ed', d: 'Aulas curtas, com prévia gratuita, para aprender gestão no seu ritmo.', cta: 'Ver os cursos', href: 'https://ellenconrado.com/#vitrine' },
  gratis: { n: 'Diagnóstico gratuito com a Ellen', door: 'ed', d: 'Aponta o maior gargalo do escritório e mostra onde o cliente se perde.', cta: 'Fazer o diagnóstico gratuito', href: 'https://ellenconrado.com/diagnostico/' },
  box: { n: '7Box', door: 'bx', d: 'Processos, prazos, clientes e financeiro num só painel, para ver onde o escritório ganha e onde perde.', cta: 'Conhecer o 7Box', href: '#/7box' },
  ia: { n: 'Estagiários de IA', door: 'tc', d: 'Minutas no padrão do seu escritório, a partir dos seus modelos, sempre com a sua revisão.', cta: 'Ver os estagiários de IA', href: '#/tecnologia' },
  auto: { n: 'Agendamento e automações', door: 'tc', d: 'Consultas marcadas com confirmação e tarefas repetitivas acontecendo sozinhas.', cta: 'Ver automações', href: '#/tecnologia' },
  app: { n: 'Aplicativo sob medida', door: 'tc', d: 'Uma ferramenta própria para o processo que os sistemas prontos não cobrem.', cta: 'Falar com o Luiggi', href: '#/tecnologia' },
  google: { n: 'Perfil da Empresa no Google', door: 'pr', d: 'Sua ficha criada ou otimizada, com contatos, categorias, fotos e apoio na verificação.', cta: 'Ver presença digital', href: '#/presenca' },
  landing: { n: 'Landing page', door: 'pr', d: 'Uma página para apresentar você e levar o cliente ao WhatsApp.', cta: 'Ver presença digital', href: '#/presenca' },
  combo: { n: 'Google + landing page', door: 'pr', d: 'Ficha do Google e página implantadas juntas, uma levando à outra.', cta: 'Ver presença digital', href: '#/presenca' },
  site: { n: 'Site institucional', door: 'pr', d: 'Várias páginas para o escritório, a equipe e as áreas de atuação.', cta: 'Ver presença digital', href: '#/presenca' },
  trafego: { n: 'Posicionamento e tráfego pago', door: 'pr', d: 'Campanhas com plano e medição por conversas.', cta: 'Ver presença digital', href: '#/presenca' },
  ident: { n: 'Identidade visual', door: 'pr', d: 'Logo, cores e materiais coerentes no Google, no site e nas redes.', cta: 'Ver presença digital', href: '#/presenca' },
};

const DMAX: Record<Door, number> = { ed: 22, bx: 19, tc: 35, pr: 27 }
const DEF: Record<Door, string> = { ed: 'ment', bx: 'box', tc: 'ia', pr: 'combo' }
// Recomendação equilibrada: soma da intenção por porta (normalizada pelo máximo de cada porta) + bônus para a frente que mais trava.
// Simulado nas 492 mil combinações: Educação 33%, 7Box 24%, Tecnologia 21%, Presença 22%; 87% coerente com "onde trava".
export function recommend(a: number[][]) {
  const raw: Record<string, number> = {}
  QS.forEach((q, qi) => (a[qi] || []).forEach(oi => Object.entries(q.o[oi].w).forEach(([k, w]) => (raw[k] = (raw[k] || 0) + w))))
  const d: Record<Door, number> = { ed: 0, bx: 0, tc: 0, pr: 0 }
  Object.entries(raw).forEach(([k, v]) => { if (v > 0 && OF[k]) d[OF[k].door] += v })
  const s = { ...raw }
  if ((s.google || 0) >= 3 && (s.landing || 0) >= 3) { s.combo = Math.max(s.google, s.landing) + 2; s.google = 0; s.landing = 0 }
  const low = rx(a).low.door
  const score = (x: Door) => d[x] / DMAX[x] + (x === low ? 0.35 : 0)
  const doors = (['ed', 'bx', 'tc', 'pr'] as Door[]).sort((x, y) => score(y) - score(x))
  const offerFor = (x: Door) => Object.keys(s).filter(k => OF[k] && OF[k].door === x && s[k] > 0).sort((p, q) => s[q] - s[p])[0] || DEF[x]
  return { door: doors[0], offer: offerFor(doors[0]), alts: doors.slice(1, 3).map(offerFor), doors }
}

export function rota(a: number[][]) {
  const s: Record<string, number> = {};
  QS.forEach((q, qi) => (a[qi] || []).forEach(oi => Object.entries(q.o[oi].w).forEach(([k, w]) => (s[k] = (s[k] || 0) + w))));
  if ((s.google || 0) >= 3 && (s.landing || 0) >= 3) { s.combo = Math.max(s.google, s.landing) + 2; s.google = 0; s.landing = 0; }
  const ks = Object.keys(s).filter(k => OF[k] && s[k] > 0).sort((x, y) => s[y] - s[x]);
  return ks.length ? ks : ['gratis'];
}
