// Public preview clip in the framed box (the original runs a sandbox here), plus its toolbar.
import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { ArrowClockwiseIcon, CaretDownIcon, CornersOutIcon, DownloadSimpleIcon, MonitorIcon } from '@phosphor-icons/react'
import { LazyVideo } from '../../components'
import { useMediaQuery } from '../../lib/motion'
import { FlowFigure } from '../flow-figures'
import { hasSpec } from '../flow-figures/specs'

const DEVICES = [
  { id: 'Full', w: null },
  { id: 'Mobile', w: 375 },
  { id: 'Tablet', w: 768 },
  { id: 'Laptop', w: 1024 },
  { id: 'Desktop', w: 1440 },
]
const BTN = 'flex h-32 items-center gap-6 px-10 text-accent-2xs duration-300 ease-expo-out'

export function PreviewFrame({ item }) {
  const stage = useRef(null)
  const [width, setWidth] = useState(0)
  const [device, setDevice] = useState('Desktop')
  const [run, setRun] = useState(0) // bumps to replay a flow figure
  const figure = hasSpec(item.slug)
  const desktop = useMediaQuery('(min-width: 1024px)')
  // the device switch only exists on desktop
  const preset = DEVICES.find((d) => d.id === (desktop ? device : 'Desktop')).w
  const scale = preset && width ? Math.min(1, width / preset) : 1

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    ro.observe(stage.current)
    return () => ro.disconnect()
  }, [])

  const replay = () => {
    if (figure) return setRun((n) => n + 1)
    const v = stage.current.querySelector('video')
    if (!v) return
    v.currentTime = 0
    v.play().catch(() => {})
  }
  const fullscreen = () => (document.fullscreenElement ? document.exitFullscreen() : stage.current.requestFullscreen?.())

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.target.closest?.('input, textarea, select')) return
      const k = e.key.toLowerCase()
      if (k === 'r') replay()
      if (k === 'f') fullscreen()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="flex flex-col gap-12">
      <div className="bg-foreground/4 p-12">
        <div ref={stage} className="flex h-360 justify-center bg-background sm:aspect-[16/10] sm:h-auto">
          {figure ? (
            <div className="relative h-full" style={{ width: preset && preset < width ? preset : '100%' }}>
              <FlowFigure key={run} slug={item.slug} fill />
            </div>
          ) : (
            <LazyVideo src={item.video} poster={item.cover} aria-label={`${item.title} preview`} className="h-full object-contain" style={{ width: preset && preset < width ? preset : '100%' }} />
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-8">
        <label className="relative hidden lg:block">
          <MonitorIcon size={12} weight="fill" className="pointer-events-none absolute top-8 left-10" />
          <select aria-label="Preview width" value={device} onChange={(e) => setDevice(e.target.value)} className="h-28 w-112 appearance-none border border-foreground/10 bg-foreground/5 pl-30 text-[13px] transition-colors hover:bg-foreground/8">
            {DEVICES.map((d) => (
              <option key={d.id} className="bg-surface">{d.id}</option>
            ))}
          </select>
          <CaretDownIcon size={12} weight="fill" className="pointer-events-none absolute top-8 right-10" />
        </label>
        <div className="flex items-center gap-8">
          <span className="flex h-32 items-center bg-foreground/6 px-8 text-accent-2xs text-foreground-muted">{Math.round(scale * 100)}% scale</span>
          {/* inert: the clone offers no downloads */}
          <button type="button" aria-label="Download clip" className={clsx(BTN, 'bg-foreground/6 text-foreground-muted transition-colors hover:bg-foreground/10 hover:text-foreground')}>
            <DownloadSimpleIcon size={14} />
            <span className="hidden lg:inline">Download clip</span>
          </button>
          <button type="button" aria-label="Replay" title="Replay (R)" onClick={replay} className={clsx(BTN, 'bg-foreground text-background transition-opacity hover:opacity-90')}>
            <ArrowClockwiseIcon size={14} weight="bold" />
            <span className="hidden lg:inline">Replay</span>
            <kbd className="ml-4 hidden bg-background/15 px-4 py-1 font-mono text-[9px] lg:inline">R</kbd>
          </button>
          <button type="button" aria-label="Fullscreen" title="Fullscreen (F)" onClick={fullscreen} className={clsx(BTN, 'border border-foreground/15 text-foreground-muted transition-colors hover:text-foreground')}>
            <CornersOutIcon size={14} weight="fill" />
            <span className="hidden lg:inline">Fullscreen</span>
            <kbd className="ml-4 hidden border border-foreground/15 px-4 py-1 font-mono text-[9px] lg:inline">F</kbd>
          </button>
        </div>
      </div>
    </div>
  )
}
