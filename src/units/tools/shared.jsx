// Layout and controls shared by the three tool pages.
import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { ArrowLink, Button, CodeBlock, Section } from '../../components'
import { gsap } from '../../lib/gsap'

const TOOLS = [
  { slug: 'ease-visualizer', title: 'Ease Visualizer' },
  { slug: 'stagger-playground', title: 'Stagger Playground' },
  { slug: 'scrolltrigger-builder', title: 'Scroll Motion Builder' },
]

export const FRAME = 'flex flex-col border border-foreground/10 bg-foreground/3 lg:aspect-[16/10]'
export const STRIP = 'flex shrink-0 flex-wrap items-center gap-x-16 gap-y-8 border-t border-foreground/10 px-12 py-8'
export const STRIP_BUTTON = 'flex h-32 shrink-0 items-center gap-8 border border-foreground/10 bg-foreground/4 px-12 text-body-sm text-foreground transition-colors duration-300 ease-expo-out hover:bg-foreground/8'
export const ROW = 'flex h-40 items-center justify-between gap-12 border border-foreground/8 bg-foreground/4 pr-6 pl-12'
export const INPUT = 'h-40 w-full border border-foreground/8 bg-foreground/4 px-12 font-mono text-body-sm text-foreground outline-none focus-visible:border-foreground/40'
/** wraps a shared SliderRow / SelectRow so its label uses the tool pages' 14px */
export const ROW_TEXT = '[&>div]:text-body-sm'
/** closed state of the shared native select, drawn with the filled caret */
export const SELECT = `appearance-none pr-30 bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='12'%20height='12'%3E%3Cpath%20d='M2%204.5h8L6%208.5z'%20fill='%238c8b8c'/%3E%3C/svg%3E")] bg-[length:12px_12px] bg-[position:right_10px_center] bg-no-repeat`

const Grid = ({ children }) => <div className="grid grid-cols-12 gap-x-24">{children}</div>
export const MainCol = ({ className, children }) => <div className={clsx('col-span-12 min-w-0 lg:col-span-7 lg:col-start-3', className)}>{children}</div>

export function Band({ className, children }) {
  return (
    <Section className={clsx('wrap', className)}>
      <Grid>{children}</Grid>
    </Section>
  )
}

