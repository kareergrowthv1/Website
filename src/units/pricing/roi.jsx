import { useState } from 'react'
import { FadeUp, HeadingWipe, NumberRoller, Section } from '../../components'

const OURS = 240 // bar height only, never shown: prices are not confirmed

/** label above the track, value at its right (the shared SliderRow puts the label inside) */
function Slider({ label, value, min, max, step, unit, onChange }) {
  const f = (value - min) / (max - min)
  return (
    <div className="flex flex-col gap-8">
      <span aria-hidden="true" className="text-body-sm text-foreground-muted">{label}</span>
      <div className="group relative h-40 overflow-hidden border border-foreground/8 bg-foreground/4 transition-colors duration-300 ease-expo-out select-none hover:bg-foreground/5.5 has-focus-visible:border-foreground/40">
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <span key={i} aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/12" style={{ left: `${i * 12.5}%` }} />
        ))}
        <span aria-hidden="true" className="absolute inset-x-0 inset-y-2 origin-left bg-foreground/7 transition-transform duration-300 ease-power3-out" style={{ transform: `scaleX(${f})` }} />
        <span aria-hidden="true" className="absolute top-12 -ml-2 h-14 w-4 bg-foreground/50 transition-[left,background-color] duration-300 ease-power3-out group-hover:bg-foreground/70 group-active:bg-foreground" style={{ left: `${f * 100}%` }} />
        <span className="pointer-events-none absolute inset-y-0 right-12 flex items-center text-body-sm">
          <NumberRoller value={value} duration={0.4} stagger={0} />
          {unit}
        </span>
        <input type="range" aria-label={label} min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
      </div>
    </div>
  )
}

function Bar({ share, value, label, color, valueClassName }) {
  return (
    <div className="flex flex-col gap-16">
      <div className="h-200">
        <div className={`h-full w-full origin-bottom transition-transform duration-500 ease-power3-out ${color}`} style={{ transform: `scaleY(${share})` }} />
      </div>
      <div className="flex flex-col gap-4">
        <span className={`text-h3 ${valueClassName || ''}`}>
          <NumberRoller value={value} duration={0.5} stagger={0} />
        </span>
        <p className="text-body-sm text-foreground-muted">{label}</p>
      </div>
    </div>
  )
}

export function Roi() {
  const [rate, setRate] = useState(80)
  const [hours, setHours] = useState(8)
  const yours = rate * hours
  const max = Math.max(yours, OURS)

  return (
    <Section theme="light" className="pb-96 lg:pb-160">
      <div className="wrap grid grid-cols-12 items-end gap-y-48 lg:gap-x-24">
        <div className="col-span-12 flex flex-col gap-48 lg:col-span-5">
          <div className="flex flex-col gap-16">
            <HeadingWipe text={'One role takes\n-- days to screen. All\nfeatures: -- a year.'} className="max-w-[22ch] text-h2" />
            <FadeUp as="p" className="text-body-lg text-foreground-muted">
              Time saved with KareerGrowth: -- hours (to be confirmed).
            </FadeUp>
          </div>
          <FadeUp className="flex flex-col gap-12">
            <Slider label="Your hourly rate" value={rate} min={30} max={200} step={5} unit="/h" onChange={setRate} />
            <Slider label="Hours to screen one role" value={hours} min={2} max={24} step={1} unit="h" onChange={setHours} />
          </FadeUp>
        </div>
        <FadeUp delay={0.15} className="col-span-12 grid grid-cols-2 gap-24 border border-border p-24 lg:col-span-6 lg:col-start-7 lg:gap-32 lg:p-32">
          <Bar share={yours / max} value="--" label="One role, screened by you" color="bg-foreground" />
          <Bar share={OURS / max} value="--" label="A year of KareerGrowth" color="bg-brand" valueClassName="text-brand" />
        </FadeUp>
      </div>
    </Section>
  )
}
