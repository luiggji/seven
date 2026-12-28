// Pré-renderiza o site no HTML final: texto completo para o Google e para as IAs, antes de qualquer JavaScript
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
const ssr = await import(pathToFileURL(process.cwd() + '/dist-ssr/entry-server.js').href)
const file = 'dist/index.html'
let html = fs.readFileSync(file, 'utf8')
const body = ssr.render()
if (!html.includes('<div id="root"></div>')) throw new Error('root não encontrado')
html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`)
html = html.replace('</head>', `<script type="application/ld+json">${ssr.jsonLd('https://sevenjur.com/')}</script>\n</head>`)
fs.writeFileSync(file, html)
fs.writeFileSync('dist/llms.txt', ssr.llms('https://sevenjur.com/'))
console.log('prerender ok:', Math.round(body.length / 1024) + ' KB de HTML')
