// Lesson playgrounds. Our own implementations of the widgets seen on the live lessons.
import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { ArrowCounterClockwiseIcon } from '@phosphor-icons/react'
import { CustomBounce } from 'gsap/CustomBounce'
import { CustomWiggle } from 'gsap/CustomWiggle'
import { EasePack } from 'gsap/EasePack'
import { gsap, SplitText } from '../../lib/gsap'
import { reducedMotion, useInView } from '../../lib/motion'
import { Figure, along } from './Figure'

gsap.registerPlugin(CustomBounce, CustomWiggle, EasePack)

const EASES = ['"expo.out"', '"none"', '"power2.out"', '"power3.inOut"', '"back.out(2)"', '"elastic.out(1, 0.35)"', '"steps(6)"']
const DURATIONS = ['0.5', '1', '1.2', '1.5']
const optionsFor = (key, value) => {
  const list = value.startsWith('"<') ? ['"<0.3"', '"<"', '">"', '"-=0.2"', '"+=0.3"']
    : value.startsWith('"') ? EASES
    : key === 'duration' ? DURATIONS
    : key === 'stagger' ? ['0.04', '0.08', '0.16', '0.3']
    : key === 'repeat' ? ['1', '2', '3']
    : key === 'repeatDelay' ? ['0', '0.3', '0.8']
    : key === 'timeScale' ? ['0.5', '1', '2', '4']
    : DURATIONS
  return list.includes(value) ? list : [value, ...list]
}

/** header figure with a tween snippet whose underlined values can be changed */
export function Picker({ lines, name }) {
  const [values, setValues] = useState(() => lines.flatMap((l) => l.filter((s) => s.v !== undefined).map((s) => s.v)))
  const [open, setOpen] = useState(null)
  const [run, setRun] = useState(0)
  const box = useRef(null)

  const rows = lines.map((l) => ({ l, key: /(\w+)[:(]\s*$/.exec(typeof l[0] === 'string' ? l[0] : '')?.[1] }))
  let n = 0

  useEffect(() => {
    if (!run || reducedMotion()) return
    const code = box.current.querySelector('pre').textContent
    const num = (re, d) => Number(re.exec(code)?.[1] ?? d)
    const tween = gsap.fromTo(
      box.current.querySelectorAll('[data-accent]'),
      { x: 0, y: 0 },
      {
        ...(code.includes('y: -34') ? { y: -34 } : along(150)),
        duration: num(/duration: ([\d.]+)/, num(/delayedCall\(([\d.]+)/, 0.8)),
        delay: code.includes('delayedCall') ? num(/delayedCall\(([\d.]+)/, 0) : 0,
        ease: /ease: "([^"]+)"/.exec(code)?.[1] ?? 'power2.out',
        stagger: num(/stagger: ([\d.]+)/, 0),
        repeat: num(/repeat: (\d+)/, code.includes('yoyo') ? 1 : 0),
        repeatDelay: num(/repeatDelay: ([\d.]+)/, 0),
        yoyo: code.includes('yoyo'),
      },
    )
    tween.timeScale(num(/timeScale\(([\d.]+)/, 1))
    return () => tween.revert()
  }, [run])

  return (
    <div ref={box} className="border border-foreground/10">
      <button type="button" aria-label="Replay" onClick={() => setRun(run + 1)} onPointerEnter={() => setRun(run + 1)} className="flex h-200 w-full items-center justify-center px-24 py-20 lg:h-220">
        <span className="block h-full w-full max-w-420">
          <Figure name={name} hover={false} />
        </span>
      </button>
      <div className="border-t border-foreground/10 bg-foreground/3 px-16 py-14">
        <p className="mb-8 text-accent-xs text-foreground-muted">Pick an underlined value to change it</p>
        <pre className="m-0 font-mono text-[12.5px] leading-[1.75] whitespace-pre-wrap text-foreground-reading">
          {rows.map(({ l, key }, i) => (
            <div key={i}>
              {l.map((s, j) => {
                if (s.v === undefined) return <span key={j}>{s}</span>
                const index = n++
                return (
                  <span key={j} className="relative inline-block" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)} onKeyDown={(e) => e.key === 'Escape' && setOpen(null)}>
                    <button type="button" aria-haspopup="listbox" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)} className="text-brand underline decoration-brand/50 decoration-dotted underline-offset-4 hover:decoration-brand">
                      {values[index]}
                    </button>
                    {open === index && (
                      <span role="listbox" className="absolute top-full left-0 z-20 flex min-w-120 flex-col border border-foreground/15 bg-surface p-4">
                        {optionsFor(key, s.v).map((o) => (
                          <button
                            key={o}
                            type="button"
                            role="option"
                            aria-selected={o === values[index]}
                            onClick={() => {
                              setValues(values.map((v, k) => (k === index ? o : v)))
                              setOpen(null)
                              setRun(run + 1)
                            }}
                            className={clsx('px-8 py-2 text-left whitespace-nowrap hover:bg-foreground/10', o === values[index] && 'text-brand')}
                          >
                            {o}
                          </button>
                        ))}
                      </span>
                    )}
                  </span>
                )
              })}
            </div>
          ))}
        </pre>
      </div>
    </div>
  )
}

