import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { Segmented, SliderRow } from '../../components'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { whenPageReady } from '../../lib/page'
import { scrollToTarget } from '../../lib/scroll'
import { ALL_EASES, DIRECTIONS, FAMILIES, HOUSE, bezierPath, curvePath, easeFn, linearCss, parseBezier, plot } from './eases'
import { Band, Code, FRAME, Faq, INPUT, MainCol, ROW_TEXT, ReplayButton, STRIP, ToolLayout, useReplayKey, useScrubber } from './shared'

const TABS = [
  { value: 'card', label: 'Card' },
  { value: 'menu', label: 'Menu' },
  { value: 'reveal', label: 'Reveal' },
  { value: 'counter', label: 'Counter' },
]

const SNIPPETS = {
  card: (d, e) => `motion.from(".card", {
  y: 48,
  autoAlpha: 0,
  duration: ${d},
  ease: "${e}",
});`,
  menu: (d, e) => `motion.from(".menu", { xPercent: -100, duration: ${d}, ease: "${e}" });
motion.from(".menu a", {
  x: -24,
  autoAlpha: 0,
  stagger: 0.06,
  duration: ${d} * 0.6,
  ease: "${e}",
});`,
  reveal: (d, e) => `// The cover slides off the image - a transform-only reveal
motion.to(".cover", {
  xPercent: 100,
  duration: ${d},
  ease: "${e}",
});`,
  counter: (d, e) => `motion.to(".digits", {
  yPercent: -90,
  duration: ${d},
  ease: "${e}",
});`,
}

const FAQ = [
  ['What makes a KareerGrowth resume ATS-friendly?', "We parse the job description you're applying for, identify the must-have keywords and phrases, and help you naturally weave them into your content while keeping it readable for humans."],
  ['Can I upload my existing resume?', 'Yes. Upload any existing resume and our AI will instantly analyse it, score it against a role of your choice, and suggest targeted improvements.'],
  ['Does it support multiple resume versions?', 'Yes. You can save unlimited versions of your resume tailored to different roles or companies, and switch between them with one click.'],
  ['Is my resume data private?', 'Your resume data is encrypted, never sold to recruiters without your permission, and can be deleted at any time.'],
]

const isEase = (e) => e in HOUSE || ALL_EASES.includes(e)
const Art = () => <div className="absolute inset-0 bg-linear-to-tr from-black/40 to-transparent" />

/** one UI preview playing `ease`; hands its paused timeline to the parent */
function Demo({ id, demo, ease, duration, register, label, primary, compact }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      const d = reducedMotion() ? 0.01 : duration
      const q = gsap.utils.selector(ref)
      const tl = gsap.timeline({ paused: true })
      if (demo === 'card') tl.fromTo(q('[data-card]'), { y: 48, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: d, ease })
      if (demo === 'menu') {
        tl.fromTo(q('[data-menu]'), { xPercent: -100 }, { xPercent: 0, duration: d, ease }, 0)
        tl.fromTo(q('[data-row]'), { x: -24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6 * d, ease, stagger: reducedMotion() ? 0 : 0.06 }, 0.3 * d)
      }
      if (demo === 'reveal') tl.fromTo(q('[data-cover]'), { xPercent: 0 }, { xPercent: 100, duration: d, ease })
      if (demo === 'counter') tl.fromTo(q('[data-digits]'), { yPercent: 0 }, { yPercent: -90, duration: d, ease })
      register(id, tl)
      return () => register(id, null)
    },
    { scope: ref, dependencies: [demo, ease, duration], revertOnUpdate: true },
  )
  const media = clsx('relative w-full overflow-hidden bg-foreground/10', compact ? 'aspect-[16/8]' : 'aspect-[16/10]')

  return (
    <div ref={ref} className="relative flex min-h-240 flex-1 flex-col overflow-hidden lg:min-h-0">
      {label && (
        <span className="absolute bottom-8 left-12 z-10 flex items-center gap-6 border border-foreground/10 bg-background/70 px-8 py-4 text-[10px] text-foreground-muted">
          <span aria-hidden="true" className={clsx('size-6', primary ? 'bg-brand' : 'bg-foreground/40')} />
          {label}
        </span>
      )}
      {demo === 'card' && (
        <div className="flex flex-1 items-center justify-center px-24">
          <div data-card className={clsx('w-full border border-foreground/10 bg-foreground/5', compact ? 'max-w-200 p-8' : 'max-w-280 p-12')}>
            <div className={media}>
              <Art />
            </div>
            <div className="mt-10 flex items-center justify-between gap-12">
              <span className={compact ? 'text-body-sm' : 'text-body'}>Mock Interview</span>
              <span className="text-[11px] text-foreground-muted">interviews</span>
            </div>
          </div>
        </div>
      )}
      {demo === 'menu' && (
        <div className="relative flex-1 overflow-hidden">
          <div data-menu className={clsx('absolute inset-y-0 left-0 flex w-[45%] flex-col justify-center gap-2 border-r border-foreground/10 bg-background', compact ? 'px-16' : 'max-w-240 px-20')}>
            {['Jobs', 'Resume', 'Tracker'].map((item, i) => (
              <span key={item} data-row className="flex items-baseline gap-10 py-4">
                <span className="text-[10px] text-foreground-muted">0{i + 1}</span>
                <span className={clsx('font-medium', compact ? 'text-body' : 'text-h5')}>{item}</span>
              </span>
            ))}
          </div>
        </div>
      )}
      {demo === 'reveal' && (
        <div className="flex flex-1 items-center justify-center px-24">
          <div className={clsx('relative w-full overflow-hidden', compact ? 'max-w-200' : 'max-w-280')}>
            <div className={media}>
              <Art />
            </div>
            <div data-cover className="absolute inset-0 bg-background" />
          </div>
        </div>
      )}
      {demo === 'counter' && (
        <div className="flex flex-1 items-center justify-center px-24">
          <div className={clsx('flex items-baseline gap-4 font-medium', compact ? 'text-h4' : 'text-h2')}>
            <span className="block h-[1em] overflow-hidden leading-none">
              <span data-digits className="block">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <span key={n} className="block leading-none">{n}</span>
                ))}
              </span>
            </span>
            <span className={compact ? 'text-body-sm' : 'text-body'}>%</span>
          </div>
        </div>
      )}
    </div>
  )
}

