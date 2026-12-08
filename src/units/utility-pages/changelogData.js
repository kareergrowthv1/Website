// Entries come from data/changelog.txt (page innerText); links and thumbnails from changelogLinks.json (same order).
import raw from '../../data/changelog.txt?raw'
import links from './changelogLinks.json'
import { getItem } from '../../data/items'

const KIND = { 'New component': 'component', Feature: 'feature', Milestone: 'feature', Update: 'update', Fix: 'fix' }
const MONTH = /^[A-Z][a-z]+ \d{4}$/
const DAY = /^[A-Z][a-z]+ \d{1,2}$/
const DATE = /^[A-Z][a-z]+ \d{1,2}, \d{4}$/

function parse() {
  const lines = raw.split('\n').map((l) => l.trim()).filter(Boolean)
  const out = []
  let month, day
  let release = 0
  for (let i = lines.findIndex((l) => /^\d+ entries$/.test(l)); i < lines.length; i++) {
    const line = lines[i]
    if (MONTH.test(line)) month = `Release ${++release}`
    else if (DAY.test(line)) day = line
    else if (KIND[line]) {
      const title = lines[++i]
      const body = []
      while (i + 1 < lines.length && !DATE.test(lines[i + 1])) body.push(lines[++i])
      i++ // the date
      const [linkTitle, href, label, media] = links[out.length] ?? []
      const match = linkTitle === title
      if (match && label && body.at(-1) === label) body.pop()
      out.push({
        id: out.length,
        month,
        day,
        type: line,
        kind: KIND[line],
        title,
        body,
        // account pages do not exist here: their links stay inert
        href: match && !/^\/(login|settings)/.test(href ?? '') ? href : undefined,
        label: match ? label : undefined,
        media: match && media ? (media.startsWith('/') ? media : getItem(media)?.cover) : undefined,
      })
    }
  }
  return out
}

export const entries = parse()
export const updated = 'date to be confirmed'