function Stage({ label, onReplay, children }) {
  return (
    <figure className="flex min-w-0 flex-col gap-8">
      <figcaption className="text-body-sm text-foreground-muted">{label}</figcaption>
      <div className="relative border border-foreground/15 bg-surface p-32">
        <button type="button" aria-label="Replay" onClick={onReplay} className="absolute top-16 right-16 z-10 text-foreground-muted transition-colors duration-300 hover:text-foreground">
          <ArrowCounterClockwiseIcon size={16} />
        </button>
        {children}
      </div>
    </figure>
  )
}

const easeFor = (slug) => {
  switch (slug) {
    case 'back-out': return ['back.out(2)', 'back.out(2)']
    case 'circ': return ['circ.out', 'circ.out']
    case 'custom-bounce': return ['CustomBounce', CustomBounce.create('anmBounce', { strength: 0.6 })]
    case 'custom-ease': return ['CustomEase', 'kgInOut']
    case 'custom-wiggle': return ['CustomWiggle', CustomWiggle.create('anmWiggle', { wiggles: 6 })]
    case 'ease-in-out': return ['power3.inOut', 'power3.inOut']
    case 'ease-reverse': return ['power3.out', 'power3.out']
    case 'elastic-ease': return ['elastic.out(1, 0.35)', 'elastic.out(1, 0.35)']
    case 'expo-out': return ['expo.out', 'expo.out']
    case 'power4-out': return ['power4.out', 'power4.out']
    case 'rough': return ['rough', 'rough({ strength: 1, points: 20 })']
    case 'sine': return ['sine.inOut', 'sine.inOut']
    case 'slow': return ['slow(0.7, 0.7, false)', 'slow(0.7, 0.7, false)']
    case 'steps': return ['steps(6)', 'steps(6)']
    default: return ['power2.out', 'power2.out']
  }
}

