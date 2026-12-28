import { useEffect, useState } from 'react'

// Páginas do site: a início é a entrada; cada frente tem a sua página (como um hub)
export type Route = '' | 'educacao' | '7box' | 'tecnologia' | 'presenca' | 'precos' | 'contato'
export const ROUTES: Route[] = ['', 'educacao', '7box', 'tecnologia', 'presenca', 'precos', 'contato']
export const META: Record<Route, { t: string; d: string; n: string }> = {
  '': { n: 'Início', t: 'Seven · Aceleradora de Negócios Jurídicos para advogados', d: 'Educação com Ellen Conrado, o software jurídico 7Box, Estagiários de IA e presença digital para escritórios de advocacia. Faça o Raio-X grátis e veja os preços na tela.' },
  educacao: { n: 'Educação', t: 'Educação para advogados com Ellen Conrado · Seven', d: 'Mentoria Virada Estratégica, Caixa Forte, cursos e diagnóstico gratuito: gestão de escritório de advocacia com quem aplica o que ensina.' },
  '7box': { n: '7Box', t: '7Box, o software jurídico que mostra onde o escritório ganha e perde dinheiro · Seven', d: 'Processos, prazos, clientes, CRM, financeiro e Centro de Inteligência num só painel. Nasceu para quem advoga por famílias. Teste grátis de 15 dias, sem cartão.' },
  tecnologia: { n: 'Tecnologia', t: 'Estagiário de IA e automação para escritórios de advocacia · Seven', d: 'Um Estagiário de IA que escreve minutas no padrão do seu escritório, agendamento automatizado, automações e aplicativos sob medida, com preço na tela.' },
  presenca: { n: 'Presença digital', t: 'Google, site e identidade visual para advogados · Seven', d: 'Perfil da Empresa no Google, landing pages, sites, identidade visual e tráfego pago para escritórios de advocacia, dentro das regras da OAB.' },
  precos: { n: 'Preços', t: 'Preços · Seven', d: 'A tabela completa da Seven: Google, sites, identidade visual, Estagiário de IA, automações e tráfego, com 40% de lançamento nos pagamentos únicos.' },
  contato: { n: 'Contato', t: 'Fale com a Seven', d: 'Conte o momento do seu escritório e receba um plano pelo WhatsApp.' },
}
export const href = (r: Route) => (r ? `#/${r}` : '#/')
export function readRoute(): Route {
  if (typeof window === 'undefined') return ''
  const h = location.hash
  if (h.startsWith('#/')) { const s = h.slice(2).split(/[/?#]/)[0] as Route; return ROUTES.includes(s) ? s : '' }
  const seg = location.pathname.split('/').filter(Boolean).pop() as Route | undefined
  return seg && ROUTES.includes(seg) ? seg : ''
}
export function go(r: Route) { if (typeof window !== 'undefined') location.hash = href(r) }

export function useRoute(initial: Route) {
  const [r, setR] = useState<Route>(initial)
  useEffect(() => {
    const f = () => setR(readRoute())
    f(); addEventListener('hashchange', f); addEventListener('popstate', f)
    return () => { removeEventListener('hashchange', f); removeEventListener('popstate', f) }
  }, [])
  return r
}
