// Build step: gives each public route its own HTML file with title, description, canonical and readable
// text (before any script runs), writes sitemap.xml, and adds the matching rules to dist/.htaccess.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { ABOUT, HOME, ORIGIN, PAGES } from './src/data/seo.js'

const ARTICLES = 'src/units/articles/data'
// pages that still hold placeholder copy stay out of search until it is written
const UNFINISHED = /goes here|to be confirmed/i

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const link = (href, label) => `<a href="${esc(href)}">${label}</a>`

function inline(c) {
  if (typeof c === 'string') return esc(c)
  if (Array.isArray(c)) return c.map(inline).join('')
  if (!c) return ''
  if (c.a) return link(c.a, inline(c.k))
  return inline(c.b ?? c.c ?? c.k ?? '')
}

const blocks = (list) => list.map((b) => {
  if (b.t === 'section') return `<h2>${esc(b.h2)}</h2>${blocks(b.c)}`
  if (b.t === 'p') return `<p>${inline(b.c)}</p>`
  if (b.t === 'ul' || b.t === 'ol') return `<${b.t}>${b.items.map((i) => `<li>${inline(i)}</li>`).join('')}</${b.t}>`
  return ''
}).join('')

const nav = `<p>${[['KareerGrowth home', '/'], ...ABOUT.links].map(([label, href]) => link(href, label)).join(' | ')}</p>`

const about = `<h1>KareerGrowth</h1><h2>${esc(ABOUT.title)}</h2><p>${esc(ABOUT.intro)}</p>`
  + ABOUT.audiences.map(([name, href, text]) => `<h3>${link(href, `For ${name}`)}</h3><p>${esc(text)}</p>`).join('')
  + `<p>${esc(ABOUT.google)}</p>`

const shell = (body) => `<div style="max-width:720px;margin:0 auto;padding:48px 24px;color:#eee;font:16px/1.6 system-ui,sans-serif">${body}${nav}</div>`

function render(template, path, { title, description }, body) {
  const url = ORIGIN + path
  const meta = (html, selector, value) => html.replace(new RegExp(`(<meta ${selector} content=")[^"]*(")`), (_, a, b) => a + esc(value) + b)
  let html = template.replace(/(<title data-static>)[^<]*/, (_, a) => a + esc(title))
  for (const [selector, value] of [
    ['name="description"', description], ['property="og:title"', title], ['property="og:description"', description], ['property="og:url"', url],
  ]) html = meta(html, selector, value)
  return html
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, a) => a + url)
    .replace('<div id="root"></div>', () => `<div id="root">${shell(body)}</div>`)
}

export function seo() {
  let out
  return {
    name: 'kg-seo',
    apply: 'build',
    configResolved(config) {
      out = config.build.outDir
    },
    closeBundle() {
      if (process.env.CHECK) return
      const template = readFileSync(join(out, 'index.html'), 'utf8')
      const write = (file, text) => {
        mkdirSync(dirname(join(out, file)), { recursive: true })
        writeFileSync(join(out, file), text)
      }

      const pages = Object.entries(PAGES).map(([path, meta]) => [
        path,
        meta,
        path === '/' ? about : `<h1>${esc(meta.title.split(' | ')[0])}</h1><p>${esc(meta.description)}</p>`,
      ])
      const unfinished = []
      for (const name of readdirSync(ARTICLES)) {
        if (name.startsWith('_') || !name.endsWith('.json')) continue
        const source = readFileSync(join(ARTICLES, name), 'utf8')
        if (UNFINISHED.test(source)) {
          unfinished.push(`/${name.slice(0, -5).replaceAll('__', '/')}`)
          continue
        }
        const data = JSON.parse(source)
        const lead = data.head.lead ?? HOME.description
        pages.push([
          `/${name.slice(0, -5).replaceAll('__', '/')}`,
          { title: data.title, description: lead.length > 160 ? `${lead.slice(0, 157).replace(/\s+\S*$/, '')}...` : lead },
          `<h1>${esc(data.head.h1)}</h1><p>${esc(lead)}</p>${blocks(data.body)}`,
        ])
      }

      const rules = []
      for (const [path, meta, body] of pages) {
        const file = path === '/' ? 'index.html' : `_pages${path}.html`
        write(file, render(template, path, meta, body))
        if (path !== '/') rules.push(`RewriteRule ^${path.slice(1)}/?$ ${file} [L]`)
      }

      // still reachable by address, but kept out of search results
      write('_pages/noindex.html', template.replace(/\s*<link rel="canonical"[^>]*>/, '').replace('</head>', '<meta name="robots" content="noindex" /></head>'))
      for (const path of unfinished) rules.push(`RewriteRule ^${path.slice(1)}/?$ _pages/noindex.html [L]`)

      // every other address: the bare app, with no canonical that would point it at the home page
      write('_pages/app.html', template.replace(/\s*<link rel="canonical"[^>]*>/, ''))

      write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
        .map(([path]) => `  <url><loc>${ORIGIN}${path}</loc></url>`).join('\n')}\n</urlset>\n`)

      const htaccess = readFileSync(join(out, '.htaccess'), 'utf8')
      if (!htaccess.includes('# PAGES')) throw new Error('.htaccess has lost its # PAGES marker')
      write('.htaccess', htaccess.replace('# PAGES', () => rules.join('\n')))
    },
  }
}
