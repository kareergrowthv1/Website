import { useRef, useState } from 'react'
import clsx from 'clsx'
import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { reducedMotion } from '../../lib/motion'
import { categories } from '../../data/items'
import { FlowFigure } from '../flow-figures'
import { hasSpec } from '../flow-figures/specs'

export const badgeClass = (label) =>
  clsx('inline-flex items-center px-8 text-accent-xs font-medium text-ink', label === 'Updated' ? 'bg-paper' : 'bg-brand')
export const categoryLabel = (slug) => categories.find((c) => c.slug === slug)?.label

/** item supplies the defaults, explicit props override, href={null} = not a link */
export function MediaCard({
  item,
  href = item && `/animations/${item.slug}`,
  cover = item?.cover,
  video = item?.video,
  title = item?.title,
  meta = categoryLabel(item?.category),
  chip = item?.chip,
  badges = item?.badges,
  className,
}) {
  const videoRef = useRef(null)
  const hovering = useRef(false)
  const [mounted, setMounted] = useState(false)
  const [shown, setShown] = useState(false)
  const Tag = href ? 'a' : 'div'
  // features with a flow-figure spec show that animated figure instead of the cover / preview clip
  const figure = !!item && cover === item.cover && hasSpec(item.slug)

  const play = () => hovering.current && videoRef.current?.play().catch(() => {})
  // mouse only: touch keeps the poster and the tap navigates
  const enter = (e) => {
    if (figure || !video || e.pointerType !== 'mouse' || reducedMotion()) return
    hovering.current = true
    setMounted(true)
    setShown(true)
    play()
  }
  const leave = () => {
    hovering.current = false
    setShown(false)
    const v = videoRef.current
    if (!v) return
    v.pause()
    v.currentTime = 0
  }

  return (
    <Tag
      href={href || undefined}
      data-flow-host=""
      onPointerEnter={enter}
      onPointerLeave={leave}
      className={clsx(
        'group relative block min-w-0 bg-surface p-12 text-foreground',
        href && 'transition-[scale] duration-300 ease-back-out hover:scale-[0.98]',
        className,
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-foreground/6">
        {figure ? (
          <FlowFigure slug={item.slug} fill />
        ) : (
          cover && <img src={cover} alt={typeof title === 'string' ? title : ''} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
        )}
        {mounted && (
          <video
            ref={videoRef}
            src={video}
            muted
            loop
            playsInline
            preload="metadata"
            onLoadedData={play}
            className={clsx('absolute inset-0 size-full object-cover transition-opacity duration-500', shown ? 'opacity-100' : 'opacity-0')}
          />
        )}
        {href && (
          <span
            aria-hidden="true"
            className="absolute top-8 right-8 z-10 flex size-32 translate-y-16 items-center justify-center bg-ink/85 text-paper opacity-0 backdrop-blur-md transition-[opacity,translate,background-color] duration-300 ease-back-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 hover:bg-ink"
          >
            <ArrowUpRightIcon size={16} weight="fill" />
          </span>
        )}
      </div>
      <div className="mt-12 flex h-24 items-center justify-between gap-8">
        {chip ? (
          <span className="inline-flex min-w-0 items-center gap-8 text-accent-xs text-foreground/70">
            <span aria-hidden="true" className="block size-8 shrink-0 bg-brand" />
            <span className="truncate">{chip}</span>
          </span>
        ) : (
          <span />
        )}
        <span className="flex h-full items-center gap-8">
          {badges?.map((b) => (
            <span key={b} className={clsx(badgeClass(b), 'h-24')}>{b}</span>
          ))}
        </span>
      </div>
      <div className="mt-36 flex items-baseline justify-between gap-12">
        <p className="truncate text-body-sm font-medium">{title}</p>
        {meta && <p className="shrink-0 text-accent-xs text-foreground/70">{meta}</p>}
      </div>
    </Tag>
  )
}
