import { useEffect, useRef } from 'react'

// Decorative backdrop for the left upload box: line icons about ATS scores, resumes and job descriptions.
// aria-hidden, pointer-events none, CSS-only motion (drift, sway, small inner animations), soft pointer parallax
// on desktop. All motion is off under reduced motion.
const O = 'var(--brand)'
const draw = { pathLength: 1, strokeDasharray: 1 }

const PAGE = 'M12 5h17l9 9v29H12z M29 5v9h9'
const ICONS = {
  gauge: () => (
    <>
      <path d="M7 35a17 17 0 1 1 34 0" />
      <path d="M12 35h3 M33 35h3 M24 18v3 M13 24l2 2 M35 24l-2 2" />
      <g className="rs-an rs-needle" style={{ transformOrigin: '24px 35px' }}><path d="M24 35l9-10" stroke={O} /><circle cx="24" cy="35" r="2" fill={O} stroke="none" /></g>
    </>
  ),
  percent: () => (
    <>
      <rect x="5" y="13" width="38" height="22" rx="11" />
      <g stroke="none" fill="currentColor" fontSize="13" fontWeight="600" textAnchor="middle">
        <text x="24" y="29" className="rs-an rs-p1">84%</text>
        <text x="24" y="29" className="rs-an rs-p2">85%</text>
      </g>
    </>
  ),
  resume: () => (
    <>
      <path d={PAGE} />
      <circle cx="21" cy="21" r="4" />
      <path d="M28 19h5 M28 23h4 M17 31h18 M17 35h18 M17 39h11" />
    </>
  ),
  jd: () => (
    <>
      <path d={PAGE} />
      <rect x="16" y="17" width="14" height="8" rx="4" stroke={O} />
      <g stroke="none" fill={O} fontSize="6.5" fontWeight="700" textAnchor="middle"><text x="23" y="23.2">JD</text></g>
      <path d="M17 31h18 M17 35h18 M17 39h11" />
    </>
  ),
  match: () => (
    <>
      <path d="M3 9h14v18H3z M6 14h8 M6 18h8 M6 22h5" />
      <path d="M31 21h14v18H31z M34 26h8 M34 30h8 M34 34h5" />
      <g className="rs-an rs-nudge"><path d="M19 22h10 M25 18l4 4l-4 4" stroke={O} /></g>
    </>
  ),
  keywords: () => (
    <>
      <rect x="4" y="9" width="22" height="10" rx="5" />
      <rect x="20" y="22" width="24" height="10" rx="5" stroke={O} className="rs-an rs-pulse" />
      <rect x="6" y="35" width="18" height="10" rx="5" />
      <path d="M10 14h12 M25 27h14 M11 40h8" />
    </>
  ),
  checklist: () => (
    <>
      <rect x="6" y="5" width="36" height="38" rx="4" />
      <path d="M12 15l3 3l5-6" {...draw} className="rs-an rs-tick" stroke={O} />
      <path d="M26 15h10 M12 26l3 3l5-6 M26 26h10 M12 37h8 M26 37h10" />
    </>
  ),
  lens: () => (
    <>
      <path d="M6 5h17l8 8v10 M6 5v36h14" />
      <path d="M12 20h12 M12 26h6" />
      <circle cx="31" cy="33" r="9" stroke={O} />
      <path d="M38 40l6 6" stroke={O} />
    </>
  ),
  scan: () => (
    <>
      <path d="M5 14V6h8 M35 6h8v8 M43 34v8h-8 M13 42H5v-8" stroke={O} />
      <path d="M15 11h14l6 6v20H15z" />
      <path d="M19 24h12 M19 29h12" />
      <path d="M9 14h30" className="rs-an rs-scanline" stroke={O} />
    </>
  ),
  upload: () => (
    <>
      <path d="M12 8h17l9 9v28H12z M29 8v9h9" />
      <g className="rs-an rs-up"><path d="M24 36V24 M18 29l6-6l6 6" stroke={O} /></g>
    </>
  ),
  shield: () => (
    <>
      <path d="M24 5l16 6v12c0 9-6.5 15.5-16 19c-9.5-3.5-16-10-16-19V11z" />
      <path d="M16 24l6 6l11-12" {...draw} className="rs-an rs-tick" stroke={O} />
    </>
  ),
  bars: () => (
    <>
      <g className="rs-an rs-bar1"><path d="M6 12h36" /></g>
      <g className="rs-an rs-bar2"><path d="M6 24h26" stroke={O} /></g>
      <g className="rs-an rs-bar3"><path d="M6 36h16" /></g>
    </>
  ),
  stars: () => (
    <>
      <path d="M10 8l2.2 4.4l4.8.7l-3.5 3.4l.8 4.8L10 19l-4.3 2.3l.8-4.8L3 13.1l4.8-.7z" transform="translate(2 8)" />
      <path d="M10 8l2.2 4.4l4.8.7l-3.5 3.4l.8 4.8L10 19l-4.3 2.3l.8-4.8L3 13.1l4.8-.7z" transform="translate(16 8)" stroke={O} />
      <path d="M10 8l2.2 4.4l4.8.7l-3.5 3.4l.8 4.8L10 19l-4.3 2.3l.8-4.8L3 13.1l4.8-.7z" transform="translate(30 8)" />
    </>
  ),
  thumb: () => (
    <>
      <path d="M6 21h8v21H6z" />
      <path d="M14 23l8-15c3 0 5 2 5 5l-1 8h12a3 3 0 0 1 3 4l-3 14a3 3 0 0 1-3 2H14" stroke={O} />
    </>
  ),
}

