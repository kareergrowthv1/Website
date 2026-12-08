import { useState } from 'react'
import { CaretDown } from '@phosphor-icons/react'
import { ArrowLink, BrandLogo, Button, Container, HeadingWipe, LineReveal, Section, Select, SliderRow } from '../../components'
import { gsap } from '../../lib/gsap'
import { ArcSlider } from './ArcSlider'

const EASES = [
  { value: 'elastic.out(1, 0.5)', label: 'Elastic out(1, 0' },
  { value: 'power3.out', label: 'Power3 out' },
  { value: 'expo.out', label: 'Expo out' },
  { value: 'back.out(1.7)', label: 'Back out(1.7)' },
  { value: 'power2.inOut', label: 'Power2 in-out' },
  { value: 'none', label: 'Linear' },
]

function EaseIcon({ ease }) {
  // the original's thumbnail draws a looser elastic (period 0.8) than the one the slider runs
  const f = gsap.parseEase(ease.startsWith('elastic') ? 'elastic.out(1, 0.8)' : ease)
  const values = Array.from({ length: 49 }, (_, i) => f(i / 48))
  // fit the curve's own range (overshoot included) to the box
  const min = Math.min(0, ...values)
  const max = Math.max(1, ...values)
  const d = values.map((v, i) => `${i ? 'L' : 'M'}${(3 + (i * 38) / 48).toFixed(1)} ${(23 - ((v - min) / (max - min)) * 20).toFixed(1)}`).join('')
  return (
    <svg viewBox="0 0 44 26" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="pointer-events-none absolute top-6 left-11 h-16 w-28 text-foreground-muted">
      <path d={d} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** the shared SelectRow with a custom caret and room for an icon */
function PickRow({ label, icon, className, ...props }) {
  return (
    <div className="flex h-40 items-center justify-between gap-12 border border-foreground/8 bg-foreground/4 pr-6 pl-12 text-[14px]">
      <span>{label}</span>
      <span className="relative flex max-w-[55%] shrink-0">
        {icon}
        <Select label={label} className={`max-w-full appearance-none truncate ${className}`} {...props} />
        <CaretDown weight="fill" size={10} aria-hidden="true" className="pointer-events-none absolute top-9 right-12 text-foreground-muted" />
      </span>
    </div>
  )
}

export function TryItSection() {
  const [s, set] = useState({ movement: 'snap', duration: 0.6, ease: EASES[0].value, curve: 5, autoplay: 0, mobileCurve: 9 })
  const on = (key) => (v) => set((prev) => ({ ...prev, [key]: v }))
  const fixed1 = (v) => v.toFixed(1)

  return (
    <Section className="overflow-x-clip py-64 lg:pt-192 lg:pb-96">
      <Container className="grid grid-cols-12 gap-x-24 gap-y-32 lg:gap-y-24">
        <div className="relative col-span-12 aspect-square sm:aspect-[16/10] lg:col-span-8 lg:row-span-3 lg:aspect-auto">
          <ArcSlider {...s} className="absolute inset-0" />
        </div>

        <div className="col-span-12 flex flex-col items-start gap-12 lg:col-span-4 lg:p-32">
          <HeadingWipe text="See it before you sign up." className="text-h3" />
          <LineReveal className="text-body text-foreground-muted">A preview of KareerGrowth features. Drag the cards, then change how they move around.</LineReveal>
          <ArrowLink inline href="/animations/circular-slider" className="text-body-sm">Open the feature</ArrowLink>
        </div>

        <div className="col-span-12 flex flex-col gap-12 lg:col-span-4 lg:p-32">
          <p className="text-h5">Customize</p>
          <div className="flex flex-col gap-8 text-foreground/80">
            <PickRow label="Movement" value={s.movement} options={['snap', 'free']} onChange={on('movement')} className="w-71 pr-28" />
            <SliderRow label="Duration" value={s.duration} min={0.3} max={1.4} step={0.1} format={fixed1} onChange={on('duration')} />
            <PickRow label="Ease" value={s.ease} options={EASES} onChange={on('ease')} icon={<EaseIcon ease={s.ease} />} className="w-197 pr-28 pl-46" />
            <SliderRow label="Curve" value={s.curve} min={1} max={12} step={0.5} format={fixed1} onChange={on('curve')} />
            <SliderRow label="Autoplay" value={s.autoplay} min={0} max={12000} step={500} format={(v) => v / 1000} onChange={on('autoplay')} />
            <SliderRow label="Curve on mobile" value={s.mobileCurve} min={3} max={12} step={0.5} format={fixed1} onChange={on('mobileCurve')} />
          </div>
        </div>

        <div className="col-span-12 flex flex-col items-start justify-between gap-16 sm:flex-row sm:items-center lg:col-span-4 lg:p-32">
          <div className="flex items-center gap-12">
            <p className="text-body-sm whitespace-nowrap text-foreground-muted">Available for</p>
            <span className="flex items-center gap-12">
              {[['html5', 'Candidates'], ['react', 'Recruiters'], ['vue', 'Colleges']].map(([name, title]) => (
                <span key={name} className="flex size-20 items-center justify-center">
                  <BrandLogo name={name} title={title} className="h-15" />
                </span>
              ))}
            </span>
          </div>
          <Button href="/animations" size="sm">See all features</Button>
        </div>
      </Container>
    </Section>
  )
}
