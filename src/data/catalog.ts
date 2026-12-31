// Tabela Seven (a mesma da V1): pagamento único com lançamento de 40% até 28/02/2027; mensalidades à parte
export type Pkg = { id: string; g: 'pr' | 'site' | 'ia' | 'tc' | 'cr'; n: string; bn?: string; p: number; m?: number; man: 'sim' | 'opc' | 'nao' | 'mensal'; manV?: number; manT?: string; extra?: string; hi?: string; from?: 1; ia?: 1; nol?: 1; proj?: number; pl?: string; d: string; inc: string[]; need: string[] }
export const PKG: Pkg[] = [
  { id: 'google', g: 'pr', n: 'Perfil da Empresa no Google', p: 497, man: 'opc', manV: 197, manT: 'gestão mensal do perfil', d: 'Sua ficha no Google criada ou otimizada, para quem procura você encontrar os dados certos.', inc: ['Criação ou otimização da ficha', 'Contatos, horário e área de atendimento', 'Categorias, descrição e fotos', 'Apoio na verificação'], need: ['Logo e fotos do escritório', 'Endereço ou área de atendimento', 'Horários e telefone'] },
  { id: 'landing', g: 'pr', n: 'Landing page', p: 1497, m: 97, man: 'sim', manT: 'Hospedagem, segurança e ajustes', d: 'Uma página para apresentar você e levar o cliente direto ao WhatsApp.', inc: ['Página única personalizada', 'Apresentação e áreas de atuação', 'Botão de WhatsApp com mensagem pronta', 'Pensada primeiro para o celular'], need: ['Logo e uma foto profissional', 'Um texto sobre você', 'Suas áreas de atuação'] },
  { id: 'combo', g: 'pr', n: 'Google + landing page', p: 1797, m: 97, man: 'sim', manT: 'só da landing page: hospedagem, segurança e ajustes', extra: 'A gestão mensal do Google é opcional: + R$ 197/mês.', hi: 'Os dois juntos', d: 'Ficha do Google e landing page implantadas juntas, uma levando à outra.', inc: ['Tudo do Perfil no Google', 'Tudo da landing page', 'Ficha ligada à sua página', 'Uma entrega só'], need: ['Logo e fotos', 'Um texto sobre você', 'Áreas de atuação, endereço e horários'] },
  { id: 'marca1', g: 'cr', n: 'Identidade visual Essencial', p: 1997, man: 'nao', d: 'Logo, cores e fontes do escritório, prontos para o Google, o site e as redes.', inc: ['Logo em versões clara e escura', 'Paleta de cores e par de fontes', 'Aplicação no Google e nas redes', 'Arquivos finais para usar em tudo'], need: ['O nome do escritório', 'Referências de que você gosta', 'Áreas de atuação e público'] },
  { id: 'marca2', g: 'cr', n: 'Identidade visual Completa', p: 3997, man: 'nao', hi: 'Com manual de marca', d: 'A identidade inteira, com manual de marca e as peças do dia a dia.', inc: ['Tudo da Essencial', 'Manual de marca', 'Papel timbrado, cartão e assinatura de e-mail', 'Modelos para as redes sociais'], need: ['O nome do escritório', 'Referências de que você gosta', 'Áreas de atuação e público'] },
  { id: 'site1', g: 'site', n: 'Site Essencial', p: 2497, m: 197, man: 'sim', manT: 'Hospedagem, segurança, backup e ajustes', d: 'O site do escritório com o essencial, bem-feito.', inc: ['Até 4 páginas: início, sobre, áreas e contato', 'WhatsApp e formulário de contato', 'Design responsivo', 'Configuração do domínio'], need: ['Logo e fotos', 'Textos sobre o escritório', 'Áreas de atuação'] },
  { id: 'site2', g: 'site', n: 'Site Profissional', p: 3997, m: 197, man: 'sim', manT: 'Hospedagem, segurança, backup e ajustes', hi: 'Para escritórios com equipe', d: 'Mais páginas para mostrar a equipe e cada área com calma.', inc: ['Até 8 páginas', 'Uma página para cada área de atuação', 'Equipe e perguntas frequentes', 'Ligação com a ficha do Google'], need: ['Logo e fotos da equipe', 'Textos por área', 'Perguntas que os clientes mais fazem'] },
  { id: 'site3', g: 'site', n: 'Site Avançado', p: 5997, m: 297, man: 'sim', manT: 'Hospedagem, segurança e conteúdo em dia', d: 'Para quem quer conteúdo e integrações no próprio site.', inc: ['Até 15 páginas', 'Artigos e conteúdo por área', 'Integrações com as ferramentas que você já usa', 'Estrutura pensada para buscas'], need: ['Logo e fotos', 'Textos e artigos iniciais', 'Ferramentas que você já usa'] },
  { id: 'ia', g: 'ia', n: 'Estagiário de IA', p: 1997, m: 147, man: 'sim', manT: 'Ajustes, modelos novos e atualizações', from: 1, ia: 1, hi: 'Qualquer área do direito', d: 'Escreve minutas no padrão do seu escritório, a partir dos seus modelos. Você revisa e assina.', inc: ['Feito com os seus modelos de peça', 'Papel timbrado e método de redação do escritório', 'Checklist de documentos por tipo de ação', 'Instalação na sua conta do Claude e aula de uso'], need: ['De 3 a 10 peças-modelo por área, sem dados de clientes', 'Papel timbrado ou logo', 'Os tipos de peça que você mais faz'] },
  { id: 'diag', g: 'tc', n: 'Automações sob medida', bn: 'Diagnóstico de automação', p: 297, nol: 1, proj: 1497, man: 'nao', manT: 'Conforme o projeto', d: 'Tarefas repetitivas e integrações entre ferramentas. Começa por um diagnóstico, abatido do projeto.', inc: ['Mapeamento das tarefas repetitivas', 'Ferramentas e custos envolvidos', 'Proposta com preço fechado', 'O diagnóstico é abatido do projeto'], need: ['As ferramentas que você usa', 'As tarefas que mais tomam tempo'] },
  { id: 'proto', g: 'tc', n: 'Aplicativo sob medida', bn: 'Protótipo de aplicativo', p: 2997, nol: 1, proj: 9997, man: 'sim', manT: 'Hospedagem e suporte, com valor no projeto', d: 'Uma ferramenta própria para o que os sistemas prontos não resolvem. Começa por um protótipo navegável, abatido do desenvolvimento.', inc: ['Entrevista e escopo', 'Protótipo navegável das telas', 'Orçamento fechado do desenvolvimento', 'O protótipo é abatido do projeto'], need: ['O problema que o app resolve', 'Quem vai usar', 'Planilhas ou sistemas que você usa hoje'] },
  { id: 'gmb', g: 'cr', n: 'Gestão mensal do Perfil no Google', p: 0, m: 197, man: 'mensal', d: 'Postagens, fotos novas, respostas às avaliações e um relatório por mês.', inc: ['Postagens no perfil', 'Fotos e informações sempre atualizadas', 'Respostas às avaliações, dentro das regras da OAB', 'Relatório mensal'], need: ['Acesso ao perfil, combinado pelo WhatsApp'] },
  { id: 'trafego', g: 'cr', n: 'Gestão de tráfego pago', p: 997, pl: 'implantação', m: 1497, man: 'mensal', d: 'Campanhas no Meta e no Google, dentro das regras da OAB. Os anúncios são pagos direto às plataformas.', inc: ['Implantação: contas, pixel e públicos', 'Campanhas com mensagem e destino', 'Ajustes toda semana', 'Relatório por conversas, não por curtidas'], need: ['Acesso às contas de anúncio, combinado pelo WhatsApp', 'A verba mensal para os anúncios'] },
]
export const PK: Record<string, Pkg> = Object.fromEntries(PKG.map(p => [p.id, p]))
// Contato e pagamento da Seven, tudo num lugar só (o fluxo completo está em docs/ARQUITETURA-DE-PEDIDOS.md).
// wa: o WhatsApp que recebe os pedidos, só números, com DDI e DDD (ex.: 5543999999999). Pode vir daqui ou da
//     variável VITE_SEVEN_WA na Vercel. Por enquanto é o WhatsApp da Ellen Conrado (o da educação). Nunca usar os
//     números do Conrado Advocacia: a Seven não divulga a advocacia (Estatuto da OAB, art. 1º, § 3º).
// waNome e waFoto: o nome e a foto que a pessoa vê no topo da conversa, para ela não estranhar quem responde.
// email: o e-mail de contato. Vazio, o botão de e-mail não aparece.
// Quando a Seven tiver número próprio: trocar wa, waNome e waFoto (e deixar uma resposta automática no número antigo).
const env = import.meta.env as Record<string, string | undefined>
export const SEVEN = {
  wa: String(env.VITE_SEVEN_WA || '').replace(/\D/g, ''),
  waNome: env.VITE_SEVEN_WA_NOME || 'Ellen Conrado',
  waPapel: env.VITE_SEVEN_WA_PAPEL || 'fundadora da Seven',
  waFoto: 'assets/ellen-avatar.webp',
  email: env.VITE_SEVEN_EMAIL || '',
}
// Dados da empresa para a política de privacidade e os termos de uso. Vazio, a página mostra "a preencher" em destaque,
// para ninguém esquecer antes do lançamento. Pode vir das variáveis VITE_EMPRESA_* na Vercel.
export const EMPRESA = {
  razao: env.VITE_EMPRESA_RAZAO || '',
  cnpj: env.VITE_EMPRESA_CNPJ || '',
  endereco: env.VITE_EMPRESA_ENDERECO || '',
  privacidade: env.VITE_EMPRESA_EMAIL_PRIVACIDADE || '',
  encarregado: env.VITE_EMPRESA_ENCARREGADO || '',
  foro: env.VITE_EMPRESA_FORO || '',
}
export const metodos = () => 'Pix ou cartão em até 12x'
export const LANC = { pct: 40, ate: new Date('2027-02-28T23:59:59-03:00') }
export const CUPONS: Record<string, { pct: number; ate?: string }> = {}
export const IA = { base: 1997, extra: 1000, m: 147, mExtra: 50 }
export const lancOn = () => Date.now() <= LANC.ate.getTime()
export const lp = (v: number) => (lancOn() ? Math.floor((v * (100 - LANC.pct)) / 100) : v)
export const today = (p: Pkg) => (p.nol ? p.p : lp(p.p))
export const brl = (v: number) => 'R$\u00a0' + Math.round(v).toLocaleString('pt-BR')
export const nm = (p: Pkg) => p.bn || p.n
export const iaFull = (n: number) => IA.base + IA.extra * (Math.max(1, n) - 1)
export const iaMo = (n: number) => IA.m + IA.mExtra * (Math.max(1, n) - 1)
export const dEnd = () => LANC.ate.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'America/Sao_Paulo' })
export const MAN: Record<Pkg['man'], string> = { sim: 'Sim', opc: 'Opcional', nao: 'Não', mensal: 'É mensal' }
export const AREAS = ['Família e Sucessões', 'Cível', 'Trabalhista', 'Previdenciário', 'Imobiliário', 'Empresarial', 'Tributário', 'Consumidor', 'Criminal', 'Bancário']
export const TABS: { k: string; t: string; ids: string[]; feat: string }[] = [
  { k: 'pres', t: 'Google e páginas', ids: ['google', 'combo', 'landing'], feat: 'combo' },
  { k: 'sites', t: 'Sites', ids: ['site1', 'site2', 'site3'], feat: 'site2' },
  { k: 'tec', t: 'Tecnologia', ids: ['ia', 'diag', 'proto'], feat: 'ia' },
  { k: 'marca', t: 'Marca e gestão', ids: ['marca1', 'marca2', 'gmb', 'trafego'], feat: 'marca2' },
]

