// Sections shared by /kits/menu and /kits/reveal.
import { useRef } from 'react'
import clsx from 'clsx'
import { Copy, Info, Sparkle } from '@phosphor-icons/react'
import { BrandLogo, Button, CodeBlock, FadeUp, HeadingWipe, IsoFigure, LineReveal, Marquee, Section } from '../../components'
import { gsap, useGSAP } from '../../lib/gsap'
import { EndCta } from '../closers'
import { HoverPreview } from './overlays'

export function Hero({ title, text, textClass, mockGap, bar, fill, children }) {
  const section = useRef(null)
  const media = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ wide: '(width >= 1024px)', narrow: '(width < 1024px)', reduce: '(prefers-reduced-motion: reduce)' }, ({ conditions }) => {
        if (conditions.reduce) return
        gsap.to(media.current, {
          y: conditions.wide ? 220 : 120,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: section.current.closest('section'), start: 'top top', end: 'bottom top', scrub: true },
        })
      })
    },
    { scope: section },
  )

  return (
    <Section className={clsx('overflow-hidden pt-96 lg:pt-128', fill && 'min-h-svh')} data-buybar-hide="">
      <div ref={section} className="flex flex-col">
        <div className="wrap flex flex-col items-center text-center">
          <p className="flex items-center gap-8 text-mono-sm text-foreground-muted">
            <span aria-hidden="true" className="size-8 bg-brand" />
            Team Suite
          </p>
          <HeadingWipe as="h1" mode="enter" text={title} className="mt-16 text-display" />
          <LineReveal mode="enter" delay={0.2} className={clsx('mt-16 text-body-lg text-foreground-muted', textClass)}>
            {text}
          </LineReveal>
          <FadeUp mode="enter" delay={0.3} className="mt-32 flex flex-col items-center gap-32">
            <div className="flex items-center gap-16 text-foreground-muted">
              {[['react', 'Candidates'], ['vue', 'Recruiters'], ['html5', 'Colleges']].map(([id, label]) => (
                <span key={id} className="text-accent-xs">{label}</span>
              ))}
              <span aria-hidden="true" className="size-6 bg-brand" />
              <span className="text-mono-sm">Price TBC</span>
            </div>
            <Button href="/contact">Book a demo</Button>
          </FadeUp>
        </div>
        <div className={clsx('wrap grid grid-cols-12 gap-x-24 lg:gap-x-32', mockGap)}>
          <div className="col-span-12 lg:col-span-10 lg:col-start-2">
            <div ref={media}>
              <FadeUp mode="enter" delay={0.5} y={24} className="border border-foreground/15 bg-surface shadow-[0_24px_64px_-24px_rgba(0,0,0,0.5)]">
                <div className="relative flex items-center gap-12 border-b border-foreground/15 px-16 py-12">
                  <div aria-hidden="true" className="flex gap-8">
                    <span className="size-8 bg-foreground/15" />
                    <span className="size-8 bg-foreground/15" />
                    <span className="size-8 bg-foreground/15" />
                  </div>
                  <div className="mx-auto flex w-full max-w-280 justify-center bg-foreground/6 px-12 py-4 text-accent-xs text-foreground/80">kareergrowth.com</div>
                  {bar}
                </div>
                {children}
              </FadeUp>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-120 bg-[linear-gradient(transparent,var(--background)_90%)] lg:h-180" />
    </Section>
  )
}

const LOGOS = [['customer-1', 'h-24'], ['customer-2', 'h-16'], ['customer-4', 'h-12'], ['customer-3', 'h-22']]

export function Logos() {
  return (
    <Section theme="light" className="pt-40 lg:pt-56">
      <HeadingWipe text="Customer logos to be added here" className="wrap text-center text-h4" />
      <Marquee speed={30} repeat={4} className="py-48">
        {LOGOS.map(([name, size]) => (
          <span key={name} className="flex h-24 items-center px-40 text-foreground-muted">
            <BrandLogo name={name} title="Customer logo" className={size} />
          </span>
        ))}
      </Marquee>
    </Section>
  )
}