/** h1, main column and the sticky "Customize" aside */
export function ToolLayout({ title, slug, controls, actions, children }) {
  const [toast, setToast] = useState('')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async (text, message) => {
    let result = message
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      result = 'Copy failed - select and copy manually'
    }
    setToast(result)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <Band className="pt-120 pb-16 lg:pt-136 lg:pb-24">
        <MainCol>
          <h1 className="text-h1">{title}</h1>
        </MainCol>
      </Band>
      <Band className="pb-64 lg:pb-96">
        <MainCol className="flex flex-col gap-16">{children}</MainCol>
        <aside className="col-span-12 mt-48 lg:col-span-3 lg:col-start-10 lg:mt-0">
          <div data-sticky className="flex flex-col gap-12 lg:sticky lg:top-[var(--sticky-top)]">
            <p className="text-h5">Customize</p>
            <ul className="flex flex-col gap-8">{controls}</ul>
            <div className="mt-12 flex flex-col gap-8">
              {actions.map((a) => (
                <Button key={a.label} theme={a.theme} size="xs" full onClick={() => copy(a.text, a.message)}>
                  {a.label}
                </Button>
              ))}
            </div>
            <div className="mt-24">
              <p className="text-[11px] text-foreground-muted">More tools</p>
              <ul className="mt-8 flex flex-col gap-4">
                {TOOLS.filter((t) => t.slug !== slug).map((t) => (
                  <li key={t.slug}>
                    <a href={`/tools/${t.slug}`} className="flex h-32 items-center border border-foreground/8 bg-foreground/3 px-10 text-body-sm text-foreground-muted transition-colors duration-300 ease-expo-out hover:border-foreground/25 hover:text-foreground">
                      <span className="truncate">{t.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-[11px]">
                <ArrowLink href="/tools" inline>
                  All tools
                </ArrowLink>
              </p>
            </div>
          </div>
        </aside>
      </Band>
      <div role="status" className={clsx('pointer-events-none fixed right-24 bottom-24 z-200 border border-foreground/10 bg-surface px-16 py-12 text-body-sm text-foreground transition-[opacity,translate] duration-300 ease-expo-out', toast ? 'opacity-100' : 'translate-y-8 opacity-0')}>
        {toast}
      </div>
    </>
  )
}

/** CodeBlock with wrapped lines, as the tool pages show it */
export function Code(props) {
  return <CodeBlock {...props} className={clsx('[&_code]:min-w-0 [&_code]:pl-16 [&_code]:[overflow-wrap:anywhere] [&_code]:whitespace-pre-wrap', props.className)} />
}

export function Faq({ items }) {
  return (
    <Band className="pb-64 lg:pb-96">
      <MainCol className="pt-16">
        <h2 className="text-h4">FAQ</h2>
        <dl className="mt-8">
          {items.map(([q, a]) => (
            <div key={q} className="border-t border-foreground/10 py-20 first:mt-16">
              <dt className="text-body font-medium">{q}</dt>
              <dd className="mt-8 max-w-[64ch] text-body-sm text-foreground-reading">{a}</dd>
            </div>
          ))}
        </dl>
      </MainCol>
    </Band>
  )
}

/** "R" replays, unless typing in a field */
export function useReplayKey(replay) {
  const fn = useRef(replay)
  fn.current = replay
  useEffect(() => {
    const onKey = (e) => {
      if (e.key.toLowerCase() !== 'r' || e.metaKey || e.ctrlKey || e.altKey) return
      const el = document.activeElement
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName) && el.type !== 'range') return
      fn.current()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}

/**
 * Playhead for the preview strip. onFrame(p) runs on every move.
 * play(duration) runs 0 to 1; seek(p) jumps. Returns { play, seek, bar } where bar is the element to render.
 */
export function useScrubber({ onFrame, onSeek }) {
  const track = useRef(null)
  const head = useRef(null)
  const state = useRef({ p: 0 })
  const frame = useRef(onFrame)
  frame.current = onFrame

  const draw = () => {
    const { p } = state.current
    if (head.current) head.current.style.left = `${p * 100}%`
    track.current?.setAttribute('aria-valuenow', Math.round(p * 100))
    frame.current?.(p)
  }
  const play = (duration) => {
    gsap.killTweensOf(state.current)
    state.current.p = 0
    draw()
    gsap.to(state.current, { p: 1, duration, ease: 'none', onUpdate: draw })
  }
  const seek = (value) => {
    gsap.killTweensOf(state.current)
    state.current.p = gsap.utils.clamp(0, 1, value)
    draw()
    onSeek(state.current.p)
  }
  useEffect(() => () => gsap.killTweensOf(state.current), [])

  const onPointerDown = (e) => {
    e.preventDefault()
    const el = e.currentTarget
    const { left, width } = el.getBoundingClientRect()
    el.setPointerCapture(e.pointerId)
    const move = (ev) => seek((ev.clientX - left) / width)
    const stop = () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('lostpointercapture', stop)
    }
    move(e)
    el.addEventListener('pointermove', move)
    el.addEventListener('lostpointercapture', stop)
  }
  const onKeyDown = (e) => {
    const step = e.key === 'ArrowLeft' ? -0.05 : e.key === 'ArrowRight' ? 0.05 : 0
    if (!step) return
    e.preventDefault()
    seek(state.current.p + step)
  }

  const bar = (
    <div ref={track} role="slider" tabIndex={0} aria-label="Timeline progress" aria-valuemin={0} aria-valuemax={100} onPointerDown={onPointerDown} onKeyDown={onKeyDown} className="relative mx-24 flex h-32 min-w-160 flex-1 cursor-ew-resize touch-none items-center outline-none focus-visible:ring-1 focus-visible:ring-foreground/40 lg:mx-40">
      <div className="h-px w-full bg-foreground/20" />
      <span ref={head} className="absolute top-1/2 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3">
        <CaretLeft size={12} weight="fill" className="shrink-0 text-foreground/50" />
        <span className="size-8 shrink-0 bg-brand" />
        <CaretRight size={12} weight="fill" className="shrink-0 text-foreground/50" />
      </span>
    </div>
  )
  return { play, seek, bar }
}

export function ReplayButton({ onClick }) {
  return (
    <button type="button" onClick={onClick} className={STRIP_BUTTON}>
      Replay
      <kbd className="border border-foreground/15 px-6 font-mono text-[11px] text-foreground-muted">R</kbd>
    </button>
  )
}
