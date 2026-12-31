// Perguntas frequentes por frente: aparecem no site (com abas) e viram FAQPage nos dados estruturados
import { IA, LANC, PK, brl, dEnd } from '@/data/catalog'
const fim = dEnd()

export type FaqGroup = 'geral' | 'educacao' | '7box' | 'tecnologia' | 'presenca'
export const FAQ_TABS: { k: FaqGroup; t: string }[] = [
  { k: 'geral', t: 'Geral' }, { k: 'educacao', t: 'Educação' }, { k: '7box', t: '7Box' }, { k: 'tecnologia', t: 'Tecnologia' }, { k: 'presenca', t: 'Presença digital' },
]
export const FAQS: Record<FaqGroup, [string, string][]> = {
  geral: [
    ['A Seven é um escritório de advocacia?', 'Não. A Seven não presta serviço jurídico e não atende os clientes do seu escritório. Ela cuida do que está em volta da advocacia: gestão, tecnologia e presença digital.'],
    ['O que a Seven faz pelo meu escritório?', 'Quatro frentes, com uma equipe só: gestão com a Ellen Conrado (mentoria e comunidade), o software jurídico 7Box, tecnologia sob medida com o Luiggi (Estagiário de IA, automações e aplicativos) e presença digital (Google, site, marca e anúncios). Você contrata só o que precisa.'],
    ['Não sei do que preciso. Por onde começo?', 'Pelo Raio-X do escritório: 7 perguntas, cerca de 1 minuto, gratuito. No fim, ele mostra onde o escritório mais trava e qual é o primeiro passo.'],
    ['Quanto custa?', `Os preços estão na tela, em cada página e na página de preços. Até ${fim}, os pagamentos únicos têm ${LANC.pct}% de desconto de lançamento. As mensalidades não entram no desconto e aparecem sempre separadas. Projeto sob medida tem o valor de entrada calculado na hora, no orçamento.`],
    ['Como eu contrato e pago?', 'Você coloca o que quer na sacola e envia o pedido pelo WhatsApp, já escrito. A equipe confere e responde com o link de pagamento da InfinitePay: Pix ou cartão em até 12x. Com o pagamento confirmado, a gente marca o início.'],
  ],
  educacao: [
    ['A mentoria serve para quem está começando?', 'Sim. A educação da Ellen é para advogados que querem estruturar o escritório: atendimento, proposta, honorários, equipe e números. Serve para quem está começando e para quem já atende e quer crescer com organização.'],
    ['Como são os encontros da Mentoria Virada Estratégica?', 'Em grupo, com turma pequena e encontros ao vivo com a Ellen.'],
    ['Qual a diferença entre a mentoria e a Caixa Forte?', 'A mentoria é o acompanhamento em grupo para estruturar o escritório com a Ellen. A Caixa Forte é uma comunidade contínua de gestão, com um tema por mês e encontro ao vivo toda semana. Ela abre em 18/01/2027.'],
    ['Onde vejo valores e datas das turmas?', 'No site da Ellen, ellenconrado.com, que tem as condições atualizadas de cada formato.'],
  ],
  '7box': [
    ['Preciso de cartão para testar o 7Box?', 'Não. São 15 dias com tudo liberado e sem cartão. Você só assina se quiser continuar.'],
    ['Serve se eu não advogo em Família?', 'Sim. O 7Box nasceu para quem advoga por famílias, com as ações de Família e Sucessões mapeadas por fase, prazo e documento, mas atende escritórios de qualquer área.'],
    ['Consigo trazer os dados do sistema que uso hoje?', 'Sim. A migração do sistema antigo é assistida pela equipe do 7Box.'],
    ['Quanto custa e tem fidelidade?', 'Os planos vão de R$ 397 a R$ 1.297 por mês, conforme o número de processos monitorados e de usuários. São mensais e sem fidelidade. Os valores atualizados ficam no site do 7Box.'],
  ],
  tecnologia: [
    ['O Estagiário de IA substitui o advogado?', 'Não. Ele escreve a minuta no padrão do seu escritório, a partir das suas peças-modelo. A revisão e a assinatura são sempre suas.'],
    ['Quanto custa o Estagiário de IA?', `${brl(IA.base)} de implantação na primeira área e ${brl(IA.m)} por mês de manutenção. Cada área a mais soma ${brl(IA.extra)} na implantação e ${brl(IA.mExtra)} por mês. Até ${fim}, a implantação tem ${LANC.pct}% de desconto de lançamento.`],
    ['Preciso mandar dados de clientes para montar?', 'Não. Para montar, pedimos de 3 a 10 peças-modelo por área sem dados de clientes, o papel timbrado e os tipos de peça que você mais faz. Os dados de cada caso você informa na hora de pedir a peça, na sua própria conta.'],
    ['Preciso ter conta no Claude?', 'Sim. O estagiário é instalado na sua conta do Claude, com uma aula de uso. A conta e o plano do Claude são seus, contratados direto com a Anthropic.'],
    ['E se o que eu preciso não é uma peça?', `Para tarefas repetidas e ferramentas próprias existe o sob medida. Começa por um diagnóstico de automação (${brl(PK.diag.p)}) ou por um protótipo de aplicativo (${brl(PK.proto.p)}), abatidos do projeto, que tem preço fechado antes de começar.`],
  ],
  presenca: [
    ['A publicidade segue as regras da OAB?', 'Sim. Ficha do Google, sites e campanhas seguem as regras de publicidade da advocacia (Provimento 205/2021 do Conselho Federal da OAB): informativos, sem promessa de resultado e sem preço de honorários.'],
    ['O que vem primeiro: Google ou site?', 'Na maioria dos casos, o Perfil da Empresa no Google, porque é ele que aparece quando alguém procura um advogado na sua cidade. Para apresentar as áreas com calma, some a landing page ou o site. O pacote Google + landing page faz os dois juntos.'],
    ['Vocês criam o Perfil da Empresa no Google do zero?', 'Sim. A ficha pode ser criada ou otimizada, com contatos, categorias e fotos, e com apoio na verificação.'],
    ['Em quanto tempo o site fica pronto?', 'O prazo médio é de 2 a 3 semanas no Site Essencial, de 3 a 5 no Profissional e de 5 a 8 no Avançado. O que mais acelera é ter o logo, as fotos e os textos em mãos.'],
    ['O site tem mensalidade?', `Sim, a partir de ${brl(PK.site1.m || 197)} por mês, para hospedagem, segurança, backup e ajustes. Ela aparece separada do pagamento único, antes do pedido.`],
    ['O valor do tráfego pago inclui os anúncios?', 'Não. A gestão é paga à Seven. O valor dos anúncios é pago direto às plataformas, como Meta e Google.'],
  ],
}
export const FAQ = FAQS.geral
