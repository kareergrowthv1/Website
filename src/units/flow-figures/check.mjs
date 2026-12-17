// Sanity check, no test runner needed:  node src/units/flow-figures/check.mjs
// - every spec passes schema.js (layout known, steps have icons from iconPaths.js, alt present, counts in range)
// - every spec slug exists in items.json; every category listed in CATEGORIES has a spec for each of its items
// - redirects point at existing items and the redirected slug is gone from items.json and content.json
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SPECS, REDIRECTS } from './specs/index.js'
import { validateSpec } from './schema.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..')
const { items } = JSON.parse(readFileSync(join(root, 'src/data/items.json'), 'utf8'))
const content = JSON.parse(readFileSync(join(root, 'src/data/content.json'), 'utf8'))
const bySlug = new Map(items.map((i) => [i.slug, i]))
// categories (items.json slugs) whose boxes must ALL have a spec. Add yours when you finish it.
const CATEGORIES = ['button', 'scroll', 'ui-component', 'experimental', 'shader', 'menu', 'section', 'transition', 'section-transition', 'ai-calling'] // button = Screening
const errors = []

for (const [slug, spec] of Object.entries(SPECS)) {
  if (!bySlug.has(slug)) errors.push(`spec "${slug}" has no item in items.json`)
  for (const p of validateSpec(spec)) errors.push(`${slug}: ${p}`)
}
for (const item of items) if (CATEGORIES.includes(item.category) && !SPECS[item.slug]) errors.push(`item "${item.slug}" (${item.category}) has no spec`)
for (const [from, to] of Object.entries(REDIRECTS)) {
  if (!bySlug.has(to)) errors.push(`redirect ${from} -> ${to}: target not in items.json`)
  if (bySlug.has(from)) errors.push(`redirect ${from}: still present in items.json`)
  if (content[`animations/${from}`]) errors.push(`redirect ${from}: still present in content.json`)
}
const counts = new Map()
for (const i of items) counts.set(i.category, (counts.get(i.category) ?? 0) + 1)
const cats = JSON.parse(readFileSync(join(root, 'src/data/items.json'), 'utf8')).categories
for (const c of cats) if (c.count !== counts.get(c.slug)) errors.push(`category ${c.slug}: count ${c.count} but ${counts.get(c.slug)} items`)

console.log(`${Object.keys(SPECS).length} specs, ${Object.keys(REDIRECTS).length} redirects, ${items.length} items`)
if (errors.length) {
  console.error(errors.map((e) => ` - ${e}`).join('\n'))
  process.exit(1)
}
console.log('flow-figures check: ok')
