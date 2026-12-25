// What the assistant can navigate to and answer from. Everything is read from the site's own data,
// so a new product, course or article is picked up without editing this file.
// Copy written straight into JSX (home, contact and so on) is read from the page on screen instead.
import { categories, items } from '../../data/items'
import { showcase } from '../../data/showcase'
import { homeFaq } from '../../data/faq'
import { faqGroups } from '../closers/faqData'
import copy from '../landings/copy.json'
import nav from '../articles/data/_nav.json'
import changelog from '../../data/changelog.txt?raw'
import { NAV } from '../header/data'
import { GROUPS } from '../tools/ToolsPage'
import { TEAMS } from '../utility-pages/TeamsPage'

const articles = import.meta.glob(['../articles/data/*.json', '!../articles/data/_*.json'], { import: 'default' })

// pages whose copy lives in JSX: [path, title, other names people use]
const PAGES = [
  ['/', 'Home', ['home page', 'main page', 'start']],
  ['/contact', 'Contact and book a demo', ['contact', 'contact us', 'book a demo', 'demo', 'get in touch', 'support']],
  ['/products', 'All products and features', ['products', 'features', 'product', 'all features']],
  ['/teams', 'Teams', ['for your team']],
  ...TEAMS.map((t) => [`/teams#${t.id}`, `Teams: ${t.name}`, [t.name, `${t.name} section`]]),
  ['/tools', 'Tools', ['all tools']],
  ['/courses', 'Courses', ['course', 'all courses']],
  ['/faq', 'FAQ', ['questions', 'frequently asked questions']],
  ['/showcase', 'Stories', ['showcase', 'customer stories']],
  ['/platform', 'Platform', []],
  ['/nextjs', `For ${copy.frameworks.nextjs.name}`, [copy.frameworks.nextjs.name]],
  ['/vue', `For ${copy.frameworks.vue.name}`, []],
  ['/nuxt', `For ${copy.frameworks.nuxt.name}`, []],
  ['/page-transitions', 'Integrations overview', ['page transitions']],
  ['/affiliate', 'Partner program', ['affiliate', 'partners']],
  ['/students', 'Students', ['for students']],
  ['/packs/landing', 'Career platform', ['career pack']],
  ['/state-of-web-animation', 'Placement trends', ['trends']],
  ['/free-pack', 'Get started', ['free pack', 'starter pack', 'sign up']],
  ['/starter-pack', 'Get started (starter pack)', []],
  ['/changelog', 'Updates', ['changelog', 'what is new']],
  ['/whats-new', "What's new", []],
]

async function courseList() {
  const get = async (name) => {
    const res = await fetch(`${import.meta.env.BASE_URL}data/courses/${name}.json`)
    if (!res.ok) throw new Error(`course ${name}: ${res.status}`)
    return res.json()
  }
  try {
    return await Promise.all((await get('index')).map(get))
  } catch {
    return [] // answer from the rest
  }
}

// labels the menus use for article pages ("Integrations", "Privacy policy", "AI Resumes"...)
function navLinks() {
  const links = []
  const walk = (node) => {
    if (Array.isArray(node)) {
      if (typeof node[0] === 'string' && typeof node[1] === 'string' && node[1].startsWith('/')) links.push([node[1], node[0]])
      else node.forEach(walk)
    } else if (node && typeof node === 'object') {
      if (typeof node.href === 'string' && (node.label || node.title)) links.push([node.href, node.label || node.title])
      Object.values(node).forEach(walk)
    }
  }
  walk(nav)
  walk(NAV.map((n) => [n.cols, n.label && n.href ? { href: n.href, label: n.label } : null]))
  return links
}