/** feature cells listing every component; hovering a name shows its clip at the cursor */
export function Cells({ title, text, groups }) {
  const grid = useRef(null)
  const all = groups.flatMap((g) => g.items)
  const span = groups.length === 4 ? 'lg:col-span-3' : 'lg:col-span-6'
  return (
    <Section className="py-64 lg:py-160">
      <div className="wrap grid grid-cols-12 gap-x-24">
        <div className="col-span-12 flex min-w-0 flex-col gap-48 lg:col-span-10 lg:col-start-2 lg:gap-64">
          <div className="flex flex-col gap-16">
            <HeadingWipe text={title} className="text-h2" />
            <LineReveal className="max-w-550 text-body-lg text-foreground-muted">{text}</LineReveal>
          </div>
          <div ref={grid} className="rail grid grid-cols-12 gap-px border border-border bg-border max-md:border-0 max-md:bg-transparent!">
            {groups.map((group) => (
              <div key={group.label} data-iso-host className={clsx('col-span-12 flex flex-col gap-32 bg-background p-24 max-md:border max-md:border-border md:col-span-6 lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:p-40', span)}>
                <div className="h-160 min-w-0 md:h-200 lg:h-260">
                  <IsoFigure variant={group.figure} />
                </div>
                <div className="flex flex-col gap-8">
                  <h3 className="text-body font-bold">{group.label}</h3>
                  <p className="max-w-[44ch] text-body-sm text-foreground-muted">{group.line}</p>
                </div>
                <div className="flex flex-col gap-16">
                  <ul className="border-t border-border pt-12">
                    {group.items.map((item) => (
                      <li key={item.slug} data-hfp-index={all.indexOf(item)} className="cursor-default py-6 text-body-sm text-foreground-muted transition-colors duration-200 hover:text-foreground">
                        {item.name}
                      </li>
                    ))}
                  </ul>
                  <div aria-hidden="true" className="grid grid-cols-3 gap-8 md:hidden">
                    {group.items.map((item) => (
                      <img key={item.slug} src={item.cover} alt="" loading="lazy" className="aspect-[16/10] w-full border border-border object-cover" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <HoverPreview containerRef={grid} items={all} />
    </Section>
  )
}

export function Code({ title, text, code, filename }) {
  const copy = () => navigator.clipboard?.writeText(code)
  const action = 'flex items-center justify-center gap-8 py-12 text-body-sm transition-opacity hover:opacity-90'
  return (
    <Section className="py-64 lg:py-96">
      <div className="wrap grid grid-cols-12 gap-x-24 gap-y-40 lg:items-center">
        <div className="col-span-12 lg:col-span-4 lg:col-start-2">
          <p className="text-mono-sm text-foreground-muted">The flow</p>
          <HeadingWipe text={title} className="mt-16 text-h2" />
          <LineReveal className="mt-16 text-body text-foreground-muted">{text}</LineReveal>
        </div>
        <FadeUp className="col-span-12 min-w-0 border border-foreground/10 p-8 lg:col-span-5 lg:col-start-7">
          <div aria-hidden="true" className="mb-8 grid grid-cols-3 bg-foreground/4">
            {[['react', 'Candidates'], ['vue', 'Recruiters'], ['html5', 'Colleges']].map(([id, label], i) => (
              <span key={id} className={clsx('flex justify-center py-12', i ? 'text-foreground-muted' : 'bg-foreground/10')}>
                <span className="text-accent-xs leading-[14px]">{label}</span>
              </span>
            ))}
          </div>
          <div data-lenis-prevent className="[&_figcaption_button]:hidden [&_figure]:border-0 [&_pre]:max-h-200">
            <CodeBlock code={code} filename={filename} />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-8">
            <button type="button" onClick={copy} className={clsx(action, 'bg-foreground text-background')}>
              <Copy size={14} /> Copy list
            </button>
            <button type="button" onClick={copy} className={clsx(action, 'border border-foreground/10 bg-foreground/4')}>
              <Sparkle size={14} /> Copy for team
            </button>
          </div>
          <p className="mt-16 mb-8 flex items-center gap-6 px-8 text-accent-xs text-foreground-muted">
            <Info size={12} weight="fill" /> Illustrative only
          </p>
        </FadeUp>
      </div>
    </Section>
  )
}

export function Pricing({ name, bullets, media }) {
  return (
    <Section theme="light" data-buybar-hide="" className="py-64 lg:py-128">
      <div className="wrap grid grid-cols-12 gap-x-24">
        <div className="col-span-12 lg:col-span-10 lg:col-start-2">
          <p className="text-mono-sm text-foreground-muted">Pricing</p>
          <HeadingWipe text={'One suite.\nPricing on request.'} className="mt-16 text-h2" />
          <LineReveal className="mt-16 text-body-lg text-foreground-muted">Seats, billing and renewal are to be confirmed. Ask for a quote.</LineReveal>
          <FadeUp data-theme="dark" className="mt-40 grid lg:grid-cols-2">
            <div className="relative aspect-[3/2] overflow-hidden lg:aspect-auto">{media}</div>
            <div className="flex flex-col items-start gap-24 p-24 lg:p-40">
              <p className="flex items-center gap-8 text-mono-sm text-foreground-muted">
                <span aria-hidden="true" className="size-6 bg-brand" />
                {name}
              </p>
              <div>
                <p className="text-h2">
                  -- <s className="text-body font-normal text-foreground-muted">--</s>
                </p>
                <p className="mt-4 text-body-sm text-foreground-muted">Price TBC. Billing terms to be confirmed.</p>
              </div>
              <ul className="w-full divide-y divide-foreground/10 border-y border-foreground/10">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-10 py-12 text-body-sm text-foreground-muted">
                    <span aria-hidden="true" className="mt-6 size-6 shrink-0 bg-brand" />
                    {b}
                  </li>
                ))}
              </ul>
              <Button href="/contact">Book a demo</Button>
              <p className="text-body-sm text-foreground-muted">Separate from candidate access. Any bundle offer is still to be confirmed.</p>
            </div>
          </FadeUp>
        </div>
      </div>
    </Section>
  )
}

export function FinalCta() {
  return (
    <div data-buybar-hide="">
      <EndCta minimal title="Hire smarter. Place faster." text="One platform, every hire, every drive." actions={<Button href="/contact">Book a demo</Button>} />
    </div>
  )
}
