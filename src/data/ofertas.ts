// Ofertas que a Seven mostra mas que são vendidas em outro lugar:
// educação no ellenconrado.com (conferido em 18/12/2026) e 7Box no app.7bx.com.br (planos do 7bx.com.br).
const now = () => Date.now()
const after = (iso: string) => now() >= new Date(iso).getTime()

export const EC = 'https://ellenconrado.com'
export type Oferta = { id: string; n: string; tag: string; d: string; preco: string; cond: string; pts: string[]; href: string; cta: string; nota?: string }

export const mentoria = (): Oferta => ({
  id: 'mentoria', n: 'Mentoria Virada Estratégica', tag: 'Turma de janeiro · em grupo', d: 'Do primeiro contato ao contrato assinado. Em 12 semanas, em turma pequena e com a Ellen de perto, você trabalha o ponto em que o seu escritório trava.',
  preco: '12x de R$ 124,75', cond: 'sem juros, ou R$ 1.497 no Pix',
  pts: ['12 encontros ao vivo, um por semana, com hot seat', 'Tarefa prática toda semana, com retorno em até 48 horas', '2 conversas de acompanhamento', 'Curso A consulta que fecha contrato incluso', '12 meses de gravações e materiais'],
  href: `${EC}/mentoria/`, cta: 'Garantir a minha vaga', nota: 'Garantia de 7 dias, com reembolso integral.',
})

// Caixa Forte: pré-venda até 31/12/2026; abre em 18/01/2027; o mensal só existe a partir da abertura
export const caixaForte = (): Oferta[] => {
  const pre = !after('2027-01-01T00:00:00-03:00'), aberta = after('2027-01-18T00:00:00-03:00')
  return [
    { id: 'cf-anual', n: 'Caixa Forte · Anual', tag: pre ? 'Pré-venda até 31/12' : 'Melhor valor', d: 'O ano inteiro de gestão, um tema por mês, com encontro ao vivo toda semana.',
      preco: pre ? 'R$ 797' : 'R$ 997', cond: pre ? 'no Pix, ou 12x de R$ 69,90 sem juros' : 'no Pix, ou 12x de R$ 89,90 sem juros',
      pts: ['12 temas no ano, de Diagnóstico e Metas a Liderança', 'Encontro ao vivo toda semana', 'Painel de resultados e comunidade', pre ? 'O valor da pré-venda se mantém nas renovações' : 'Biblioteca com tudo gravado'], href: `${EC}/caixa-forte/`, cta: 'Entrar na Caixa Forte' },
    { id: 'cf-sem', n: 'Caixa Forte · Semestral', tag: 'De 18/01 a 18/07/2027', d: 'Seis meses de módulos, encontros ao vivo e comunidade, em pagamento único.',
      preco: 'R$ 447', cond: 'no Pix, ou 6x de R$ 78,40 sem juros', pts: ['Acesso completo por 6 meses', 'Sem renovação automática'], href: `${EC}/caixa-forte/`, cta: 'Ver o semestral' },
    { id: 'cf-mensal', n: 'Caixa Forte · Mensal', tag: aberta ? 'Assinatura' : 'A partir de 18/01', d: 'Cobrado sozinho no cartão todo mês. Cancelou, o acesso vai até o fim do mês pago.',
      preco: 'R$ 109', cond: 'por mês, no cartão', pts: ['Sem fidelidade', '12 meses no mensal somam R$ 1.308'], href: `${EC}/caixa-forte/`, cta: aberta ? 'Assinar o mensal' : 'Ser avisado na abertura' },
  ]
}

