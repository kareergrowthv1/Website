// /tools: centred header, three cards with looping SVG figures, closing CTA.
import { useEffect, useRef } from 'react'
import { Button, FadeUp, HeadingWipe, LineReveal, Section } from '../../components'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion, useInView } from '../../lib/motion'
import { EndCta } from '../closers'

/** loop that only runs while the figure is near the viewport */
function useLoop(build) {
  const ref = useRef(null)
  const loop = useRef(null)
  const inView = useInView(ref)
  useGSAP(
    () => {
      loop.current = build(ref.current, reducedMotion())
    },
    { scope: ref },
  )
  useEffect(() => {
    loop.current?.paused(!inView)
  }, [inView])
  return ref
}

const svgProps = { viewBox: '0 0 100 100', 'aria-hidden': true, className: 'block aspect-square w-full' }
const hair = { stroke: 'currentColor', vectorEffect: 'non-scaling-stroke', fill: 'none' }

const EXPO_PATH = `M${Array.from({ length: 49 }, (_, i) => {
  const t = i / 48
  return `${(24 + 52 * t).toFixed(2)},${(76 - 52 * (1 - 2 ** (-10 * t))).toFixed(2)}`
}).join(' L')}`

function EaseFigure() {
  const ref = useLoop((svg, still) => {
    const curve = svg.querySelector('[data-curve]')
    const dot = svg.querySelector('[data-dot]')
    const length = curve.getTotalLength()
    gsap.set(curve, { strokeDasharray: length, strokeDashoffset: still ? 0 : length })
    if (still) return null
    const o = { p: 0 }
    const move = () => {
      const pt = curve.getPointAtLength(o.p * length)
      dot.setAttribute('x', (pt.x - 1).toFixed(2))
      dot.setAttribute('y', (pt.y - 1).toFixed(2))
    }
    move()
    return gsap
      .timeline({ repeat: -1, repeatDelay: 1.4, defaults: { duration: 1.6, ease: 'power2.inOut' } })
      .to(curve, { strokeDashoffset: 0 }, 0)
      .to(o, { p: 1, onUpdate: move }, 0)
  })
  return (
    <svg ref={ref} {...svgProps}>
      <rect x="24" y="24" width="52" height="52" strokeOpacity="0.15" {...hair} />
      <line x1="24" y1="76" x2="76" y2="24" strokeOpacity="0.1" {...hair} />
      <path data-curve d={EXPO_PATH} fill="none" strokeWidth="1" className="stroke-brand" />
      <rect data-dot x="75" y="23" width="2" height="2" className="fill-brand" />
    </svg>
  )
}

function StaggerFigure() {
  const ref = useLoop((svg, still) =>
    still
      ? null
      : gsap.timeline({ repeat: -1, repeatDelay: 1.2 }).fromTo(
          svg.querySelectorAll('rect'),
          { scale: 0.3, opacity: 0.15, transformOrigin: 'center center' },
          { scale: 1, opacity: 1, duration: 0.5, ease: 'expo.out', stagger: { each: 0.05, grid: [4, 7], from: 'center' } },
        ),
  )
  return (
    <svg ref={ref} {...svgProps}>
      {Array.from({ length: 28 }, (_, i) => (
        <rect key={i} x={24 + 8 * (i % 7)} y={36 + 8 * Math.floor(i / 7)} width="4" height="4" className="fill-brand" />
      ))}
    </svg>
  )
}

function ScrollFigure() {
  const ref = useLoop((svg, still) => {
    const box = svg.querySelector('[data-box]')
    const bar = svg.querySelector('[data-fill]')
    if (still) {
      gsap.set(box, { attr: { x: 66 } })
      return null
    }
    return gsap
      .timeline({ repeat: -1, repeatDelay: 1, yoyo: true, defaults: { duration: 1.8, ease: 'power1.inOut' } })
      .fromTo(bar, { scaleY: 0, transformOrigin: 'bottom' }, { scaleY: 1 }, 0)
      .fromTo(box, { attr: { x: 26 } }, { attr: { x: 66 } }, 0)
  })
  return (
    <svg ref={ref} {...svgProps}>
      <line x1="12" y1="24" x2="12" y2="76" strokeOpacity="0.15" {...hair} />
      <rect data-fill x="11.5" y="24" width="1" height="52" className="fill-brand" />
      <rect x="26" y="40" width="48" height="20" strokeOpacity="0.2" strokeDasharray="2 2" {...hair} />
      <rect data-box x="26" y="46" width="8" height="8" className="fill-brand" />
    </svg>
  )
}

const CARDS = [
  { slug: 'ease-visualizer', title: 'Ease Visualizer', Figure: EaseFigure, text: 'Every motion ease as a curve. Compare two on a live preview, copy the settings or CSS linear() code, convert cubic-bezier to a path.' },
  { slug: 'stagger-playground', title: 'Stagger Playground', Figure: StaggerFigure, text: 'Drag the each value, switch the from origin, watch a real grid respond. Copy the settings.' },
  { slug: 'scrolltrigger-builder', title: 'Scroll Motion Builder', Figure: ScrollFigure, text: 'Configure start, end, scrub, and pin against a live scrolling frame. Copy the scroll settings.' },
]

const hoverText = 'transition-colors duration-300 ease-expo-out group-hover:text-brand'

export function ToolsPage() {
  return (
    <>
      <Section className="wrap pt-136 lg:pt-152">
        <div className="grid grid-cols-12 gap-x-24">
          <div className="col-span-12 flex flex-col items-center text-center lg:col-span-8 lg:col-start-3">
            <FadeUp mode="enter" className="mb-24 lg:mb-32">
              <span className="block text-mono-sm text-foreground/70">Tools · Resources</span>
            </FadeUp>
            <HeadingWipe as="h1" mode="enter" text="KareerGrowth motion tools." className="text-h1" />
            <LineReveal mode="enter" delay={0.2} className="mt-12 max-w-[60ch] text-body-lg text-foreground-muted lg:mt-24">
              Interactive tools from KareerGrowth resources: pick an ease, tune a stagger or set up a scroll trigger, then copy the output. Open any tool below, no account required.
            </LineReveal>
          </div>
        </div>
      </Section>
      <Section className="wrap pt-96 pb-128 lg:pt-128 lg:pb-184">
        <div className="grid grid-cols-12 gap-x-24">
          <ul className="col-span-12 grid grid-cols-1 gap-16 sm:grid-cols-3 lg:col-span-6 lg:col-start-4">
            {CARDS.map(({ slug, title, text, Figure }) => (
              <li key={slug}>
                <a href={`/tools/${slug}`} className="group flex h-full flex-col border border-foreground/10 bg-foreground/2 transition-colors duration-300 ease-expo-out hover:border-foreground/25">
                  <div className="border-b border-foreground/10 bg-foreground/3 p-8 text-foreground/70 transition-colors duration-300 ease-expo-out group-hover:text-foreground">
                    <Figure />
                  </div>
                  <div className="flex flex-1 flex-col gap-6 p-16">
                    <h2 className={`text-h5 ${hoverText}`}>{title}</h2>
                    <p className="text-body-sm text-foreground-muted">{text}</p>
                    <span className={`mt-auto pt-8 text-body-sm text-foreground/70 ${hoverText}`}>Open tool</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <EndCta
        title={"The tool's just\nthe start."}
        text="KareerGrowth also brings resume, mock interview, assessment preparation and tracking tools together. Look around, then pick a workspace."
        actions={
          <>
            <Button href="/animations">Explore features</Button>
            <Button href="/learn" theme="surface">
              Open the research hub
            </Button>
          </>
        }
      />
    </>
  )
}