/** every place on the site: { path, title, aliases, kind, about } */
export async function loadDestinations() {
  const list = new Map()
  const add = (path, title, kind, aliases = [], about = '') => {
    const found = list.get(path)
    if (found) found.aliases.push(title, ...aliases)
    else list.set(path, { path, title, kind, aliases: [...aliases], about })
  }
  PAGES.forEach(([path, title, aliases]) => add(path, title, 'page', aliases))
  items.forEach((i) => add(`/products/${i.slug}`, i.title, 'product', [], i.description))
  categories.forEach((c) => add(`/products?category=${c.slug}`, `${c.label} features`, 'category', [c.label]))
  GROUPS.forEach(([, tools]) => tools.forEach(([name, about, slug]) => add(`/products/${slug}`, name, 'tool', [], about)))
  ;(await courseList()).forEach((c) => add(`/courses/${c.id}`, `${c.title} course`, 'course', [c.title], c.description))
  showcase.forEach((s) => add(`/showcase/${s.slug}`, `${s.title} story`, 'story'))
  await Promise.all(Object.entries(articles).map(async ([file, load]) => {
    const path = `/${file.split('/').pop().replace('.json', '').replaceAll('__', '/')}`
    const data = await load()
    const kind = path.startsWith('/integrations') ? 'integration' : 'article'
    add(path, data.title.replace(/ \| KareerGrowth$/, ''), kind, [], data.head?.lead ?? '')
  }))
  navLinks().forEach(([href, label]) => list.has(href) && list.get(href).aliases.push(label))
  return [...list.values()]
}

const PLACEHOLDER = /goes here|placeholder/i
/** all the text in a data tree, leaving out links, ids and file names */
function textOf(node, out = []) {
  if (typeof node === 'string') {
    if (node.includes(' ') && !node.startsWith('/') && !PLACEHOLDER.test(node)) out.push(node)
  } else if (node && typeof node === 'object') Object.values(node).forEach((v) => textOf(v, out))
  return out
}

/** searchable passages: { path, title, text } */
async function loadPassages() {
  const passages = []
  const add = (path, title, parts) => {
    let text = ''
    const flush = () => text && passages.push({ path, title, text })
    for (const part of parts) {
      if (!part || PLACEHOLDER.test(part)) continue
      if (text.length + part.length > 600) {
        flush()
        text = ''
      }
      text += `${text ? ' ' : ''}${part}`
    }
    flush()
  }
  const [destinations, courses, content] = await Promise.all([loadDestinations(), courseList(), import('../../data/content.json')])
  destinations.forEach((d) => d.about && add(d.path, d.title, [d.title, d.about]))
  items.forEach((i) => {
    const blocks = content.default[`animations/${i.slug}`]?.blocks ?? []
    // figcaptions are links to other features, not facts about this one
    add(`/products/${i.slug}`, i.title, blocks.filter(([tag]) => ['p', 'li', 'h2', 'dt', 'dd'].includes(tag)).map(([, text]) => text))
  })
  await Promise.all(Object.entries(articles).map(async ([file, load]) => {
    const path = `/${file.split('/').pop().replace('.json', '').replaceAll('__', '/')}`
    const data = await load()
    add(path, data.title.replace(/ \| KareerGrowth$/, ''), textOf([data.head?.lead, data.body]))
  }))
  courses.forEach((c) => add(`/courses/${c.id}`, `${c.title} course`, textOf(c)))
  faqGroups.forEach((g) => g.items.forEach(({ q, a }) => add('/faq', `FAQ: ${g.label}`, [q, a])))
  homeFaq.forEach(({ q, a }) => add('/', 'Home FAQ', [q, a.replace(/\]\([^)]*\)/g, '').replaceAll('[', '')]))
  TEAMS.forEach((t) => add(`/teams#${t.id}`, `Teams: ${t.name}`, [t.text, ...t.groups.map(([label, , line, features]) => `${label}: ${line} ${features.join(', ')}.`)]))
  GROUPS.forEach(([group, tools]) => add('/tools', `Tools ${group.toLowerCase()}`, tools.map(([name, about]) => `${name}: ${about}`)))
  const landing = { '/nextjs': copy.frameworks.nextjs, '/vue': copy.frameworks.vue, '/nuxt': copy.frameworks.nuxt, '/page-transitions': copy.transitions, '/affiliate': copy.affiliate, '/students': copy.students, '/packs/landing': copy.pack }
  Object.entries(landing).forEach(([path, data]) => add(path, destinations.find((d) => d.path === path).title, textOf(data)))
  add('/changelog', 'Updates', changelog.split('\n'))
  return passages
}

