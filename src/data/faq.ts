// Perguntas frequentes por frente: aparecem no site (com abas) e viram FAQPage nos dados estruturados
export type FaqGroup = 'geral' | 'educacao' | '7box' | 'tecnologia' | 'presenca'
export const FAQ_TABS: { k: FaqGroup; t: string }[] = [
  { k: 'geral', t: 'Geral' }, { k: 'educacao', t: 'Educação' }, { k: '7box', t: '7Box' }, { k: 'tecnologia', t: 'Tecnologia' }, { k: 'presenca', t: 'Presença digital' },
]
export const FAQS: Record<FaqGroup, [string, string][]> = {
  geral: [
    ['O que é a Seven?', 'A Seven é uma aceleradora de negócios jurídicos para advogados. Reúne quatro frentes com uma equipe só: educação com Ellen Conrado, o software jurídico 7Box, tecnologia sob medida com o Luiggi e presença digital.'],
    ['A Seven é um escritório de advocacia?', 'Não. A Seven não presta serviço jurídico nem atende clientes de advogados. Ela cuida da gestão, da tecnologia e da presença digital do seu escritório.'],
    ['Por onde eu começo?', 'Pelo Raio-X do escritório: 7 perguntas, cerca de 1 minuto, gratuito. Ele mostra em qual frente o escritório mais trava e qual é o primeiro passo.'],
    ['Como funciona o pagamento?', 'Pix ou cartão em até 12x, pela InfinitePay. Você monta o pedido na sacola e manda pelo WhatsApp; a equipe responde com o link de pagamento. O pagamento único aparece junto da mensalidade, quando o pacote tem uma, antes do pedido. Projeto sob medida começa pelo Raio-X de orçamento, e o link segue depois da proposta.'],
    ['O desconto de lançamento vale para quê?', 'São 40% nos pagamentos únicos da tabela até 28/02/2027. As mensalidades não entram no desconto e aparecem sempre separadas.'],
  ],
  educacao: [
    ['Para quem é a educação da Ellen?', 'Para advogados que querem estruturar o escritório: atendimento, proposta, honorários, equipe e números. Serve tanto para quem está começando quanto para quem já atende e quer crescer com organização.'],
    ['A Mentoria Virada Estratégica é ao vivo?', 'Sim. É uma mentoria em grupo, com turma pequena e encontros ao vivo com a Ellen.'],
    ['O que é a Caixa Forte?', 'Uma comunidade de gestão para advogados, com um tema por mês e encontro ao vivo toda semana. Ela abre em 18/01/2027.'],
    ['Onde vejo valores e próximas turmas?', 'No site da Ellen, ellenconrado.com, que tem as condições atualizadas de cada formato.'],
  ],
  '7box': [
    ['Preciso de cartão para testar o 7Box?', 'Não. O teste é de 15 dias, com tudo liberado e sem cartão.'],
    ['O 7Box serve só para Direito de Família?', 'Não. Ele nasceu para quem advoga por famílias, com as ações de Família e Sucessões mapeadas por fase, prazo e documento, mas atende escritórios de qualquer área.'],
    ['Tem fidelidade?', 'Não. Os planos são mensais, sem fidelidade, e a migração do sistema antigo é assistida.'],
  ],
  tecnologia: [
    ['O Estagiário de IA substitui o advogado?', 'Não. Ele escreve a minuta no padrão do seu escritório, a partir das suas peças-modelo. A revisão e a assinatura são sempre suas.'],
    ['Preciso mandar dados de clientes para montar o Estagiário de IA?', 'Não. Pedimos de 3 a 10 peças-modelo por área sem dados de clientes, o papel timbrado e os tipos de peça que você mais faz.'],
    ['Funciona em qualquer área do direito?', 'Sim. Você escolhe as áreas: cada área a mais soma um valor fixo na implantação e na manutenção, e o preço aparece na hora.'],
    ['Como eu começo a usar?', 'A gente instala o estagiário na sua conta do Claude e dá uma aula de uso. Depois, a manutenção mensal cobre ajustes, modelos novos e atualizações.'],
  ],
  presenca: [
    ['A publicidade segue as regras da OAB?', 'Sim. Ficha do Google, sites e campanhas são feitos dentro das regras de publicidade da advocacia (Provimento 205/2021 do Conselho Federal da OAB): informativos, sem promessa de resultado e sem preço de honorários.'],
    ['Vocês criam o Perfil da Empresa no Google do zero?', 'Sim. A ficha pode ser criada ou otimizada, com contatos, categorias e fotos, e com apoio na verificação.'],
    ['O valor do tráfego pago inclui os anúncios?', 'Não. A gestão é paga à Seven; o valor dos anúncios é pago direto às plataformas, como Meta e Google.'],
  ],
}
export const FAQ = FAQS.geral