// [icon, left %, top %, size px, rotation deg, orange accent, shown on narrow boxes]
const FIELD = [
  ['gauge', 9, 14, 66, -6, 1, 1], ['resume', 40, 10, 56, 6, 0, 1], ['percent', 74, 14, 58, 5, 1, 1], ['jd', 91, 30, 52, 8, 0, 1],
  ['checklist', 9, 77, 56, -6, 0, 1], ['shield', 32, 89, 54, 5, 1, 1], ['lens', 62, 87, 56, -8, 0, 1], ['match', 89, 79, 62, 6, 0, 1],
  ['scan', 6, 41, 56, -8, 0, 0], ['keywords', 19, 56, 58, 5, 0, 0], ['thumb', 22, 24, 48, -6, 0, 0], ['bars', 56, 23, 54, 6, 0, 0],
  ['stars', 85, 46, 58, 0, 0, 0], ['upload', 80, 63, 52, 8, 1, 0], ['percent', 93, 10, 40, -8, 0, 0], ['jd', 4, 64, 44, -10, 0, 0],
  ['resume', 47, 93, 44, -4, 0, 0], ['gauge', 17, 84, 44, 6, 0, 0], ['lens', 92, 94, 40, 8, 0, 0],
]

const CSS = `
@keyframes rsf{0%,100%{transform:translate(0,0) rotate(var(--r))}50%{transform:translate(var(--dx),calc(var(--a) * -1)) rotate(calc(var(--r) + var(--s)))}}
@keyframes rsn{0%,100%{transform:rotate(-35deg)}50%{transform:rotate(30deg)}}
@keyframes rsd{0%,12%{stroke-dashoffset:1}40%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:1}}
@keyframes rss{0%,100%{transform:translateY(0)}50%{transform:translateY(26px)}}
@keyframes rsp1{0%,45%{opacity:1}50%,95%{opacity:0}100%{opacity:1}}
@keyframes rsp2{0%,45%{opacity:0}50%,95%{opacity:1}100%{opacity:0}}
@keyframes rspu{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes rsu{0%,100%{transform:translateY(2px)}50%{transform:translateY(-3px)}}
@keyframes rsh{0%,100%{transform:translateX(-2px)}50%{transform:translateX(3px)}}
@keyframes rsb{0%,100%{transform:scaleX(.55)}50%{transform:scaleX(1)}}
.rs-ic{animation:rsf var(--d) ease-in-out var(--dl) infinite}
.rs-needle{animation:rsn 3.6s ease-in-out infinite}
.rs-tick{animation:rsd 4s ease-in-out infinite}
.rs-scanline{animation:rss 3.2s ease-in-out infinite}
.rs-p1{animation:rsp1 3s steps(1) infinite}
.rs-p2{animation:rsp2 3s steps(1) infinite}
.rs-pulse{animation:rspu 2.4s ease-in-out infinite}
.rs-up{animation:rsu 2.6s ease-in-out infinite}
.rs-nudge{animation:rsh 2.4s ease-in-out infinite}
.rs-bar1,.rs-bar2,.rs-bar3{transform-origin:6px 24px;animation:rsb 4s ease-in-out infinite}
.rs-bar2{animation-delay:-1.2s}.rs-bar3{animation-delay:-2.4s}
@media (prefers-reduced-motion:reduce){.rs-ic,.rs-an,[class*="rs-"]{animation:none!important}.rs-par{transition:none!important;transform:none!important}.rs-p2{opacity:0}.rs-tick{stroke-dashoffset:0}}
`

export function IconField() {
  const root = useRef(null)
  useEffect(() => {
    const box = root.current?.parentElement
    if (!box || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || !window.matchMedia?.('(pointer: fine)').matches) return
    const move = (e) => {
      const r = box.getBoundingClientRect()
      root.current?.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
      root.current?.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
    }
    const leave = () => { root.current?.style.setProperty('--px', 0); root.current?.style.setProperty('--py', 0) }
    box.addEventListener('pointermove', move)
    box.addEventListener('pointerleave', leave)
    return () => { box.removeEventListener('pointermove', move); box.removeEventListener('pointerleave', leave) }
  }, [])

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" style={{ '--px': 0, '--py': 0 }}>
      <style>{CSS}</style>
      {FIELD.map(([name, x, y, size, rot, accent, narrow], i) => {
        const Icon = ICONS[name]
        const depth = 8 + (size % 5) * 4
        const o = accent ? 0.9 : 0.42
        return (
          <div
            key={i}
            className={`rs-par absolute transition-transform duration-500 ease-out ${narrow ? '' : 'max-md:hidden'}`}
            style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, margin: `${-size / 2}px 0 0 ${-size / 2}px`, transform: `translate(calc(var(--px) * ${depth}px), calc(var(--py) * ${depth}px))` }}
          >
            <svg viewBox="0 0 48 48" fill="none" stroke={accent ? O : '#141314'} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="rs-ic size-full" style={{ '--r': `${rot}deg`, '--s': `${i % 2 ? 4 : -4}deg`, '--a': `${7 + (i % 4) * 2.5}px`, '--dx': `${i % 2 ? 4 : -4}px`, '--d': `${5 + (i % 5)}s`, '--dl': `${-(i * 0.8)}s`, opacity: o }}>
              <Icon />
            </svg>
          </div>
        )
      })}
    </div>
  )
}
