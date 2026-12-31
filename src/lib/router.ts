import { useEffect, useState } from 'react'

// Páginas do site: a início é a entrada; cada frente tem a sua página (como um hub)
export type Route = '' | 'educacao' | '7box' | 'tecnologia' | 'presenca' | 'precos' | 'contato' | 'privacidade' | 'termos' | 'cookies'
export const ROUTES: Route[] = ['', 'educacao', '7box', 'tecnologia', 'presenca', 'precos', 'contato', 'privacidade', 'termos', 'cookies']
export const META: Record<Route, { t: string; d: string; n: string }> = {
  '': { n: 'Início', t: 'Seven · Aceleradora de Negócios Jurídicos para advogados', d: 'Educação com Ellen Conrado, o software jurídico 7Box, Estagiários de IA e presença digital para escritórios de advocacia. Faça o Raio-X grátis e veja os preços na tela.' },
  educacao: { n: 'Educação', t: 'Educação para advogados com Ellen Conrado · Seven', d: 'Mentoria Virada Estratégica, Caixa Forte, cursos e diagnóstico gratuito: gestão de escritório de advocacia com quem aplica o que ensina.' },
  '7box': { n: '7Box', t: '7Box: software jurídico para escritórios de advocacia · Seven', d: 'Processos, prazos, clientes, CRM, financeiro e Centro de Inteligência num só painel. Nasceu para quem advoga por famílias. Teste grátis de 15 dias, sem cartão.' },
  tecnologia: { n: 'Tecnologia', t: 'Estagiário de IA e automação para escritórios de advocacia · Seven', d: 'Um Estagiário de IA que escreve minutas no padrão do seu escritório, automações e aplicativos sob medida, com preço na tela.' },
  presenca: { n: 'Presença digital', t: 'Google, site e identidade visual para advogados · Seven', d: 'Perfil da Empresa no Google, landing pages, sites, identidade visual e tráfego pago para escritórios de advocacia, dentro das regras da OAB.' },
  precos: { n: 'Preços', t: 'Preços · Seven', d: 'Todos os preços da Seven: Mentoria Virada Estratégica, Caixa Forte, cursos, planos do 7Box, Estagiário de IA, automações, Google, sites, identidade visual e tráfego.' },
  contato: { n: 'Contato', t: 'Fale com a Seven', d: 'Conte o momento do seu escritório e receba um plano pelo WhatsApp.' },
  privacidade: { n: 'Privacidade', t: 'Política de privacidade · Seven', d: 'Quais dados a Seven trata, para quê, com quem compartilha, por quanto tempo guarda e como você exerce os seus direitos pela LGPD.' },
  cookies: { n: 'Cookies', t: 'Política de cookies · Seven', d: 'O que o site da Seven guarda no seu navegador, para que serve, por quanto tempo fica e como mudar a sua escolha.' },
  termos: { n: 'Termos de uso', t: 'Termos de uso · Seven', d: 'Como funcionam os preços, os pedidos pelo WhatsApp, os pagamentos pela InfinitePay, o direito de arrependimento e as responsabilidades de cada lado.' },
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
