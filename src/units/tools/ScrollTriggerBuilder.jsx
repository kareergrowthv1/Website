// The preview frame is its own scroller; one ScrollTrigger is rebuilt (and fully reverted) per setting change.
import { useRef, useState } from 'react'
import clsx from 'clsx'
import { SelectRow, SliderRow } from '../../components'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { Code, FRAME, Faq, INPUT, ROW, ROW_TEXT, SELECT, STRIP, STRIP_BUTTON, ToolLayout } from './shared'

const opts = (list) => [...list.map((v) => ({ value: v, label: v })), { value: 'custom', label: 'Custom' }]
const STARTS = opts(['top bottom', 'top 80%', 'top center', 'top top'])
const ENDS = opts(['bottom top', 'bottom center', '+=300', '+=100%'])
const ACTIONS = ['play', 'pause', 'resume', 'reset', 'restart', 'complete', 'reverse', 'none']
const SLOTS = ['Enter', 'Leave', 'Enter back', 'Leave back']

const FAQ = [
  ['Is the Practice Hub suitable for campus placements?', "Yes. The content is curated for campus hiring at both product companies and service firms, with DSA, coding, aptitude and reasoning practice organised by difficulty, topic and company."],
  ['Can I practice timed mock tests?', 'Yes. Every section has both an untimed practice mode and a timed mock test mode that closely simulates the actual test-taking environment, so you can build speed.'],
  ['Are solutions explained step by step?', "Yes. Every problem includes a detailed editorial with multiple approaches, time and space complexity analysis and common pitfalls to avoid before your next test."],
]

function Switch({ label, checked, onChange }) {
  return (
    <li className={ROW}>
      <span className="text-body-sm text-foreground/80">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={clsx('group/switch flex h-24 w-44 shrink-0 items-center border transition-colors duration-300 ease-expo-out', checked ? 'border-brand bg-brand' : 'border-foreground/25 hover:border-foreground/45')}
      >
        <span aria-hidden="true" className={clsx('block size-16 transition-transform duration-300 ease-expo-out', checked ? 'translate-x-[22px] bg-background' : 'translate-x-[2px] bg-foreground/70 group-hover/switch:bg-foreground')} />
      </button>
    </li>
  )
}

/** select with a "Custom" option that reveals a text field (applied on Enter or blur) */
function Position({ label, options, setting, placeholder }) {
  const [choice, setChoice, custom, setCustom] = setting
  const [draft, setDraft] = useState(custom)
  return (
    <>
      <li className={ROW_TEXT}>
        <SelectRow className={SELECT} label={label} value={choice} options={options} onChange={setChoice} />
      </li>
      {choice === 'custom' && (
        <li>
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={() => setCustom(draft)}
            onKeyDown={(e) => e.key === 'Enter' && setCustom(draft)}
            aria-label={`Custom ${label.toLowerCase()} position`}
            placeholder={placeholder}
            spellCheck="false"
            className={INPUT}
          />
        </li>
      )}
    </>
  )
}

