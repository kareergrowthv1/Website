import { useId, useRef } from 'react'
import clsx from 'clsx'
import { gsap } from '../lib/gsap'
import { reducedMotion } from '../lib/motion'
import ratios from '../data/logos.json'

// accessible names for files whose names are only slot ids
const ALT = {
  wordmark: 'KareerGrowth', 'claude-code': 'LinkedIn', cursor: 'Slack', vscode: 'Calendar',
  ...Object.fromEntries(['customer-1', 'customer-2', 'customer-3', 'customer-4', 'customer-5', 'customer-6', 'customer-7', 'customer-8'].map((n) => [n, 'Customer logo'])),
}

/** monochrome saved SVG tinted with currentColor. Size it with a height class (h-24). names: src/data/logos.json */
export function BrandLogo({ name, className, title }) {
  const url = `url(/media/logos/${name}.svg) center / contain no-repeat`
  return <span role="img" aria-label={title || ALT[name] || name} className={clsx('inline-block shrink-0 bg-current', className)} style={{ aspectRatio: ratios[name], mask: url, WebkitMask: url }} />
}

// KareerGrowth K mark in a 255x129 box. SHAPE is the outline; each wide STROKE (cap, tassel, stem, leg, arrow)
// is masked to it, so drawing the strokes draws the mark.
export const SHAPE = 'M120.3 0 121.3 0 125.4 1.3 127.6 1.6 137.1 4.3 162.2 10.4 165.4 11.3 165.4 11.6 99.6 33.6 93.1 32.5 72.3 27.5 71.8 27.6 71.7 40.4 72.4 40.7 73.7 42.5 73.7 44.5 73 46 74.5 47.3 75.5 50 75.5 61 74 62.4 65.9 62.4 65.4 62 64.6 60.8 64.6 50.7 65.6 47.6 67.6 46 66.7 44.7 66.5 43.2 67.3 41.4 68.6 40.4 68.6 27 58 24.8 58 24.5ZM189.6 10.6 190.1 10.6 190.1 11.5 183.9 38.8 182.9 44.7 182.2 44.5 176.3 36.6 175.5 36.1 169.1 43.6 160.1 52.5 154.2 57.6 141 67.7 112.5 87.4 104.9 93.6 99.6 98.7 96.8 102.1 93.7 107 92.4 110 91.2 115.5 91.4 119.6 92.8 124.7 95.2 128.7 95.2 129 94.7 129 92.5 127.4 88.4 123.6 84.9 119 82.2 113 81.4 107.4 82.1 100.6 83.7 96.2 86.8 90.9 90.2 86.5 97.2 79.2 110.5 68.2 143.1 45.4 155.9 35.7 165.4 27.9 165.4 27.2 156 22.3 155.9 21.7 166.9 18.4ZM132.3 27.5 133.1 27.5 133.1 41.7 107.4 61.9 92.8 73.9 92.4 73.9 92.5 36.4 99.4 38.1 100.6 37.9 103.8 36.6 115.7 33.1ZM147 69.3 147.5 69.3 171.9 91.7 182.7 102.1 195.8 113.9 197 115.3 162.3 115 128.1 82.9 128.1 82.4 136.2 77.1Z'
const STROKES = [
  ['M53.7 26.9L169.8 8.7', 38.2],
  ['M69.9 27.5L69.9 63.3', 15.3],
  ['M112.8 26.9L112.8 75.1', 42.9],
  ['M131 66.3L193.9 136.2', 44.1],
  ['M99.3 133.3L81.7 114.2 85.2 95.1 102.2 78.9 128.7 62.7 153.7 45.1 169.8 27.5 194.8 5.4', 41.7],
]

/** the mark's strokes; redraw() via the ref'd svg group or on hover of the Logo */
export function drawArcs(root) {
  if (reducedMotion()) return
  const draw = { strokeDashoffset: 0, duration: 0.9, ease: 'expo.inOut', stagger: 0.1, overwrite: true }
  gsap.fromTo(root.querySelectorAll('[data-pass="brand"] path'), { strokeDashoffset: 1 }, draw)
  gsap.fromTo(root.querySelectorAll('[data-pass="fg"] path'), { strokeDashoffset: 1 }, { ...draw, delay: 0.12 })
}

/** passes: [data-pass, stroke colour], painted in order */
export function MarkSvg({ passes, className, viewBox = '0 0 255 129' }) {
  const id = `kg${useId().replace(/\W/g, '')}`
  return (
    <svg viewBox={viewBox} fill="none" aria-hidden="true" className={className}>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="255" height="129">
        <path d={SHAPE} fill="#fff" />
      </mask>
      {/* one mask (not clipPath) around both passes, so the under colour does not fringe the edges */}
      <g mask={`url(#${id})`}>
        {passes.map(([pass, stroke]) => (
          <g key={pass} data-pass={pass} style={{ stroke }}>
            {STROKES.map(([d, width]) => (
              <path key={d} d={d} strokeWidth={width} pathLength="1" strokeDasharray="1 1" />
            ))}
          </g>
        ))}
      </g>
    </svg>
  )
}

export function LogoMark({ className }) {
  return <MarkSvg passes={[['brand', 'var(--brand)'], ['fg', 'currentColor']]} className={className} />
}

export const FULL_LOGO = '/media/logos/kg-full.png'
export const FULL_LOGO_RATIO = 4.0144

/** full KareerGrowth logo (cap + K + wordmark), transparent PNG used as a mask so it takes currentColor. Size with a height class. */
export function FullLogo({ className }) {
  const url = `url(${FULL_LOGO}) center / contain no-repeat`
  return <span aria-hidden="true" className={clsx('inline-block shrink-0 bg-current', className)} style={{ aspectRatio: FULL_LOGO_RATIO, mask: url, WebkitMask: url }} />
}

/** header logo: full logo + "by SystemMindz", links home */
export function Logo({ className }) {
  return (
    <a href="/" aria-label="KareerGrowth home" className={clsx('group inline-flex items-end gap-6', className)}>
      <FullLogo className="h-32 transition-opacity duration-300 ease-out group-hover:opacity-80 lg:h-40" />
      <span className="ml-2 hidden pb-2 text-[10px] leading-none whitespace-nowrap text-foreground-muted sm:inline lg:hidden xl:inline">by SystemMindz</span>
    </a>
  )
}
