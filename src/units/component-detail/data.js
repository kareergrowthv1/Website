// Public page text for one component, parsed from data/content.json (lazy: 2.6 MB).
import { useEffect, useState } from 'react'
import { items } from '../../data/items'

export const FRAMEWORKS = [
  { id: 'react', label: 'Candidates', logo: 'react' },
  { id: 'vue', label: 'Recruiters', logo: 'vue' },
  { id: 'html', label: 'Colleges', logo: 'html5' },
]

export function useBlocks(slug) {
  const [blocks, setBlocks] = useState(null)
  useEffect(() => {
    let live = true
    import('../../data/content.json').then((m) => live && setBlocks(m.default[`animations/${slug}`]?.blocks ?? []))
    return () => {
      live = false
    }
  }, [slug])
  return blocks
}

const byTitle = new Map(items.map((i) => [i.title, i]))
const DIGIT = '901234567890' // textContent of one rolling digit

// values read off the captured pages: [value, fill 0..1]
const CAPTURED = {
  'stacking-cards': { 'Step height': ['50', 0.333], Scrub: ['0.5', 0.333], Tilt: ['2.0', 0.333], Zoom: ['1.20', 0.2], Drop: ['20', 0.333] },
  'circular-slider': { 'Circular slider autoplay': ['0', 0], Duration: ['0.6', 0.27], 'Circle multiplier': ['5.0', 0.36], 'Circle multiplier desktop large': ['5.0', 0.55] },
  'gooey-preloader': { 'Min duration': ['2.0', 0.375], Goo: ['14', 0.5], Blobs: ['5', 0.375], 'Reveal duration': ['1.1', 0.25] },
}

const SELECT_VALUES = /^(.+?[^ ])(snap|elastic|roll|toggle|scroll|blur|fade|opacity|hover|click|both|left|right|grow|play|scrub|bottom|bottom-right|fold-up|up|down|random|default|top|circle|center|out|vertical|onEnter|rtl|ltr|words|above|mixed|currentColor|thin|normal|parallelogram|cover|auto|monthly|arc|timed|pill|sweep)$/
const WHOLE_WORDS = ['Scroll', 'Breakout', 'Autoplay'] // would otherwise split on a value suffix

// "Step height901234567890901234567890" -> slider; "EaseExpo out" -> select; "Markers" -> toggle.
// Exact values were only visible on three captured pages; elsewhere they are placeholders.
function parseControl(text, slug) {
  const at = text.indexOf(DIGIT)
  if (at > -1) {
    const label = text.slice(0, at)
    const [int, dec = ''] = text.slice(at).split('.').map((s) => s.length / DIGIT.length)
    const decimals = dec || 0
    const placeholder = `${['1', '20', '200', '2000'][int - 1] ?? '1'}${decimals ? '.' + '5'.padEnd(decimals, '0') : ''}`
    const [value, fill] = CAPTURED[slug]?.[label] ?? [placeholder, 0.333]
    return { type: 'slider', label, value: Number(value), fill, decimals }
  }
  const m = text.match(/^(.*?)(#[0-9a-f]{6}|true|false)$/) || text.match(/^(.*?\b[Ee]ase)(.+)$/) || text.match(/^(Scrub|Initial scale|Dither type)([\dx.]+)$/) || (!WHOLE_WORDS.includes(text) && text.match(SELECT_VALUES))
  return m ? { type: 'select', label: m[1], value: m[2] } : { type: 'toggle', label: text }
}

export function parsePage(blocks, slug) {
  const d = { craft: [], install: [], concepts: [], faq: [], controls: [], more: null, related: [], pack: [] }
  let section = ''
  let list = ''
  for (const [tag, text, href] of blocks) {
    if (tag === 'h2') section = text
    else if (tag === 'p' && text === 'Customize') section = text
    else if (tag === 'figcaption') {
      const item = byTitle.get(text)
      if (section === '' && item && !d.pack.includes(item)) d.pack.push(item)
    } else if (section === "How it's built.") {
      if (tag === 'p') d.craft.push(text)
    } else if (section === "What you'll need.") {
      if (tag === 'p' && (text === 'Install' || text === 'Concepts')) list = text
      else if (tag === 'li') list === 'Install' ? d.install.push(text) : d.concepts.push({ label: text, href })
    } else if (section === 'Frequently asked') {
      if (tag === 'dt') d.faq.push({ q: text })
      else if (tag === 'dd') d.faq.at(-1).a = text
    } else if (section === 'Customize') {
      if (tag === 'li') d.controls.push(parseControl(text, slug))
      else if (text.startsWith('Members customize')) d.more = text
    } else if (section === 'Related components.') {
      if (tag === 'p' && byTitle.has(text)) d.related.push(byTitle.get(text))
    }
  }
  return d
}