export function ScrollTriggerBuilderPage() {
  const [startChoice, setStartChoice] = useState('top 80%')
  const [startCustom, setStartCustom] = useState('top 75%')
  const [endChoice, setEndChoice] = useState('bottom top')
  const [endCustom, setEndCustom] = useState('+=50%')
  const [scrub, setScrub] = useState(true)
  const [smoothing, setSmoothing] = useState(0)
  const [actions, setActions] = useState(['play', 'none', 'none', 'reverse'])
  const [pin, setPin] = useState(false)
  const [markers, setMarkers] = useState(true)
  const scroller = useRef(null)
  const section = useRef(null)
  const box = useRef(null)
  const progress = useRef(null)

  const start = startChoice === 'custom' ? startCustom.trim() || 'top 80%' : startChoice
  const end = endChoice === 'custom' ? endCustom.trim() || 'bottom top' : endChoice
  const toggleActions = actions.join(' ')

  useGSAP(
    () => {
      const still = reducedMotion()
      const report = (st) => {
        if (progress.current) progress.current.textContent = `progress ${st.progress.toFixed(2)}`
      }
      const tween = gsap.to(box.current, {
        x: () => section.current.clientWidth - box.current.clientWidth - 48,
        rotation: 180,
        ease: scrub ? 'none' : 'power2.out',
        duration: still ? 0.01 : 0.8,
        scrollTrigger: {
          trigger: section.current,
          scroller: scroller.current,
          start,
          end,
          markers,
          pin,
          invalidateOnRefresh: true,
          ...(scrub && !still ? { scrub: smoothing || true } : { toggleActions }),
          onUpdate: report,
          onRefresh: report,
        },
      })
      report(tween.scrollTrigger)
    },
    { dependencies: [start, end, scrub, smoothing, toggleActions, pin, markers], revertOnUpdate: true },
  )

  const code = `motion.to(".box", {
  x: 240,
  rotation: 180,
  ease: "${scrub ? 'none' : 'power2.out'}",
  scroll: {
    trigger: ".section",
    start: "${start}",
    end: "${end}",
${scrub ? `    scrub: ${smoothing || 'true'},\n` : `    toggleActions: "${toggleActions}",\n`}${pin ? '    pin: true,\n' : ''}${markers ? '    markers: true,\n' : ''}  },
});`

  const controls = (
    <>
      <Position label="Start" options={STARTS} setting={[startChoice, setStartChoice, startCustom, setStartCustom]} placeholder='e.g. "top 75%" or "center center"' />
      <Position label="End" options={ENDS} setting={[endChoice, setEndChoice, endCustom, setEndCustom]} placeholder='e.g. "+=50%" or "bottom 20%"' />
      <Switch label="Scrub" checked={scrub} onChange={setScrub} />
      {scrub ? (
        <li className={ROW_TEXT}>
          <SliderRow label="Smoothing" value={smoothing} min={0} max={2} step={0.1} onChange={setSmoothing} format={(v) => `${v.toFixed(1)}s`} />
        </li>
      ) : (
        SLOTS.map((label, i) => (
          <li key={label} className={ROW_TEXT}>
            <SelectRow className={SELECT} label={label} value={actions[i]} options={ACTIONS} onChange={(v) => setActions((a) => a.map((x, j) => (j === i ? v : x)))} />
          </li>
        ))
      )}
      <Switch label="Pin" checked={pin} onChange={setPin} />
      <Switch label="Markers" checked={markers} onChange={setMarkers} />
    </>
  )

  return (
    <>
      <ToolLayout title="Scroll Motion Builder" slug="scrolltrigger-builder" controls={controls} actions={[{ label: 'Copy config', theme: 'light', text: code, message: 'Scroll settings copied.' }]}>
        <div className={FRAME}>
          <div className="relative min-h-320 flex-1 lg:min-h-0">
            <span className="pointer-events-none absolute top-8 left-12 z-20 text-[11px] text-foreground-muted">Scroll this frame</span>
            <span ref={progress} data-progress className="pointer-events-none absolute top-8 right-12 z-20 font-mono text-[11px] text-foreground-muted tabular-nums">progress 0.00</span>
            <div ref={scroller} data-scroller data-lenis-prevent tabIndex={0} aria-label="Scrollable preview" className="absolute inset-0 overflow-y-auto overscroll-contain">
              <div className="relative px-24">
                <div className="flex h-640 items-end pb-24">
                  <span className="text-body-sm text-foreground-muted">Scroll down - the section below is the trigger.</span>
                </div>
                <div ref={section} className="relative flex h-240 items-center border border-dashed border-foreground/20 bg-foreground/3 px-24">
                  <span className="absolute top-8 left-12 text-[11px] text-foreground-muted">.section (trigger)</span>
                  <div ref={box} data-box className="size-48 bg-brand" />
                </div>
                <div className="h-880" />
              </div>
            </div>
          </div>
          <div className={clsx(STRIP, 'justify-between')}>
            <span className="text-body-sm text-foreground-muted">The frame is the page - scroll it to feel the trigger.</span>
            <button type="button" onClick={() => scroller.current.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })} className={STRIP_BUTTON}>
              Scroll to top
            </button>
          </div>
        </div>
        <div className="mt-8">
          <Code filename="scroll-motion.txt" code={code} className="lg:h-full" />
          <p className="mt-8 text-body-sm text-foreground-muted">The copied config targets your page scroll. The preview adds a scroller option internally because the frame above is its own scroll container.</p>
        </div>
      </ToolLayout>
      <Faq items={FAQ} />
    </>
  )
}
