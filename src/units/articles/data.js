// Page data in ./data was extracted from the saved public HTML of each page (one chunk per page).
// Text only plus the public line-art figures; images point at /media.
import nav from './data/_nav.json'
import terms from './data/_terms.json'

const files = import.meta.glob(['./data/*.json', '!./data/_*.json'], { import: 'default' })
const cache = new Map()

/** promise for React `use()`, or null for an unknown page */
export function loadPage(key) {
  const load = files[`./data/${key.replaceAll('/', '__')}.json`]
  if (!load) return null
  if (!cache.has(key)) cache.set(key, load())
  return cache.get(key)
}

export { nav, terms }