/* ── preço por item do pedido: o mesmo cálculo no site e na função que cria o checkout da Stripe ── */
export type Item = { id: string; areas?: string[] }
const iaN = (x: Item) => Math.max(1, (x.areas || []).length)
export const itP = (x: Item) => (PK[x.id].ia ? iaFull(iaN(x)) : PK[x.id].p)
export const itM = (x: Item) => (PK[x.id].ia ? iaMo(iaN(x)) : PK[x.id].m || 0)
export const itT = (x: Item) => (PK[x.id].nol ? itP(x) : lp(itP(x)))
export const itName = (x: Item) => (PK[x.id].ia ? `${PK[x.id].n}, ${iaN(x)} ${iaN(x) > 1 ? 'áreas' : 'área'}` : PK[x.id].bn || PK[x.id].n)
const cupOk = (cup: string) => { const c = CUPONS[cup]; return c && (!c.ate || Date.now() <= new Date(c.ate).getTime()) ? c : null }
// o valor de hoje de cada item: lançamento ou cupom, o que for menor
export const itPay = (x: Item, cup = '') => { const c = cupOk(cup), l = itT(x); if (!c || PK[x.id].nol) return l; return Math.min(l, Math.floor((itP(x) * (100 - c.pct)) / 100)) }
export function totals(items: Item[], cup: string) {
  const full = items.reduce((a, x) => a + itP(x), 0), lan = items.reduce((a, x) => a + itT(x), 0), m = items.reduce((a, x) => a + itM(x), 0)
  const pay = items.reduce((a, x) => a + itPay(x, cup), 0)
  const by: '' | 'lanc' | 'cup' = pay < lan ? 'cup' : lan < full ? 'lanc' : ''
  return { full, lan, pay, m, by, n: items.length, cupOk: !!cupOk(cup), once: items.some(x => itP(x) > 0) }
}
