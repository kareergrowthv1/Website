import { useEffect, useRef, useState } from 'react'

// Decorative ATS-check animation for the left box, driven by the real resume flow:
//   idle      looping demo on a fictional resume
//   uploaded  the user's file was chosen: plays the upload, then holds
//   scanning  request in flight: sweeps the sections one by one
//   result    settles on the user's real score and six category scores

const SECTIONS = [
  { y: 34, h: 74 }, // Contact
  { y: 116, h: 76 }, // Summary
  { y: 200, h: 128 }, // Experience
  { y: 334, h: 70 }, // Skills
  { y: 410, h: 46 }, // Education
  { y: 462, h: 50 }, // Projects
]
const DEMO_ROWS = [
  { label: 'Contact', note: 'Contact details found', score: 95 },
  { label: 'Summary', note: 'Concise, role is clear', score: 88 },
  { label: 'Experience', note: 'Bullets use metrics (4/5)', score: 84 },
  { label: 'Skills', note: '14/18 keywords, missing 2', score: 64 },
  { label: 'Education', note: 'Dates are consistent', score: 92 },
  { label: 'Projects', note: 'Add links to live demos', score: 62 },
]
const DEMO_SCORE = 82
const DEMO_FILE = { name: 'Jordan_Ellis_Resume.pdf', size: '184 KB' }
const DEMO_MISSING = ['Docker', 'CI/CD']
const PILLS = [
  [['React', 1], ['TypeScript', 1], ['Next.js', 1], ['Node.js', 1], ['SQL', 1]],
  [['Jest', 1], ['Docker', 0], ['AWS', 1], ['CI/CD', 0], ['Figma', 1]],
]
const SLOT = 1.2
const SCAN_START = 2
const SCAN_END = SCAN_START + SECTIONS.length * SLOT
const LOOP = 14
const INK = '#141314'
const GREEN = '#2e9e5b'
const clamp01 = (x) => Math.max(0, Math.min(1, x))
const easeOut = (x) => 1 - Math.pow(1 - clamp01(x), 3)
const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const gradeOf = (s) => (s >= 85 ? 'Excellent' : s >= 70 ? 'Good' : s >= 50 ? 'Needs work' : 'Poor')
const fmtKB = (n) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)

