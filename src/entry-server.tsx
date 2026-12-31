import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { FAQ, FAQS } from '@/data/faq'
import type { Route } from '@/lib/router'
import { PKG, LANC, lp, nm } from '@/data/catalog'

export const render = (r: Route = '') => renderToString(<App initialRoute={r} />)
export { META, ROUTES } from '@/lib/router'

// Dados estruturados (schema.org) para busca e para respostas de IA
export function jsonLd(base: string, r: Route = '') {
  const org = { '@type': 'Organization', '@id': base + '#org', name: 'Seven', alternateName: 'Seven · Aceleradora de Negócios Jurídicos', url: base, logo: base + 'assets/seven-symbol.png', description: 'Aceleradora de negócios jurídicos para advogados: educação com Ellen Conrado, o software jurídico 7Box, tecnologia sob medida e presença digital.', foundingDate: '2025', areaServed: 'BR', knowsLanguage: 'pt-BR',
    founder: [{ '@id': base + '#ellen' }, { '@id': base + '#luiggi' }], sameAs: ['https://ellenconrado.com', 'https://www.7bx.com.br'] }
  const ellen = { '@type': 'Person', '@id': base + '#ellen', name: 'Ellen Conrado', jobTitle: 'Advogada e mentora de advogados', url: 'https://ellenconrado.com', worksFor: { '@id': base + '#org' }, knowsAbout: ['Gestão de escritório de advocacia', 'Direito de Família', 'Direito Imobiliário', 'Psicanálise'] }
  const luiggi = { '@type': 'Person', '@id': base + '#luiggi', name: 'Luiggi', jobTitle: 'Desenvolvedor Full-Stack e Mobile', worksFor: { '@id': base + '#org' }, knowsAbout: ['Inteligência artificial', 'Automação', 'Desenvolvimento de aplicativos'] }
  const until = LANC.ate.toISOString().slice(0, 10)
  const catalog = { '@type': 'OfferCatalog', '@id': base + '#precos', name: 'Tabela de preços da Seven', itemListElement: PKG.filter(p => p.p > 0).map(p => ({
    '@type': 'Offer', name: nm(p), description: p.d, priceCurrency: 'BRL', price: String(p.nol ? p.p : lp(p.p)), priceValidUntil: p.nol ? undefined : until, url: base + '#precos', seller: { '@id': base + '#org' },
    itemOffered: { '@type': 'Service', name: p.n, provider: { '@id': base + '#org' }, areaServed: 'BR' } })) }
  const fq = r === 'educacao' || r === '7box' || r === 'tecnologia' || r === 'presenca' ? FAQS[r] : FAQ
  const faq = { '@type': 'FAQPage', '@id': base + (r ? r + '/' : '') + '#perguntas', mainEntity: fq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  const site = { '@type': 'WebSite', '@id': base + '#site', url: base, name: 'Seven', inLanguage: 'pt-BR', publisher: { '@id': base + '#org' } }
  const legal = r === 'privacidade' || r === 'termos' || r === 'cookies'
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': legal ? [site, org] : [site, org, ellen, luiggi, catalog, faq] }).replace(/</g, '\\u003c')
}

// Resumo em texto para assistentes de IA (llms.txt)
export function llms(base: string) {
  const L: string[] = ['# Seven · Aceleradora de Negócios Jurídicos', '', '> Educação com Ellen Conrado, o software jurídico 7Box, tecnologia sob medida (Estagiários de IA, automações e aplicativos) e presença digital para advogados e escritórios de advocacia no Brasil. Desde 2025.', '',
    '## Frentes', '- Educação: Mentoria Virada Estratégica, Caixa Forte, cursos rápidos e diagnóstico gratuito, com Ellen Conrado (https://ellenconrado.com).', '- 7Box: software jurídico com processos, prazos, clientes, CRM, financeiro e Centro de Inteligência; teste grátis de 15 dias, sem cartão (https://www.7bx.com.br).', '- Tecnologia: Estagiários de IA que escrevem minutas no padrão do escritório, automações e aplicativos sob medida, com o Luiggi.', '- Presença digital: Perfil da Empresa no Google, landing pages, sites, identidade visual e tráfego pago dentro das regras da OAB.', '',
    `## Preços (pagamento único com ${LANC.pct}% de lançamento até ${LANC.ate.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })}; mensalidades à parte)`]
  PKG.forEach(p => L.push(`- ${nm(p)}: ${p.p ? `R$ ${(p.nol ? p.p : lp(p.p)).toLocaleString('pt-BR')}${p.nol ? '' : ` (de R$ ${p.p.toLocaleString('pt-BR')})`}` : ''}${p.m ? `${p.p ? ' + ' : ''}R$ ${p.m.toLocaleString('pt-BR')}/mês` : ''}. ${p.d}`))
  L.push('', '## Páginas', `- Educação: ${base}educacao/`, `- 7Box: ${base}7box/`, `- Tecnologia: ${base}tecnologia/`, `- Presença digital: ${base}presenca/`, `- Preços: ${base}precos/`, `- Contato: ${base}contato/`)
  L.push('', '## Perguntas frequentes', ...Object.values(FAQS).flat().flatMap(([q, a]) => [`### ${q}`, a, '']), `Site: ${base}`)
  return L.join('\n')
}
