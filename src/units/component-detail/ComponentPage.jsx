import { useEffect, useMemo } from 'react'
import { Navigate, useParams } from 'react-router'
import clsx from 'clsx'
import { CaretDownIcon, CaretLeftIcon, CaretRightIcon, LockSimpleIcon } from '@phosphor-icons/react'
import { Button, Section } from '../../components'
import { categories, getItem, items } from '../../data/items'
import { MediaCard } from '../library'
import { REDIRECTS } from '../flow-figures/specs'
import { NotFoundPage } from '../utility-pages'
import { parsePage, useBlocks } from './data'
import { Guides, MailBox, PackStrip } from './parts'
import { PreviewFrame } from './PreviewFrame'
import { TIMELINES, Timeline } from './Timeline'
import { Aside } from './Aside'

export function ComponentPage(props) {
  const params = useParams()
  const slug = props.slug ?? params.slug
  const item = getItem(slug)
  if (!item && REDIRECTS[slug]) return <Navigate to={`/animations/${REDIRECTS[slug]}`} replace />
  return item ? <Detail key={slug} item={item} /> : <NotFoundPage />
}

const Eyebrow = ({ children }) => (
  <p className="mb-12 flex h-27 items-end text-accent-xs text-foreground-muted">{children}</p>
)

/** the same offer, placed inside the column below 1024px */
function OnMobile({ item, pack }) {
  return (
    <div className="flex flex-col items-start border border-foreground/10 p-24 lg:hidden">
      <p className="mb-12 text-accent-xs text-foreground-muted">On mobile</p>
      {item.free && <span className="mb-16 flex h-24 items-center bg-brand px-8 text-accent-xs font-medium text-ink">Core</span>}
      <p className="mb-16 text-body font-medium">{item.free ? `${item.title} is part of KareerGrowth.` : 'Get started with the platform.'}</p>
      {!item.free && <PackStrip pack={pack} />}
      <p className={clsx('mb-16 text-body-sm text-foreground-muted', !item.free && 'mt-16')}>
        Create an account to try it in your workspace.
      </p>
      <MailBox button="Send it to me" size="xs" />
    </div>
  )
}