function useClock(active) {
  const [now, setNow] = useState(0)
  useEffect(() => {
    if (!active) return
    let raf
    const loop = (t) => { setNow(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [active])
  return now
}

function Tick({ cx, cy, warn }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="9" fill={warn ? '#fff' : GREEN} stroke={warn ? 'var(--brand)' : GREEN} strokeWidth="1.8" />
      {warn
        ? <text x={cx} y={cy + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--brand)">!</text>
        : <path d={`M${cx - 4} ${cy}l3 3l5-6`} stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  )
}

export function AtsPreview({ phase = 'idle', fileName = '', fileSize = 0, result = null }) {
  const still = useRef(reduced()).current
  const now = useClock(!still)
  const start = useRef(0)
  const lastPhase = useRef(phase)
  const nowRef = useRef(0)
  nowRef.current = now
  if (lastPhase.current !== phase) { lastPhase.current = phase; start.current = nowRef.current }
  const root = useRef(null)
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const el = root.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < 560))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const el = still ? 0 : Math.max(0, (now - start.current) / 1000)
  let t
  if (still) t = 11
  else if (phase === 'idle') t = el % LOOP
  else if (phase === 'uploaded') t = Math.min(el, SCAN_START)
  else if (phase === 'scanning') t = SCAN_START + (el % (SCAN_END - SCAN_START + 1.4))
  else t = 11

  const real = phase === 'result' && result
  const rows = real ? result.rows.slice(0, 6) : DEMO_ROWS
  const target = real ? result.score : DEMO_SCORE
  const showScore = real || phase === 'idle'
  const scoreT = real ? el / 1.4 : (t - (SCAN_END + 0.2)) / 1.4
  const score = showScore ? Math.round(target * easeOut(still ? 1 : scoreT)) : 0
  const grade = real ? result.grade || gradeOf(target) : gradeOf(target)
  const finished = real || still || (phase === 'idle' && t >= SCAN_END)
  const missing = real ? result.missing || [] : DEMO_MISSING
  const file = fileName ? { name: fileName.length > 30 ? `${fileName.slice(0, 27)}...` : fileName, size: fileSize ? fmtKB(fileSize) : '' } : DEMO_FILE

  const uploadK = easeOut(t / 0.8)
  const progress = phase === 'idle' || phase === 'uploaded' ? clamp01((t - 0.6) / 1.4) : 1
  const fade = phase === 'idle' && !still ? (t > 13 ? 1 - (t - 13) : t < 0.4 ? t / 0.4 : 1) : 1
  const si = Math.max(0, Math.min(SECTIONS.length - 1, Math.floor((t - SCAN_START) / SLOT)))
  const scanning = !real && !still && phase !== 'uploaded' && t >= SCAN_START && t < SCAN_END + (phase === 'scanning' ? 1.4 : 0)
  const scanY = SECTIONS[si].y + clamp01((t - SCAN_START - si * SLOT) / SLOT) * SECTIONS[si].h
  const done = (i) => finished || (phase !== 'uploaded' && t >= SCAN_START + (i + 1) * SLOT)
  const active = (i) => !finished && phase !== 'uploaded' && t >= SCAN_START + i * SLOT && t < SCAN_START + (i + 1) * SLOT
  const rowOn = (i) => finished || (phase !== 'uploaded' && t >= SCAN_START + i * SLOT + 0.45)
  const generic = !real && (phase === 'scanning' || phase === 'uploaded') // user's own file: no demo numbers
  const warn = (i) => (!generic && rows[i] ? rows[i].score < 70 : false)
  const activeIdx = scanning ? si : -1

  // narrow layout: a camera follows the scan down the page
  const camY = narrow ? Math.max(0, Math.min(120, (finished ? 120 : scanning ? scanY - 220 : 0))) : 0
  const vb = narrow ? `0 ${camY} 424 424` : '0 0 720 600'

  const page = (
    <g transform={`translate(0 ${(1 - uploadK) * -36})`} opacity={uploadK}>
      <rect x="24" y="20" width="376" height="500" rx="6" fill="#fff" stroke={INK} strokeWidth="2" />
      {SECTIONS.map((s, i) => (
        <g key={i}>
          <rect x="34" y={s.y} width="356" height={s.h} rx="3" fill="var(--brand)" fillOpacity={active(i) ? 0.13 : 0} stroke="var(--brand)" strokeOpacity={active(i) ? 0.9 : 0} strokeWidth="1.5" />
          <rect x="28" y={s.y + 4} width="3" height={s.h - 8} fill={warn(i) ? 'var(--brand)' : GREEN} opacity={done(i) ? 0.95 : 0} />
        </g>
      ))}
      {/* contact */}
      <text x="46" y="64" fontSize="22" fontWeight="600" fill={INK}>Jordan Ellis</text>
      <text x="46" y="82" fontSize="12" fill={INK} fillOpacity="0.8">Senior Frontend Engineer</text>
      <text x="46" y="98" fontSize="10" fill={INK} fillOpacity="0.6">jordan.ellis@example.com  ·  +1 415 555 0142  ·  Austin, TX</text>
      {/* summary */}
      <text x="46" y="134" fontSize="9" fontWeight="700" letterSpacing="1.2" fill={INK} fillOpacity="0.55">SUMMARY</text>
      <text x="46" y="151" fontSize="10.5" fill={INK}>Frontend engineer with 7 years building React and</text>
      <text x="46" y="166" fontSize="10.5" fill={INK}>TypeScript apps. Led a team of 5 and cut page load</text>
      <text x="46" y="181" fontSize="10.5" fill={INK}>time by 38% across a product with 2M users.</text>
      {/* experience */}
      <text x="46" y="218" fontSize="9" fontWeight="700" letterSpacing="1.2" fill={INK} fillOpacity="0.55">EXPERIENCE</text>
      <text x="46" y="235" fontSize="11" fontWeight="600" fill={INK}>Senior Frontend Engineer, Northwind Labs</text>
      <text x="380" y="235" fontSize="10" textAnchor="end" fill={INK} fillOpacity="0.6">2021 – Present</text>
      <text x="46" y="251" fontSize="10.5" fill={INK}>•  Led React 18 migration, cutting load time by 38%</text>
      <text x="46" y="266" fontSize="10.5" fill={INK}>•  Mentored 5 engineers and shipped 14 releases</text>
      <text x="46" y="281" fontSize="10.5" fill={INK}>•  Built a design system used by 9 product teams</text>
      <text x="46" y="301" fontSize="11" fontWeight="600" fill={INK}>Frontend Developer, Brightside Apps</text>
      <text x="380" y="301" fontSize="10" textAnchor="end" fill={INK} fillOpacity="0.6">2018 – 2021</text>
      <text x="46" y="317" fontSize="10.5" fill={INK}>•  Raised checkout conversion 12% through A/B tests</text>
      {/* skills */}
      <text x="46" y="352" fontSize="9" fontWeight="700" letterSpacing="1.2" fill={INK} fillOpacity="0.55">SKILLS</text>
      {PILLS.map((row, r) => {
        let x = 46
        return row.map(([w, ok], k) => {
          const width = w.length * 5.8 + 16
          const px = x; x += width + 6
          const on = finished || (phase !== 'uploaded' && t >= SCAN_START + 3 * SLOT + 0.1 + (r * 6 + k) * 0.07)
          const hit = on
          return (
            <g key={w} transform={`translate(${px} ${360 + r * 22})`}>
              <rect width={width} height="17" rx="8.5" fill={hit ? (ok ? GREEN : 'var(--brand)') : 'none'} fillOpacity="0.14" stroke={hit ? (ok ? GREEN : 'var(--brand)') : INK} strokeOpacity={hit ? 1 : 0.2} strokeWidth="1.2" strokeDasharray={hit && !ok ? '3 2' : undefined} />
              <text x={width / 2} y="12" textAnchor="middle" fontSize="10" fill={INK}>{w}</text>
            </g>
          )
        })
      })}
      {/* education */}
      <text x="46" y="428" fontSize="9" fontWeight="700" letterSpacing="1.2" fill={INK} fillOpacity="0.55">EDUCATION</text>
      <text x="46" y="444" fontSize="10.5" fill={INK}>B.S. Computer Science, University of Texas at Austin</text>
      <text x="380" y="428" fontSize="10" textAnchor="end" fill={INK} fillOpacity="0.6">2014 – 2018</text>
      {/* projects */}
      <text x="46" y="480" fontSize="9" fontWeight="700" letterSpacing="1.2" fill={INK} fillOpacity="0.55">PROJECTS</text>
      <text x="46" y="496" fontSize="10.5" fill={INK}>react-a11y-kit, open-source library with 1.2k GitHub stars</text>
      {scanning && (
        <g>
          <rect x="26" y={scanY - 26} width="372" height="26" fill="var(--brand)" fillOpacity="0.16" />
          <rect x="26" y={scanY - 1} width="372" height="2.5" fill="var(--brand)" />
        </g>
      )}
    </g>
  )

  const fileBar = (
    <g opacity={uploadK}>
      <rect x="24" y="536" width="376" height="48" rx="6" fill="#fff" stroke={INK} strokeWidth="1.5" />
      <text x="40" y="557" fontSize="12.5" fontWeight="600" fill={INK}>{file.name}</text>
      <text x="40" y="574" fontSize="10.5" fill={INK} fillOpacity="0.6">{progress >= 1 ? `${file.size ? `${file.size}  ·  ` : ''}Uploaded` : `${file.size ? `${file.size}  ·  ` : ''}Uploading ${Math.round(progress * 100)}%`}</text>
      <rect x="260" y="563" width="124" height="6" rx="3" fill={INK} fillOpacity="0.12" />
      <rect x="260" y="563" width={124 * progress} height="6" rx="3" fill="var(--brand)" />
    </g>
  )

  const R = 40, C = 2 * Math.PI * R
  const side = (
    <g opacity={uploadK}>
      <g transform="translate(468 70)">
        <circle r={R} fill="none" stroke={INK} strokeOpacity="0.12" strokeWidth="9" />
        <circle r={R} fill="none" stroke="var(--brand)" strokeWidth="9" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - score / 100)} transform="rotate(-90)" />
        <text y="9" textAnchor="middle" fontSize="28" fontWeight="600" fill={INK}>{showScore ? score : '--'}</text>
      </g>
      <text x="530" y="54" fontSize="10" fontWeight="700" letterSpacing="1.2" fill={INK} fillOpacity="0.55">ATS SCORE</text>
      <text x="530" y="80" fontSize="24" fontWeight="600" fill={INK}>{showScore && score >= target ? grade : phase === 'scanning' || scanning ? 'Analysing' : showScore ? '...' : 'Ready'}</text>
      <text x="530" y="98" fontSize="10.5" fill={INK} fillOpacity="0.6">{finished && !generic ? `${rows.filter((_, i) => !warn(i)).length} of ${rows.length} sections pass` : scanning ? `Section ${si + 1} of 6` : 'Waiting to scan'}</text>
      {rows.map((r, i) => {
        const on = rowOn(i)
        const y = 134 + i * 58
        return (
          <g key={`${r.label}${i}`} transform={`translate(${on ? 0 : 14} ${y})`} opacity={on ? 1 : 0}>
            <rect x="424" width="280" height="50" rx="7" fill="#fff" stroke={activeIdx === i ? 'var(--brand)' : INK} strokeWidth={activeIdx === i ? 2 : 1.5} />
            <Tick cx={446} cy={25} warn={warn(i)} />
            <text x="466" y="22" fontSize="13" fontWeight="600" fill={INK}>{String(r.label).slice(0, 18)}</text>
            <text x="466" y="39" fontSize="10.5" fill={INK} fillOpacity="0.65">{real ? `${Math.round(r.score)} / 100` : generic ? 'Scanned' : r.note}</text>
            {!generic && <text x="690" y="30" fontSize="13" fontWeight="600" textAnchor="end" fill={warn(i) ? 'var(--brand)' : GREEN}>{Math.round(r.score)}</text>}
          </g>
        )
      })}
      <g opacity={generic ? 0 : finished || scanning ? 1 : 0.35}>
        <rect x="424" y="488" width="280" height="32" rx="7" fill="var(--brand)" fillOpacity="0.1" stroke="var(--brand)" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="438" y="508" fontSize="11" fill={INK}>{missing.length ? `Missing keywords: ${missing.slice(0, 3).join(', ')}` : real ? 'No missing keywords found' : 'Missing keywords: none yet'}</text>
      </g>
    </g>
  )

  // narrow: one status strip at the bottom of the camera view
  const strip = (() => {
    const i = activeIdx >= 0 ? activeIdx : Math.max(0, Math.min(5, SECTIONS.length - 1))
    const r = rows[i] || rows[0]
    const y = camY + 366
    return (
      <g opacity={uploadK}>
        <rect x="12" y={y} width="400" height="48" rx="7" fill="#fff" stroke={INK} strokeWidth="1.5" />
        {finished || phase === 'scanning' || scanning ? (
          finished ? (
            <>
              <text x="26" y={y + 22} fontSize="12" fontWeight="600" fill={INK}>ATS score {score}  ·  {grade}</text>
              <text x="26" y={y + 38} fontSize="10.5" fill={INK} fillOpacity="0.65">{rows.filter((_, k) => !warn(k)).length} of {rows.length} sections pass</text>
            </>
          ) : (
            <>
              <text x="26" y={y + 22} fontSize="12" fontWeight="600" fill={INK}>{r.label}</text>
              <text x="26" y={y + 38} fontSize="10.5" fill={INK} fillOpacity="0.65">{real ? '' : generic ? 'Scanned' : r.note}</text>
            </>
          )
        ) : (
          <>
            <text x="26" y={y + 22} fontSize="12" fontWeight="600" fill={INK}>{file.name}</text>
            <text x="26" y={y + 38} fontSize="10.5" fill={INK} fillOpacity="0.65">{progress >= 1 ? 'Uploaded' : `Uploading ${Math.round(progress * 100)}%`}</text>
          </>
        )}
        <rect x="300" y={y + 21} width="96" height="6" rx="3" fill={INK} fillOpacity="0.12" />
        <rect x="300" y={y + 21} width={96 * (finished ? 1 : scanning ? clamp01((t - SCAN_START) / (SCAN_END - SCAN_START)) : progress)} height="6" rx="3" fill="var(--brand)" />
      </g>
    )
  })()

  return (
    <div ref={root} aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[#f2f2ef] select-none">
      <svg viewBox={vb} preserveAspectRatio="xMidYMid meet" className="absolute inset-0 size-full" role="presentation" style={{ fontFamily: 'inherit' }}>
        <g opacity={fade}>
          {page}
          {narrow ? strip : <>{fileBar}{side}</>}
        </g>
      </svg>
    </div>
  )
}