/** faint grid, diagonal and frame behind every curve */
function PlotGrid() {
  const line = { stroke: 'currentColor', vectorEffect: 'non-scaling-stroke' }
  return (
    <>
      {[37, 50, 63].map((n) => (
        <g key={n} strokeOpacity="0.06">
          <line x1={n} y1="24" x2={n} y2="76" {...line} />
          <line x1="24" y1={n} x2="76" y2={n} {...line} />
        </g>
      ))}
      <line x1="24" y1="76" x2="76" y2="24" strokeOpacity="0.1" {...line} />
      <rect x="24" y="24" width="52" height="52" fill="none" strokeOpacity="0.15" {...line} />
    </>
  )
}

export function EaseVisualizerPage() {
  const [ease, setEase] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('ease')
    return q && isEase(q) ? q : 'expo.out'
  })
  const [hovered, setHovered] = useState(null)
  const [direction, setDirection] = useState(() => DIRECTIONS.find((d) => d.value === ease.split('.')[1])?.value ?? 'out')
  const [compare, setCompare] = useState(null)
  const [picking, setPicking] = useState(false)
  const [duration, setDuration] = useState(0.8)
  const [demo, setDemo] = useState('card')
  const [bezierText, setBezierText] = useState('cubic-bezier(0.3, 0.9, 0.1, 1)')
  const dot = useRef(null)
  const readout = useRef(null)
  const timelines = useRef({})

  const active = hovered ?? ease
  const comparing = !!compare && compare !== active
  const bezier = parseBezier(bezierText)

  const register = (id, tl) => {
    timelines.current[id] = tl
  }
  const scrubber = useScrubber({
    onFrame: (t) => {
      const v = easeFn(active)(t)
      const { x, y } = plot(t, v)
      dot.current?.setAttribute('x', (x - 0.8).toFixed(2))
      dot.current?.setAttribute('y', (y - 0.8).toFixed(2))
      if (readout.current) readout.current.textContent = `t ${t.toFixed(2)}  v ${v.toFixed(2)}`
    },
    onSeek: (p) => Object.values(timelines.current).forEach((tl) => tl?.pause().progress(p)),
  })
  const replay = () => {
    Object.values(timelines.current).forEach((tl) => tl?.restart())
    scrubber.play(reducedMotion() ? 0.01 : duration)
  }
  useReplayKey(replay)
  // child timelines are rebuilt before this runs; the first play waits for the page cover
  useEffect(() => whenPageReady(replay), [active, compare, duration, demo])

  useEffect(() => {
    const url = new URL(window.location.href)
    url.searchParams.set('ease', ease)
    window.history.replaceState(window.history.state, '', url)
  }, [ease])

  const pick = (value) => {
    setHovered(null)
    if (!picking) return setEase(value)
    setCompare(value === ease ? null : value)
    setPicking(false)
  }
  const changeDirection = (next) => {
    setDirection(next)
    const family = ease.split('.')[0]
    if (FAMILIES.includes(family)) setEase(`${family}.${next}`)
  }

  const snippet = SNIPPETS[demo](duration, active)
  const js = active in HOUSE ? `defineEase("${active}", "${HOUSE[active].path}");\n\n${snippet}` : snippet
  const css = `transition: transform ${duration}s ${linearCss(active)};`
  const customJs = bezier
    ? `defineEase("custom", "M0,0 C${bezier[0]},${bezier[1]} ${bezier[2]},${bezier[3]} 1,1");

motion.to(".box", { x: 240, duration: ${duration}, ease: "custom" });`
    : '// Paste a valid cubic-bezier(x1, y1, x2, y2) above'

  const list = [
    ...Object.entries(HOUSE).map(([value, h]) => ({ value, label: h.label, tag: 'Custom' })),
    { value: 'linear', label: 'linear' },
    ...FAMILIES.map((f) => ({ value: `${f}.${direction}`, label: f })),
  ]
  const slot = 'flex h-36 min-w-0 flex-1 items-center gap-8 border text-body-sm'

  const controls = (
    <>
      <li className="flex flex-col gap-8 border border-foreground/8 bg-foreground/4 p-8">
        <div className="flex gap-8">
          <div className={clsx(slot, 'border-foreground/10 bg-background/40 px-10')}>
            <span aria-hidden="true" className="size-6 shrink-0 bg-brand" />
            <span className="truncate">{ease}</span>
          </div>
          {compare && !picking ? (
            <div className={clsx(slot, 'border-foreground/10 bg-background/40 pl-10')}>
              <span aria-hidden="true" className="size-6 shrink-0 bg-foreground/40" />
              <button type="button" onClick={() => setPicking(true)} aria-label={`Change comparison ease (currently ${compare})`} className="min-w-0 flex-1 truncate text-left">
                {compare}
              </button>
              <button type="button" onClick={() => setCompare(null)} aria-label="Remove comparison" className="h-full w-28 shrink-0 text-foreground-muted transition-colors hover:text-foreground">
                ×
              </button>
            </div>
          ) : (
            <button type="button" aria-pressed={picking} onClick={() => setPicking((p) => !p)} className={clsx(slot, 'px-10 transition-colors duration-300 ease-expo-out', picking ? 'border-foreground/60 text-foreground' : 'border-dashed border-foreground/20 text-foreground-muted hover:border-foreground/40 hover:text-foreground')}>
              <span aria-hidden="true" className="size-6 shrink-0 border border-foreground/40" />
              <span className="truncate">{picking ? 'Pick from the list' : 'Compare'}</span>
            </button>
          )}
        </div>
        <Segmented label="Ease direction" options={DIRECTIONS} value={direction} onChange={changeDirection} className="w-full [&>button]:flex-1 [&>button]:justify-center" />
        <ul onMouseLeave={() => setHovered(null)} onBlur={() => setHovered(null)} data-lenis-prevent className="flex max-h-[234px] flex-col overflow-y-auto">
          {list.map((e) => (
            <li key={e.value}>
              <button
                type="button"
                aria-pressed={e.value === ease}
                onMouseEnter={() => setHovered(e.value)}
                onFocus={() => setHovered(e.value)}
                onClick={() => pick(e.value)}
                className={clsx('flex h-36 w-full items-center gap-12 px-12 text-left text-body-sm transition-colors duration-300 ease-expo-out', e.value === ease ? 'bg-foreground/8 text-foreground' : 'text-foreground/70 hover:bg-foreground/6 hover:text-foreground')}
              >
                <svg viewBox="0 0 100 100" aria-hidden="true" className="size-28 shrink-0">
                  <path d={curvePath(e.value, 32)} fill="none" stroke="currentColor" strokeWidth="5" />
                </svg>
                <span className="truncate">
                  {e.label}
                  {e.tag && <span className="text-foreground-muted"> · {e.tag}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="px-12 pb-4 text-[11px] text-foreground-muted">{picking ? 'Pick the second ease from the list' : 'Hover previews · click picks'}</p>
      </li>
      <li className={ROW_TEXT}>
        <SliderRow label="Duration" value={duration} min={0.2} max={2} step={0.05} onChange={setDuration} format={(v) => `${v.toFixed(2)}s`} />
      </li>
    </>
  )

  return (
    <>
      <ToolLayout
        title="Ease Visualizer"
        slug="ease-visualizer"
        controls={controls}
        actions={[
          { label: 'Copy settings', theme: 'light', text: js, message: 'Settings copied.' },
          { label: 'Copy CSS linear()', theme: 'surface', text: css, message: 'CSS linear() copied.' },
        ]}
      >
        <div className={FRAME}>
          <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
            <div className="relative flex w-full flex-col border-b border-foreground/10 lg:w-[44%] lg:shrink-0 lg:border-r lg:border-b-0">
              <span className="absolute top-8 left-12 z-10 text-[11px] text-foreground-muted">{active}</span>
              <span ref={readout} className="absolute top-8 right-12 z-10 font-mono text-[11px] whitespace-pre text-foreground-muted tabular-nums" />
              <div className="min-h-240 flex-1 p-16 lg:relative lg:min-h-0">
                <svg viewBox="0 0 100 100" aria-hidden="true" className="aspect-square w-full lg:absolute lg:inset-16 lg:aspect-auto lg:h-[calc(100%-32px)] lg:w-[calc(100%-32px)]">
                  <PlotGrid />
                  {comparing && <path d={curvePath(compare)} fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.4" />}
                  <path data-curve d={curvePath(active)} fill="none" className="stroke-brand" strokeWidth="0.45" />
                  <rect ref={dot} x="75.2" y="23.2" width="1.6" height="1.6" className="fill-brand" />
                </svg>
              </div>
            </div>
            <div className="relative flex min-w-0 flex-1 flex-col">
              <span className="absolute top-8 left-12 z-10 text-[11px] text-foreground-muted">UI preview</span>
              <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
                <Demo id="a" demo={demo} ease={active} duration={duration} register={register} label={comparing ? active : null} primary compact={comparing} />
                {comparing && (
                  <>
                    <div className="h-px shrink-0 bg-foreground/10 sm:h-auto sm:w-px" />
                    <Demo id="b" demo={demo} ease={compare} duration={duration} register={register} label={compare} compact />
                  </>
                )}
              </div>
            </div>
          </div>
          <div className={STRIP}>
            <ReplayButton onClick={replay} />
            {scrubber.bar}
            <Segmented label="Preview" options={TABS} value={demo} onChange={setDemo} />
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-24 xl:grid-cols-2">
          <Code filename="motion.txt" code={js} />
          <Code filename="styles.css" code={css} />
        </div>
      </ToolLayout>

      <Band className="pb-64 lg:pb-96">
        <MainCol className="border-t border-foreground/10 pt-48">
          <h2 className="text-h4">cubic-bezier to path</h2>
          <p className="mt-8 max-w-[56ch] text-body-sm text-foreground-reading">Paste a CSS cubic-bezier() and get the same curve written as an SVG path, with the same control points, so nothing is approximated.</p>
          <div className="mt-24 grid grid-cols-1 gap-24 xl:grid-cols-2">
            <div className="min-w-0">
              <input type="text" value={bezierText} onChange={(e) => setBezierText(e.target.value)} aria-label="CSS cubic-bezier input" spellCheck="false" className={INPUT} />
              {bezier && (
                <svg viewBox="0 0 100 100" aria-hidden="true" className="mt-16 aspect-square w-full max-w-240">
                  <PlotGrid />
                  <path d={bezierPath(bezier)} fill="none" className="stroke-brand" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
              )}
            </div>
            <Code filename="custom-ease.js" code={customJs} />
          </div>
        </MainCol>
      </Band>

      <Band className="pb-64 lg:pb-96">
        <MainCol className="border-t border-foreground/10 pt-48">
          <h2 className="text-h4">Every ease at a glance</h2>
          <ul className="mt-24 grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4">
            {ALL_EASES.map((e) => (
              <li key={e}>
                <button
                  type="button"
                  aria-pressed={e === ease}
                  onClick={() => {
                    setEase(e)
                    if (e.includes('.')) setDirection(e.split('.')[1])
                    scrollToTarget(0)
                  }}
                  className={clsx('flex w-full flex-col gap-6 border p-12 text-left transition-colors duration-300 ease-expo-out', e === ease ? 'border-brand/60 bg-foreground/6' : 'border-foreground/8 bg-foreground/4 hover:border-foreground/25')}
                >
                  <svg viewBox="0 0 100 100" aria-hidden="true" className={clsx('aspect-square w-full', e === ease ? 'text-brand' : 'text-foreground/50')}>
                    <path d={curvePath(e, 48)} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <span className="text-body-sm text-foreground/80">{e}</span>
                </button>
              </li>
            ))}
          </ul>
        </MainCol>
      </Band>
      <Faq items={FAQ} />
    </>
  )
}
