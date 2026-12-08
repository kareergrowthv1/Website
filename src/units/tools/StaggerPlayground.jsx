import { useEffect, useRef, useState } from 'react'
import { SelectRow, SliderRow } from '../../components'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { whenPageReady } from '../../lib/page'
import { EasePicker } from './EasePicker'
import { Code, FRAME, Faq, ROW, ROW_TEXT, SELECT, ReplayButton, STRIP, ToolLayout, useReplayKey, useScrubber } from './shared'

const FROM = ['start', 'center', 'end', 'edges', 'random'].map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1) }))

const FAQ = [
  ['How realistic are the AI mock interviews?', 'The AI asks follow-up questions, probes deeper on weak answers, and evaluates both content and delivery just like a real interviewer would.'],
  ['Can I practice for a specific company or role?', "Yes. You can specify the role, industry and target company, and the AI tailors the question set, difficulty level and evaluation criteria to match what you are preparing for."],
  ['Will I get a report after each session?', 'Yes. You receive a full performance report with round-by-round scores, improvement areas and sample ideal answers.'],
]

export function StaggerPlaygroundPage() {
  const [each, setEach] = useState(0.05)
  const [from, setFrom] = useState('center')
  const [ease, setEase] = useState('expo.out')
  const [duration, setDuration] = useState(0.6)
  const grid = useRef(null)
  const timeline = useRef(null)

  useGSAP(
    () => {
      const still = reducedMotion()
      timeline.current = gsap.timeline({ paused: true }).fromTo(
        grid.current.children,
        { scale: 0.3, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: still ? 0.01 : duration, ease, stagger: { each: still ? 0 : each, grid: [5, 8], from: from === 'start' ? 0 : from } },
      )
    },
    { dependencies: [each, from, ease, duration], revertOnUpdate: true },
  )

  const scrubber = useScrubber({ onSeek: (p) => timeline.current.pause().progress(p) })
  const replay = () => {
    timeline.current.restart()
    scrubber.play(timeline.current.duration())
  }
  useReplayKey(replay)
  useEffect(() => whenPageReady(replay), [each, from, ease, duration])

  const code = `motion.to(".item", {
  scale: 1,
  autoAlpha: 1,
  duration: ${duration},
  ease: "${ease}",
  stagger: {
    each: ${each},
    grid: [5, 8],
    from: ${from === 'start' ? 0 : `"${from}"`},
  },
});`

  const seconds = (v) => `${v.toFixed(2)}s`
  const controls = (
    <>
      <li className={ROW_TEXT}>
        <SliderRow label="Each" value={each} min={0.01} max={0.3} step={0.01} onChange={setEach} format={seconds} />
      </li>
      <li className={ROW_TEXT}>
        <SelectRow className={SELECT} label="From" value={from} options={FROM} onChange={setFrom} />
      </li>
      <li className={ROW}>
        <span className="text-body-sm text-foreground/80">Ease</span>
        <EasePicker value={ease} onChange={setEase} className="w-[55%] shrink-0" />
      </li>
      <li className={ROW_TEXT}>
        <SliderRow label="Duration" value={duration} min={0.2} max={2} step={0.05} onChange={setDuration} format={seconds} />
      </li>
    </>
  )

  return (
    <>
      <ToolLayout title="Stagger Playground" slug="stagger-playground" controls={controls} actions={[{ label: 'Copy settings', theme: 'light', text: code, message: 'Settings copied.' }]}>
        <div className={FRAME}>
          <div className="relative flex min-h-320 flex-1 items-center justify-center p-24 lg:min-h-0">
            <span className="absolute top-8 left-12 text-[11px] text-foreground-muted">8 x 5 grid</span>
            <div ref={grid} data-grid className="grid w-full max-w-480 grid-cols-8 gap-8">
              {Array.from({ length: 40 }, (_, i) => (
                <div key={i} className="aspect-square w-full bg-brand" />
              ))}
            </div>
          </div>
          <div className={STRIP}>
            <ReplayButton onClick={replay} />
            {scrubber.bar}
          </div>
        </div>
        <div className="mt-8">
          <Code filename="motion.txt" code={code} />
        </div>
      </ToolLayout>
      <Faq items={FAQ} />
    </>
  )
}
