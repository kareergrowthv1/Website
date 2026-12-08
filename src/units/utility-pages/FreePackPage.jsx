import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import clsx from 'clsx'
import { ArrowDownIcon } from '@phosphor-icons/react'
import { ArrowLink, Button, FadeUp, HeadingWipe, LazyVideo, LineReveal, Section, inert } from '../../components'
import { scrollToTarget } from '../../lib/scroll'
import { getItem } from '../../data/items'
import { EndCta, TileWall } from '../closers'

const PACK = (
  'gooey-preloader hover-index diagonal-gallery floating-navbar stacking-cards echo-headline rotating-words magnetic-tag-cloud elastic-divider process-rail split-flap-board ' +
  'pricing ascii-overlay feature-dialog curtain-slider scale-slider image-fly-in multi-level-drawer-menu dual-scramble accordion text-reveal'
).split(' ')

function PackForm({ id }) {
  return (
    <form id={id} onSubmit={inert} className="flex w-full flex-col gap-16 text-left">
      <label className="flex flex-col gap-8">
        <span className="text-mono-sm text-foreground">Your email address</span>
        <input
          type="email"
          placeholder="name@yourcompany.com"
          className="w-full min-w-0 border border-foreground/25 bg-transparent px-16 py-14 text-body-lg text-foreground outline-none transition-colors duration-300 ease-expo-out placeholder:text-foreground-muted/60 focus:border-foreground"
        />
      </label>
      <div className="flex flex-wrap items-start justify-between gap-16">
        <p className="max-w-[36ch] self-center text-mono-sm text-foreground-muted">
          We record your data for onboarding purposes. Read more in our <ArrowLink href="/privacy" className="text-foreground">privacy policy</ArrowLink>.
        </p>
        <Button type="submit" size="sm">Get started</Button>
      </div>
    </form>
  )
}

function Tile({ slug }) {
  const [on, setOn] = useState(false)
  const item = getItem(slug)
  const hover = (value) => (e) => e.pointerType === 'mouse' && setOn(value)
  return (
    <FadeUp as="li">
      <figure>
        <button
          type="button"
          aria-label={`Preview ${item.title}`}
          onPointerEnter={hover(true)}
          onPointerLeave={hover(false)}
          onClick={() => !window.matchMedia('(hover: hover)').matches && setOn((v) => !v)}
          className="relative block aspect-[16/10] w-full overflow-hidden border border-foreground/10 bg-surface"
        >
          <img src={item.cover} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <LazyVideo src={item.video} active={on} className={clsx('absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-expo-out', on ? 'opacity-100' : 'opacity-0')} />
        </button>
        <figcaption className="mt-8 truncate text-mono-sm">{item.title}</figcaption>
      </figure>
    </FadeUp>
  )
}

/** <1024 only: slides in once neither form (nor the footer) is on screen */
function MobileBar({ targets }) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const seen = new Map()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting))
      setShown(![...seen.values()].some(Boolean))
    })
    const els = [...targets.map((r) => r.current), document.querySelector('footer')]
    els.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [targets])

  return createPortal(
    <div
      data-theme="dark"
      inert={!shown}
      className={clsx('fixed inset-x-0 bottom-0 z-[100] transition-transform duration-500 ease-expo-out lg:hidden', shown ? 'translate-y-0' : 'translate-y-full')}
    >
      <div className="wrap flex items-center justify-between gap-16 border-t border-foreground/10 py-12">
        <span className="text-body-sm text-foreground-muted">Three workspaces</span>
        <Button size="sm" onClick={() => scrollToTarget('#pack-form', { offset: -96 })}>Get started</Button>
      </div>
    </div>,
    document.body,
  )
}

export function FreePackPage() {
  const heroForm = useRef(null)
  const end = useRef(null)
  const [targets] = useState(() => [heroForm, end])

  return (
    <>
      <Section className="min-h-svh overflow-hidden">
        <TileWall className="[&>div:last-child]:bg-[linear-gradient(to_bottom,transparent_0%,transparent_70%,var(--background)_100%)]" />
        <div className="wrap relative flex min-h-svh items-center justify-center pt-128 pb-96 lg:pt-160 lg:pb-128">
          <div className="flex w-full max-w-[688px] flex-col items-center gap-16 border border-foreground/15 bg-background px-24 py-40 text-center lg:p-56">
            <HeadingWipe as="h1" mode="enter" text="Get started in your workspace." className="text-h2 text-balance" />
            <LineReveal mode="enter" delay={0.2} className="w-full text-body-lg text-foreground-muted">
              Candidates, Recruiters or Colleges: pick your profile workspace to reach your hiring or placement environment.
            </LineReveal>
            <FadeUp mode="enter" delay={0.35} className="mt-16 w-full">
              <div ref={heroForm}>
                <PackForm id="pack-form" />
              </div>
              <p className="mt-12 text-left text-body-sm text-foreground-muted sm:text-right">-- people on the list</p>
            </FadeUp>
            <FadeUp mode="enter" delay={0.45} className="mt-24 flex w-full flex-col items-center gap-12 border-t border-foreground/15 pt-24">
              <blockquote className="max-w-[44ch] text-body-sm text-foreground-muted">
                “Customer quote goes here. Replace with an approved quote from a real customer.”
              </blockquote>
              <p className="text-body-sm text-foreground-muted">
                <span className="text-foreground">Customer name 1</span>, Role, Company name
              </p>
            </FadeUp>
          </div>
        </div>
        <button
          type="button"
          onClick={() => scrollToTarget('#pack')}
          className="absolute bottom-12 left-1/2 flex -translate-x-1/2 items-center gap-10 py-12 text-body-sm whitespace-nowrap text-foreground-muted transition-colors duration-300 ease-expo-out hover:text-foreground lg:bottom-28"
        >
          See what's on offer
          <ArrowDownIcon size={14} />
        </button>
      </Section>

      <Section theme="light" id="pack" className="section-y">
        <div className="wrap flex flex-col gap-48 lg:gap-64">
          <HeadingWipe text="Everything on offer." className="text-h2" />
          <ul className="grid grid-cols-2 max-lg:[&>li:last-child:nth-child(odd)]:col-span-2 gap-x-12 gap-y-24 md:grid-cols-3 lg:gap-x-24 lg:gap-y-40">
            {PACK.map((slug) => (
              <Tile key={slug} slug={slug} />
            ))}
          </ul>
        </div>
      </Section>

      {/* EndCta centres its column; this page's column is 560px wide and left aligned */}
      <div ref={end} className="[&_.col-span-12]:text-left [&_.col-span-12>*]:w-full [&_.col-span-12>*]:!max-w-[560px]">
        <EndCta title="Get started today." text="" slugs={PACK} actions={<PackForm />} />
      </div>

      <MobileBar targets={targets} />
    </>
  )
}
