// Pré-renderiza cada página no seu próprio HTML: texto completo para o Google e para as IAs, antes de qualquer JavaScript
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
const ssr = await import(pathToFileURL(process.cwd() + '/dist-ssr/entry-server.js').href)
const BASE = 'https://sevenjur.com/'
const tpl = fs.readFileSync('dist/index.html', 'utf8')
if (!tpl.includes('<div id="root"></div>')) throw new Error('root não encontrado')
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
for (const r of ssr.ROUTES) {
  const m = ssr.META[r], url = BASE + (r ? r + '/' : '')
  let html = tpl
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(m.t)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(m.d)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(m.t)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(m.d)}"`)
    .replace('<div id="root"></div>', `<div id="root">${ssr.render(r)}</div><script>window.__R=${JSON.stringify(r)}</script>`)
    .replace('</head>', `<script type="application/ld+json">${ssr.jsonLd(BASE, r)}</script>\n</head>`)
  if (r) {
    html = html.replace('<head>', '<head>\n    <base href="../" />')
    fs.mkdirSync('dist/' + r, { recursive: true })
    fs.writeFileSync(`dist/${r}/index.html`, html)
  } else fs.writeFileSync('dist/index.html', html)
}
fs.writeFileSync('dist/llms.txt', ssr.llms(BASE))
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ssr.ROUTES.map(r => `  <url><loc>${BASE}${r ? r + '/' : ''}</loc><changefreq>weekly</changefreq><priority>${r ? '0.8' : '1.0'}</priority></url>`).join('\n')}\n</urlset>\n`)
console.log('prerender ok:', ssr.ROUTES.length, 'páginas')