function EaseGraph({ slug }) {
  const ref = useRef(null)
  const tween = useRef(null)
  const inView = useInView(ref, '0px')
  const [label, name] = easeFor(slug)
  const ease = gsap.parseEase(name)
  const y = (v) => 260 - v * 220
  const path = Array.from({ length: 201 }, (_, i) => `${i ? 'L' : 'M'}${(i / 200) * 300} ${y(ease(i / 200))}`).join('')

  useEffect(() => {
    const svg = ref.current
    const [dot, side] = svg.querySelectorAll('[data-dot]')
    const guide = svg.querySelector('[data-guide]')
    const state = { t: 0 }
    const draw = () => {
      const v = y(ease(state.t))
      dot.setAttribute('transform', `translate(${state.t * 300} ${v})`)
      side.setAttribute('transform', `translate(321 ${v})`)
      guide.setAttribute('transform', `translate(${state.t * 300} 0)`)
    }
    if (reducedMotion()) {
      state.t = 1
      draw()
      return
    }
    draw()
    tween.current = gsap.to(state, { t: 1, duration: 1.6, ease: 'none', repeat: -1, repeatDelay: 0.8, onUpdate: draw, paused: true })
    return () => tween.current.kill()
  }, [slug])

  useEffect(() => {
    if (inView) tween.current?.play()
    else tween.current?.pause()
  }, [inView])

  return (
    <Stage label={label} onReplay={() => tween.current?.restart()}>
      <svg ref={ref} viewBox="-6 -10 340 320" role="img" aria-label={`${label} curve`} className="mx-auto h-300 w-full max-w-360 overflow-visible">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${i * 37.5} 0V300M0 ${i * 37.5}H300`} className="stroke-foreground/5" />
        ))}
        <path d={`M0 ${y(0)}L300 ${y(1)}`} className="stroke-foreground/20" strokeDasharray="2 4" />
        <path data-guide d="M0 0V300" className="stroke-foreground/25" />
        <path d="M321 0V300" className="stroke-foreground/20" />
        <path d={path} fill="none" className="stroke-brand" strokeWidth="2" />
        <rect data-dot x="-6" y="-6" width="12" height="12" className="fill-brand" />
        <rect data-dot x="-5" y="-5" width="10" height="10" className="fill-brand" />
      </svg>
    </Stage>
  )
}

function Range({ label, value, display, ...rest }) {
  return (
    <label className="mt-24 flex items-center gap-16 text-body-sm text-foreground-muted">
      {label}
      <input type="range" value={value} className="min-w-0 flex-1 accent-brand" {...rest} />
      <span className="w-48 text-right text-foreground">{display}</span>
    </label>
  )
}

function Seek({ label }) {
  const [p, setP] = useState(100)
  return (
    <Stage label={label} onReplay={() => setP(0)}>
      <div className="relative mt-8 h-24">
        <span className="absolute inset-x-0 top-1/2 h-px bg-foreground/15" />
        <span className="absolute top-0 size-24 bg-brand" style={{ left: `calc(${p}% - ${(p / 100) * 24}px)` }} />
      </div>
      <Range label="scroll" min="0" max="100" value={p} display={`${p}%`} onChange={(e) => setP(Number(e.target.value))} />
    </Stage>
  )
}

function Stagger() {
  const [s, setS] = useState(0.06)
  const [run, setRun] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, '0px')
  useEffect(() => {
    if (!inView || reducedMotion()) return
    const t = gsap.fromTo(ref.current.children, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out', stagger: s })
    return () => t.revert()
  }, [inView, s, run])
  return (
    <Stage label="stagger" onReplay={() => setRun(run + 1)}>
      <div ref={ref} className="flex justify-center gap-8">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="size-24 bg-brand" />
        ))}
      </div>
      <Range label="stagger" min="0" max="0.15" step="0.01" value={s} display={`${s.toFixed(2)}s`} onChange={(e) => setS(Number(e.target.value))} />
    </Stage>
  )
}

function Split() {
  const [type, setType] = useState('chars')
  const [run, setRun] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, '0px')
  useEffect(() => {
    if (!inView || reducedMotion()) return
    const split = SplitText.create(ref.current, { type: 'chars,words,lines' })
    const t = gsap.from(split[type], { y: 24, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: type === 'chars' ? 0.02 : 0.1 })
    return () => {
      t.revert()
      split.revert()
    }
  }, [inView, type, run])
  return (
    <Stage label="SplitText" onReplay={() => setRun(run + 1)}>
      <p ref={ref} className="text-center text-h4">Hire smarter, faster</p>
      <div className="mt-32 flex justify-center gap-4">
        {['chars', 'words', 'lines'].map((t) => (
          <button key={t} type="button" aria-pressed={t === type} onClick={() => setType(t)} className={clsx('border px-12 py-6 text-body-sm transition-colors duration-300', t === type ? 'border-brand bg-brand text-ink' : 'border-foreground/15 text-foreground-muted hover:text-foreground')}>
            {t}
          </button>
        ))}
      </div>
    </Stage>
  )
}

export function Demo({ pageKey }) {
  const [, track, slug] = pageKey.split('/')
  if (track === 'easing') return <EaseGraph slug={slug} />
  if (slug === 'stagger') return <Stagger />
  if (slug === 'splittext') return <Split />
  if (slug === 'scrub') return <Seek label="scrub" />
  if (slug === 'timeline-controls') return <Seek label="seek the timeline" />
  return null
}
