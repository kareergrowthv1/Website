import { useEffect, useMemo, useState } from 'react'
import clsx from 'clsx'
import { ColumnsIcon, FunnelIcon, GridFourIcon, ListIcon } from '@phosphor-icons/react'
import { Button, FadeUp, HeadingWipe, LineReveal, Section } from '../../components'
import { getItem } from '../../data/items'
import { whenPageReady } from '../../lib/page'
import { EndCta } from '../closers'
import { FilterBar, MediaCard } from '../library'
import { ListView } from './ListView'
import { sites } from './sites'

const VIEWS = [
  { value: 'duo', label: 'Duo', icon: ColumnsIcon },
  { value: 'grid', label: 'Grid', icon: GridFourIcon },
  { value: 'list', label: 'List', icon: ListIcon },
]
const SORTS = [
  { value: 'new', label: 'Newest' },
  { value: 'featured', label: 'Featured' },
  { value: 'az', label: 'A to Z' },
]
const INDUSTRIES = [...new Set(sites.map((s) => s.industry))]
  .sort()
  .map((v) => ({ value: v, label: v, count: sites.filter((s) => s.industry === v).length }))

const haystack = new Map(
  sites.map((s) => [s.slug, [s.title, s.studio, s.description, ...s.components.map(([c]) => getItem(c)?.title)].join(' ').toLowerCase()]),
)

export function ShowcasePage() {
  const [industry, setIndustry] = useState('')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('new')
  const [view, setView] = useState('grid')
  const [ready, setReady] = useState(false)
  useEffect(() => whenPageReady(() => setReady(true)), [])

  const results = useMemo(() => {
    const q = query.toLowerCase().trim()
    const list = sites.filter((s) => (!industry || s.industry === industry) && haystack.get(s.slug).includes(q))
    // no site is flagged as featured at capture, so "Featured" equals "Newest" (the source order)
    return sort === 'az' ? list.sort((a, b) => a.title.localeCompare(b.title)) : list
  }, [industry, query, sort])

  const reset = () => {
    setIndustry('')
    setQuery('')
  }
  const tile = (i) => ({
    className: ready ? 'animate-[tile-in_0.8s_cubic-bezier(0.16,1,0.3,1)_both]' : 'opacity-0',
    style: { animationDelay: `${i * 0.04}s` },
  })
  const replayKey = [industry, query, sort, view].join('|')

  return (
    <Section theme="dark">
      <div className="wrap pt-128 pb-32 lg:pt-160 lg:pb-64">
        <div className="grid grid-cols-12 gap-x-24">
          <div className="col-span-12 lg:col-span-10 lg:col-start-2 lg:text-center">
            <HeadingWipe as="h1" mode="enter" text="KareerGrowth stories." className="mx-auto w-fit max-w-full text-h1" />
            <LineReveal mode="enter" delay={0.2} className="mx-auto mt-32 max-w-[508px] text-body-lg text-foreground-muted">
              Stories from teams on the KareerGrowth platform. Share yours and get it in front of the candidates, recruiters and colleges who use it.
            </LineReveal>
            <FadeUp mode="enter" delay={0.3} className="mt-32 flex lg:justify-center">
              <Button>Share your story</Button>
            </FadeUp>
          </div>
        </div>
      </div>

      <div className="pb-32">
        <div className="wrap pb-128">
          {!results.length ? (
            <div className="py-128 lg:text-center">
              <p className="mb-16 text-mono-sm text-foreground-muted">0 results</p>
              <h2 className="text-h3">{query ? `No matches for "${query}".` : 'No stories match those filters.'}</h2>
              <p className="mt-16 text-body text-foreground-muted">Try a shorter search or clear the filters.</p>
              <Button theme="light" size="sm" onClick={reset} className="mt-32">Reset filters</Button>
            </div>
          ) : view === 'list' ? (
            <ListView key={replayKey} sites={results} tile={tile} />
          ) : (
            <div key={replayKey} className={clsx('mt-24 grid grid-cols-1 sm:grid-cols-2', view === 'grid' ? 'gap-24 lg:grid-cols-4' : 'gap-32')}>
              {results.map((s, i) => (
                <div key={s.slug} {...tile(i)}>
                  {/* showcase cards have no hover arrow on the original; the arrow is the card's only .absolute span */}
                  <MediaCard href={s.href} cover={s.cover} video={s.video} title={s.title} chip={s.studio} meta={s.industry} className="[&_span.absolute]:hidden" />
                </div>
              ))}
            </div>
          )}
        </div>

        <FilterBar
          count={results.length}
          filters={[{ key: 'industry', label: 'All industries', icon: FunnelIcon, options: INDUSTRIES, value: industry, onChange: setIndustry }]}
          search={{ value: query, onChange: setQuery, placeholder: 'Search stories...' }}
          sort={{ value: sort, options: SORTS, onChange: setSort }}
          view={{ value: view, options: VIEWS, onChange: setView }}
          onReset={reset}
        />
      </div>

      <EndCta
        title="Tell us how you grew."
        text="Hired or got hired with KareerGrowth features? Share your story with us."
        actions={
          <>
            <Button>Share your story</Button>
            <Button href="/animations" theme="surface">Browse the platform</Button>
          </>
        }
      />
    </Section>
  )
}