export const cursos: Oferta[] = [
  { id: 'gratis', n: 'Aula e diagnóstico grátis', tag: 'Conta grátis', d: 'A aula Funil da Advocacia 2027 e o diagnóstico do escritório, liberados na hora na área do aluno.', preco: 'Grátis', cond: 'com a conta na área do aluno', pts: ['Meus números: o funil do escritório com relatório em PDF', 'Pontos que viram desconto nos cursos'], href: `${EC}/gratis/`, cta: 'Criar a conta grátis' },
  { id: 'consulta', n: 'A consulta que fecha contrato', tag: 'Curso rápido', d: 'Uma aula de uma hora sobre o momento em que o cliente decide, até a hora de dizer o valor.', preco: 'R$ 27', cond: 'no Pix, ou 2x de R$ 16 no cartão', pts: ['Prévia grátis antes de comprar', 'Liberado na hora na área do aluno'], href: `${EC}/curso/a-consulta-que-fecha-contrato`, cta: 'Ver o curso' },
  { id: 'google', n: 'Seu escritório no Google', tag: 'Curso rápido', d: 'O Perfil da Empresa no Google bem-feito, dentro das regras da OAB e sem pagar anúncio.', preco: 'R$ 27', cond: 'no Pix, ou 3x de R$ 9,90 no cartão', pts: ['Passo a passo para fazer sozinho', 'Liberado na hora na área do aluno'], href: `${EC}/seu-escritorio-no-google/`, cta: 'Ver o curso' },
]

export const CF_TEMAS: [string, string, string][] = [
  ['Jan', 'Diagnóstico e Metas', 'Onde o escritório está e aonde ele vai em 2027'],
  ['Fev', 'Financeiro do Escritório', 'Caixa, custos, pró-labore e contas separadas'],
  ['Mar', 'IA no Escritório', 'A inteligência artificial na rotina do advogado'],
  ['Abr', 'Processos e Rotina', 'Prazos, padronização e produtividade'],
  ['Mai', 'Posicionamento e Oferta', 'O que você vende e para quem'],
  ['Jun', 'Atendimento', 'Do primeiro contato à consulta marcada'],
  ['Jul', 'Consulta, Proposta e Honorários', 'Conduzir a consulta e precificar'],
  ['Ago', 'Recebimento e Previsibilidade', 'Inadimplência, recorrência e caixa previsível'],
  ['Set', 'Equipe', 'Primeira contratação, delegação e treinamento'],
  ['Out', 'Experiência e Indicações', 'Cliente bem atendido, indicações e parcerias'],
  ['Nov', 'Presença e Autoridade', 'Google, conteúdo e palestras, dentro das regras'],
  ['Dez', 'Liderança e Plano 2028', 'Sociedade, liderança e o próximo ano'],
]

// 7Box: planos do 7bx.com.br; o cadastro e o pagamento acontecem no app oficial
export const BX_APP = 'https://app.7bx.com.br/signup'
export const BX_PLANS = [
  { id: 'essencial', k: 'Starter', n: 'Caixa Essencial', d: 'Assuma o controle do seu escritório', p: '397', pts: ['Até 40 processos monitorados', 'Até 3 usuários', 'Kanban, lista e calendário', 'Dashboard financeiro'] },
  { id: 'estrategica', k: 'Growth', n: 'Caixa Estratégica', d: 'Transforme organização em crescimento', p: '597', pts: ['Até 80 processos monitorados', 'Até 10 usuários', 'CRM jurídico com funil', 'Gestão de equipes'] },
  { id: 'inteligente', k: 'Scale', n: 'Caixa Inteligente', d: 'Pare de reagir. Comece a prever.', p: '797', hi: true, pts: ['Até 120 processos monitorados', 'Até 25 usuários', 'Previsão semanal de receita', 'Leitura automática de intimações'] },
  { id: 'elite', k: 'Enterprise', n: 'Caixa Elite', d: 'Gerencie como uma empresa de verdade', p: '1.297', pts: ['Até 200 processos monitorados', 'Até 50 usuários', 'Modo CEO e Office Score', 'Lucro real por processo e cliente'] },
]
export const bxTrial = () => `${BX_APP}?mode=trial`
export const bxPlan = (id: string) => `${BX_APP}?mode=paid&plan=${id}`
