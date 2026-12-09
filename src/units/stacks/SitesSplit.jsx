// Pinned split: big media box on the left (crossfades with scroll), story copy on the right.
// Driven by the scroll progress of `track`; native scrolling only, transform/opacity writes.
import { useEffect, useMemo, useRef } from 'react'
import { Button, HeadingWipe } from '../../components'
import { sites as all } from '../showcase/sites'

const clamp = (v) => Math.min(1, Math.max(0, v))
const pad = (n) => String(n).padStart(2, '0')

export function SitesSplit({ track }) {
  const list = useMemo(() => all.filter((s) => s.image).slice(0, 8), [])
  const n = list.length
  const media = useRef([])
  const copy = useRef([])
  const bar = useRef(null)

  useEffect(() => {
    let raf = 0
    let active = -1
    const sync = () => {
      raf = 0
      const range = track.offsetHeight - window.innerHeight
      const p = range > 0 ? clamp(-track.getBoundingClientRect().top / range) : 0
      const off = p * (n - 1)
      const now = Math.round(off)
      media.current.forEach((el, i) => {
        if (!el) return
        const d = i - off
        const a = Math.abs(d)
        el.style.opacity = clamp(1.15 - a * 1.2)
        el.style.transform = `scale(${1 + 0.07 * Math.min(1, a)}) translateY(${Math.max(-1, Math.min(1, d)) * 2}%)`
        el.style.visibility = a >= 1 ? 'hidden' : 'visible'
      })
      copy.current.forEach((el, i) => {
        if (!el) return
        const d = i - off
        el.style.opacity = clamp(1 - Math.abs(d) * 2.2)
        el.style.transform = `translateY(${Math.max(-1, Math.min(1, d)) * 28}px)`
        if (now !== active) el.inert = i !== now
      })
      active = now
      media.current.forEach((el, i) => {
        const v = el?.querySelector('video')
        if (!v) return
        if (i === now) v.play().catch(() => {})
        else v.pause()
      })
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sync) }
    sync()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [track, n])

  return (
    <div className="flex size-full flex-col gap-16 px-16 sm:px-24 lg:grid lg:grid-cols-2 lg:gap-48 lg:px-32">
      <div className="flex shrink-0 items-center justify-center lg:min-h-0 lg:justify-end lg:pr-[4%]">
      {/* Instagram-post box: 4:5, width follows the height, never taller than the pinned area */}
      <div className="relative h-[min(44svh,88vw)] aspect-[4/5] overflow-hidden rounded-2xl bg-surface lg:h-full lg:max-h-[600px]">
        {list.map((s, i) => (
          <div key={s.slug} ref={(el) => (media.current[i] = el)} className="absolute inset-0 will-change-[opacity,transform]" aria-hidden="true">
            {s.video ? (
              <video src={s.video} poster={s.cover} muted loop playsInline preload="metadata" className="size-full object-cover" />
            ) : (
              <img src={s.cover || s.image} alt="" draggable={false} className="size-full object-cover object-center" loading={i ? 'lazy' : 'eager'} />
            )}
          </div>
        ))}
      </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-center gap-16 lg:gap-32">
        <HeadingWipe text={'Stories from teams\nusing KareerGrowth'} className="text-h3 lg:text-h2" />
        <div className="grid">
          {list.map((s, i) => (
            <article key={s.slug} ref={(el) => (copy.current[i] = el)} className="col-start-1 row-start-1 flex flex-col gap-8 will-change-[opacity,transform] lg:gap-16">
              <p className="text-small tabular-nums text-foreground-muted">{pad(i + 1)} / {pad(n)}</p>
              <h3 className="text-h3 lg:text-h2">{s.title}</h3>
              <p className="line-clamp-3 max-w-[34rem] text-small text-foreground-muted lg:line-clamp-5 lg:text-body-lg">
                {s.description || `${s.industry} · ${s.studio}`}
              </p>
              <div>
                <Button href={s.href || `/showcase/${s.slug}`} size="sm">Read story</Button>
              </div>
            </article>
          ))}
        </div>
        <div className="flex items-center gap-16">
          <Button href="/showcase" theme="surface" size="sm">See all stories</Button>
          <span className="h-px flex-1 bg-current/20">
            <span ref={bar} className="block h-px origin-left scale-x-0 bg-current will-change-transform" />
          </span>
        </div>
      </div>
    </div>
  )
}