function Body({ item, page }) {
  const timeline = TIMELINES[item.slug]
  return (
    <div className="grid grid-cols-12 gap-x-24">
      <div className="col-span-12 flex min-w-0 flex-col gap-32 lg:col-span-7 lg:col-start-3">
        <PreviewFrame item={item} />
        {timeline && <Timeline data={timeline} />}

        {/* the source is members only: nothing is shown or invented */}
        <div className="border border-foreground/10 bg-foreground/2">
          <p className="flex h-80 items-center justify-center gap-10 px-16 text-body-sm text-foreground-muted">
            <LockSimpleIcon size={14} weight="fill" className="shrink-0" />
            The full details of {item.title} are locked.
          </p>
          <a href="/contact" className="flex h-37 items-center justify-center gap-6 border-t border-foreground/10 text-[13px] text-foreground-muted transition-colors duration-300 ease-expo-out hover:bg-foreground/4 hover:text-foreground">
            <CaretDownIcon size={12} weight="fill" />
            Book a demo
          </a>
        </div>

        <OnMobile item={item} pack={page.pack} />

        <p className="flex items-center gap-8 text-accent-xs lg:mt-40">
          <span className="size-8 bg-brand" />A SystemMindz original.
        </p>

        {page.craft.length > 0 && (
          <section className="-mt-4 pt-16">
            <Eyebrow>The craft</Eyebrow>
            <h2 className="mb-16 text-h4">How it's built.</h2>
            <div className="flex flex-col gap-16 text-body text-foreground-reading">
              {page.craft.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {page.install.length > 0 && (
          <section className="border-t border-foreground/10 pt-32">
            <Eyebrow>Required</Eyebrow>
            <h2 className="mb-16 text-h4">What you'll need.</h2>
            <div className="grid grid-cols-3 gap-x-12">
              <div className="min-w-0">
                <p className="mb-8 text-mono-sm text-foreground-muted">Install</p>
                <ul className="flex flex-wrap gap-8">
                  {page.install.map((t) => (
                    <li key={t} className="max-w-full bg-foreground/6 px-8 py-4 text-accent-xs break-words">{t}</li>
                  ))}
                </ul>
              </div>
              {page.concepts.length > 0 && (
                <div className="min-w-0">
                  <p className="mb-8 text-mono-sm text-foreground-muted">Concepts</p>
                  <ul className="flex flex-wrap gap-8">
                    {page.concepts.map((c) => (
                      <li key={c.label} className="max-w-full">
                        <a href={c.href} className="block bg-foreground/5 px-10 py-6 text-accent-xs break-words text-foreground-muted transition-colors duration-300 hover:bg-foreground/10 hover:text-foreground">{c.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        <section className="border-t border-foreground/10 pt-32">
          <div className="flex flex-col items-start gap-12 bg-foreground/4 p-20">
            <span className="flex size-32 items-center justify-center bg-foreground/10">
              <LockSimpleIcon size={14} weight="fill" />
            </span>
            <p className="text-body font-medium">Full details are available after sign-in.</p>
            <p className="text-body-sm text-foreground-reading">Book a demo to see the feature in your own hiring workflow.</p>
            <div className="flex items-center gap-24">
              <Button href="/contact" theme="light" size="sm">Book a demo</Button>
              <span className="text-accent-xs text-foreground-muted">-- · Price to be confirmed</span>
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-16 text-h4">Frequently asked</h2>
          <dl>
            {page.faq.map((f) => (
              <div key={f.q} className="border-t border-foreground/10 py-20">
                <dt className="text-body font-medium">{f.q}</dt>
                <dd className="mt-8 max-w-530 text-body-sm text-foreground-reading">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <aside aria-label="Customize" className="col-span-12 mt-32 min-w-0 lg:col-span-3 lg:col-start-10 lg:mt-0 lg:flex lg:flex-col">
        <Aside item={item} page={page} />
      </aside>
    </div>
  )
}

function Pager({ item }) {
  const i = items.indexOf(item)
  const prev = items[(i - 1 + items.length) % items.length]
  const next = items[(i + 1) % items.length]
  const link = 'flex h-42 min-w-0 items-center gap-8 px-16 text-accent-xs transition-colors duration-300 ease-expo-out hover:bg-foreground/6'
  return (
    <div className="pointer-events-none sticky bottom-24 z-[90] flex justify-center px-16">
      <nav aria-label="Features" data-theme="dark" className="pointer-events-auto flex max-w-full divide-x divide-foreground/10 !bg-surface">
        <a href={`/animations/${prev.slug}`} aria-label={`Previous: ${prev.title}`} className={link}>
          <CaretLeftIcon size={14} weight="fill" />
          <span className="max-w-116 truncate max-md:hidden">{prev.title}</span>
        </a>
        <a href="/animations" className={clsx(link, 'whitespace-nowrap')}>Browse all {items.length}</a>
        <a href={`/animations/${next.slug}`} aria-label={`Next: ${next.title}`} className={link}>
          <span className="max-w-116 truncate max-md:hidden">{next.title}</span>
          <CaretRightIcon size={14} weight="fill" />
        </a>
      </nav>
    </div>
  )
}

function Detail({ item }) {
  const blocks = useBlocks(item.slug)
  const page = useMemo(() => blocks && parsePage(blocks, item.slug), [blocks, item.slug])
  useEffect(() => {
    document.title = `${item.title} | KareerGrowth`
  }, [item])

  return (
    <div data-theme="dark">
      <Section className="wrap pt-96 pb-16 lg:pb-24">
        <div className="grid grid-cols-12 gap-x-24">
          <header className="col-span-12 flex flex-col gap-16 lg:col-span-10 lg:col-start-3">
            <h1 className="max-w-[20ch] text-h1">{item.title}</h1>
            <div className="flex flex-col gap-16 lg:flex-row lg:items-end lg:justify-between lg:gap-32">
              <p className="max-w-600 text-body-sm text-foreground-muted">{item.description}</p>
              <Guides slug={item.slug} />
            </div>
            <p className="text-body-sm text-foreground-muted">
              One of many <a href="/animations" className="text-link text-foreground">features</a> on the KareerGrowth platform.
            </p>
          </header>
        </div>
      </Section>

      <Section className="wrap min-h-svh pb-32 lg:pb-64">{page && <Body item={item} page={page} />}</Section>

      {page && (
        <Section className="wrap border-t border-foreground/10 py-64">
          <Eyebrow>Related</Eyebrow>
          <h2 className="text-h4">Related features.</h2>
          <div className="mt-48 grid grid-cols-12 gap-24">
            {page.related.map((r) => (
              <div key={r.slug} className="col-span-12 md:col-span-6 lg:col-span-4">
                <MediaCard item={r} />
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section className="wrap border-t border-foreground/10 py-32">
        <div className="flex flex-wrap items-center gap-x-24 gap-y-16">
          <span className="text-accent-xs text-foreground-muted">Browse by category</span>
          <ul className="flex flex-wrap gap-8">
            {categories.map((c) => (
              <li key={c.slug}>
                <a href={`/animations?category=${c.slug}`} className="flex items-center gap-8 bg-foreground/6 px-12 py-8 text-accent-xs transition-colors duration-300 ease-expo-out hover:bg-foreground/12">
                  {c.slug === item.category && <span className="size-8 bg-brand" />}
                  {c.label}
                  <span className="text-foreground-muted">{c.count}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Pager item={item} />
    </div>
  )
}