let passages = null
const once = () => (passages ??= loadPassages().catch((e) => {
  passages = null
  throw e
}))

const STOP = new Set('a an and are can do does for from how i in is it me my of on or our please tell that the their there they this to us we what when where which who with you your about have has kareergrowth'.split(' '))
export const words = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ').filter(Boolean).map((w) => (w.length > 3 ? w.replace(/s$/, '') : w))

/** the best few passages for a question */
export async function search(query, limit = 5) {
  const terms = [...new Set(words(query))].filter((w) => !STOP.has(w))
  if (!terms.length) return []
  const all = (await once()).map((p) => ({ ...p, title_: new Set(words(p.title)), words: words(p.text) }))
  const rarity = Object.fromEntries(terms.map((t) => [t, Math.log(1 + all.length / (1 + all.filter((p) => p.words.includes(t) || p.title_.has(t)).length))]))
  const scored = all
    .map((p) => ({ p, score: terms.reduce((sum, t) => sum + rarity[t] * ((p.title_.has(t) ? 2 : 0) + Math.min(3, p.words.filter((w) => w === t).length) / 2), 0) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
  const seen = new Set()
  return scored.filter(({ p }) => !seen.has(p.text) && seen.add(p.text)).slice(0, limit).map(({ p }) => ({ page: p.path, title: p.title, text: p.text }))
}

const FILLER = new Set('a an the page section screen tab go to open show me navigate take please of our your visit see'.split(' '))
const key = (s) => words(s).filter((w) => !FILLER.has(w)).join(' ')

/** a spoken place ("the contact page", "slack integration") or a path -> { match } or { options } */
export function findDestination(query, destinations) {
  const raw = String(query ?? '').trim().replace(/^https?:\/\/[^/]+/, '')
  if (raw.startsWith('/')) {
    const path = raw.length > 1 ? raw.replace(/\/$/, '') : raw
    const exact = destinations.find((d) => d.path === path)
    if (exact) return { match: exact }
    const guide = path.match(/^(\/products\/[^/]+)\/(react|vue|html)$/)
    const product = guide && destinations.find((d) => d.path === guide[1])
    if (product) return { match: { ...product, path } }
  }
  const wanted = key(raw)
  if (!wanted) return raw ? { match: destinations.find((d) => d.path === '/') } : { options: [] }
  const asked = [...new Set(wanted.split(' '))]
  const namesOf = (d) => [d.title, ...d.aliases, d.path.split('/').pop().replace(/[-#?=]/g, ' ')].map(key).filter(Boolean)
  // every word known about a page, and how rare each word is: "slack" says more than "integration"
  const known = new Map(destinations.map((d) => [d, new Set([...namesOf(d), ...(['integration', 'course', 'story'].includes(d.kind) ? [d.kind] : [])].join(' ').split(' '))]))
  const rarity = Object.fromEntries(asked.map((w) => [w, Math.log(1 + destinations.length / (1 + [...known.values()].filter((set) => set.has(w)).length))]))
  const total = asked.reduce((sum, w) => sum + rarity[w], 0)
  const rank = (d) => {
    const exact = namesOf(d).includes(wanted)
    if (exact) return key(d.title) === wanted ? 101 : d.kind === 'page' ? 100 : d.kind === 'category' ? 70 : 90
    const covered = asked.filter((w) => known.get(d).has(w)).reduce((sum, w) => sum + rarity[w], 0) / total
    const title = key(d.title).split(' ')
    return covered * (60 + (20 * asked.filter((w) => title.includes(w)).length) / title.length)
  }
  const ranked = destinations.map((d) => ({ d, score: rank(d) })).filter((r) => r.score >= 30).sort((a, b) => b.score - a.score)
  if (ranked[0] && (ranked[0].score >= 90 || (ranked[0].score >= 45 && ranked[0].score - (ranked[1]?.score ?? 0) >= 8))) return { match: ranked[0].d }
  return { options: ranked.slice(0, 5).map(({ d }) => ({ path: d.path, title: d.title })) }
}
