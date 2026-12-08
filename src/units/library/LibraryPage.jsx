import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import clsx from 'clsx'
import { ColumnsIcon, CursorClickIcon, FunnelIcon, GridFourIcon, ListIcon } from '@phosphor-icons/react'
import { ArrowLink, Button, EmailForm, HeadingWipe, LineReveal, Section } from '../../components'
import { categories, interactions, items } from '../../data/items'
import { whenPageReady } from '../../lib/page'
import { scrollToTarget } from '../../lib/scroll'
import { EndCta } from '../closers'
import { MediaCard } from './MediaCard'
import { FilterBar } from './FilterBar'
import { ListView } from './ListView'

const PAGE = 12
const VIEW_KEY = 'kareergrowth_view_mode'
const VIEWS = [
  { value: 'duo', label: 'Duo', icon: ColumnsIcon },
  { value: 'grid', label: 'Grid', icon: GridFourIcon },
  { value: 'list', label: 'List', icon: <ListIcon size={16} aria-hidden="true" /> },
]
const SORTS = [
  { value: 'hot', label: 'Popular' },
  { value: 'new', label: 'Newest' },
  { value: 'saved', label: 'Most Saved' },
]
const SORT_BY = {
  hot: (a, b) => b.views - a.views,
  new: (a, b) => b.publishedAt.localeCompare(a.publishedAt),
  saved: (a, b) => b.saves - a.saves,
}
const CATEGORY_OPTIONS = categories.map((c) => ({ value: c.slug, label: c.label, count: c.count }))
const FREE_COUNT = items.filter((i) => i.free).length
const haystack = new Map(
  items.map((i) => [i.slug, [i.title, i.description, i.category, categories.find((c) => c.slug === i.category)?.label, ...i.keywords].join(' ').toLowerCase()]),
)
const matches = (slug, tokens) => {
  const hay = haystack.get(slug)
  return tokens.every((t) => hay.includes(t) || (t.length > 3 && t.endsWith('s') && hay.includes(t.slice(0, -1))))
}

const FAQ = [
  ['What is KareerGrowth?', 'KareerGrowth by SystemMindz is an AI-powered hiring, assessment and career growth platform. It brings candidate screening, skill assessments, mock interviews, resume tools, application tracking and campus placement workflows together, so candidates, recruiters and colleges can work in one place.'],
  ['Who is KareerGrowth for?', 'Candidates, recruiters and colleges. Candidates build resumes, practise interviews and track applications. Recruiters screen, assess and shortlist. Colleges coordinate campus drives, run proctored assessments and follow placement progress.'],
  ['Does it work with other tools?', 'Yes. There are integrations for LinkedIn, Indeed, Naukri, Shine, Zoho Recruit, Slack, WhatsApp Business, Gmail, Google Calendar and Google Meet.'],
  ['What does KareerGrowth cost?', "Pricing to be confirmed. Book a demo and the team will walk you through the options for your hiring, assessment or placement workflow."],
]

/** URL is the source of truth for filters; typed search is local and written back after 300ms */
function useFilters() {
  const [params, setParams] = useSearchParams()
  const urlQuery = params.get('search') ?? ''
  const [query, setQuery] = useState(urlQuery)
  const written = useRef(urlQuery)
  const timer = useRef(0)

  // read the live URL so a delayed search write never drops a newer filter
  const update = (patch) => {
    const next = new URLSearchParams(window.location.search)
    for (const [k, v] of Object.entries(patch)) v ? next.set(k, v) : next.delete(k)
    setParams(next, { replace: true })
  }

  useEffect(() => {
    if (urlQuery === written.current) return
    clearTimeout(timer.current)
    written.current = urlQuery
    setQuery(urlQuery)
  }, [urlQuery])
  useEffect(() => () => clearTimeout(timer.current), [])

  return {
    category: params.get('category') ?? '',
    interaction: params.get('interaction') ?? '',
    free: params.get('free') === '1',
    sort: SORT_BY[params.get('sort')] ? params.get('sort') : '',
    query,
    update,
    search(value) {
      setQuery(value)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => {
        written.current = value
        update({ search: value })
      }, 300)
    },
    reset() {
      clearTimeout(timer.current)
      written.current = ''
      setQuery('')
      update({ category: '', interaction: '', free: '', search: '', sort: '' })
    },
  }
}

function Band() {
  return (
    <div className="col-span-full py-32 lg:py-48">
      <div className="mx-auto flex max-w-[640px] flex-col gap-16">
        <h2 className="text-h3">
          Screening, interviews, tracking.<span className="block">Get started.</span>
        </h2>
        <EmailForm button="Send it to me" />
      </div>
    </div>
  )
}

function Empty({ query, onReset }) {
  return (
    <div className="grid grid-cols-12 gap-x-24 py-128 text-center">
      <div className="col-span-12 flex flex-col items-center lg:col-span-8 lg:col-start-3">
        <p className="mb-16 text-mono-sm text-foreground-muted">0 results</p>
        <h2 className="text-h3">{query ? `No matches for "${query}".` : 'No features match those filters.'}</h2>
        <p className="mt-16 text-body text-foreground-muted">
          Try a shorter search or clear the filters.{query && ' If it should exist, tell us - requests steer what ships next.'}
        </p>
        <div className="mt-32 flex flex-wrap items-center justify-center gap-24">
          <Button theme="light" size="sm" onClick={onReset}>Reset filters</Button>
          {query && <ArrowLink href="/roadmap" className="text-body-lg text-foreground-muted">Suggest it on the roadmap</ArrowLink>}
        </div>
      </div>
    </div>
  )
}

export function LibraryPage() {
  const f = useFilters()
  const query = f.query.trim()
  const [view, setView] = useState(() => {
    const saved = sessionStorage.getItem(VIEW_KEY)
    return VIEWS.some((v) => v.value === saved) ? saved : 'grid'
  })
  const [ready, setReady] = useState(false)
  useEffect(() => whenPageReady(() => setReady(true)), [])

  const results = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean)
    const list = items.filter(
      (i) =>
        (!f.category || i.category === f.category) &&
        (!f.interaction || i.interaction.includes(f.interaction)) &&
        (!f.free || i.free) &&
        matches(i.slug, tokens),
    )
    return f.sort ? list.sort(SORT_BY[f.sort]) : list
  }, [f.category, f.interaction, f.free, f.sort, query])

  // lazy batches of 12, reset on any filter change
  const filterKey = [f.category, f.interaction, f.free, f.sort, query].join('|')
  const [batch, setBatch] = useState({ key: filterKey, n: PAGE })
  const limit = batch.key === filterKey ? batch.n : PAGE
  const sentinel = useRef(null)
  useEffect(() => {
    let timer = 0
    const check = () => {
      timer = 0
      if (limit < results.length && sentinel.current && sentinel.current.getBoundingClientRect().top - window.innerHeight < 1500)
        setBatch({ key: filterKey, n: limit + PAGE })
    }
    const onScroll = () => {
      timer ||= setTimeout(check, 150)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [limit, filterKey, results.length])

  const count = useRef(results.length)
  useEffect(() => {
    if (count.current === results.length) return
    count.current = results.length
    if (window.scrollY > 0) scrollToTarget(0, { duration: 1.2, easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)) })
  }, [results.length])

  const changeView = (v) => {
    sessionStorage.setItem(VIEW_KEY, v)
    setView(v)
  }

  const shown = results.slice(0, limit)
  // remounting the list replays the entrance when the first 9 results or the view change
  const replayKey = view + results.slice(0, 9).map((i) => i.slug).join()
  const tile = (i) => ({
    className: ready ? 'animate-[tile-in_0.8s_cubic-bezier(0.16,1,0.3,1)_both]' : 'opacity-0',
    style: { animationDelay: `${(i % PAGE) * 0.04}s` },
  })
  const bandAt = Math.min(8, shown.length) - 1

  return (
    <Section theme="dark">
      <div className="wrap pt-128 pb-32 lg:pt-160 lg:pb-64">
        <div className="grid grid-cols-12 gap-x-24">
          <div className="col-span-12 lg:col-span-10 lg:col-start-2 lg:text-center">
            <HeadingWipe as="h1" mode="enter" text={'Hiring features,\nfor every team.'} className="mx-auto max-w-[9.55em] text-h1" />
            <LineReveal mode="enter" delay={0.2} className="mx-auto mt-32 max-w-[28.5em] text-body-lg text-foreground-muted">
              AI hiring, assessment and career growth features in one platform. Tools for candidates, recruiters and colleges - resume building, screening, mock interviews, application tracking. Start where you need.
            </LineReveal>
          </div>
        </div>
      </div>

      <div>
        <div className="wrap pb-128">
          {!results.length ? (
            <Empty query={query} onReset={f.reset} />
          ) : view === 'list' ? (
            <ListView key={replayKey} items={shown} tile={tile} />
          ) : (
            <div key={replayKey} className={clsx('mt-24 grid grid-cols-1 sm:grid-cols-2', view === 'grid' ? 'gap-24 lg:grid-cols-4' : 'gap-32')}>
              {shown.map((item, i) => (
                <Fragment key={item.slug}>
                  <div {...tile(i)}>
                    <MediaCard item={item} />
                  </div>
                  {i === bandAt && <Band />}
                </Fragment>
              ))}
            </div>
          )}
          {limit < results.length && <div ref={sentinel} aria-hidden="true" className="mt-48 h-32" />}
        </div>

        <FilterBar
          className="mb-32"
          count={results.length}
          filters={[
            { key: 'category', label: 'All categories', icon: FunnelIcon, options: CATEGORY_OPTIONS, value: f.category, onChange: (v) => f.update({ category: v }) },
            { key: 'interaction', label: 'Any interaction', icon: CursorClickIcon, options: interactions, value: f.interaction, onChange: (v) => f.update({ interaction: v }) },
          ]}
          toggle={{ label: 'Core', count: FREE_COUNT, value: f.free, onChange: (v) => f.update({ free: v ? '1' : '' }) }}
          search={{ value: f.query, onChange: f.search, placeholder: 'Search features...' }}
          sort={{ value: f.sort, options: SORTS, onChange: (v) => f.update({ sort: v }) }}
          view={{ value: view, options: VIEWS, onChange: changeView }}
          onReset={f.reset}
        />
      </div>

      <div className="wrap py-96 lg:py-128">
        <div className="grid grid-cols-12 gap-x-24">
          <div className="col-span-12 lg:col-span-8 lg:col-start-3">
            <h2 className="text-h4">FAQ</h2>
            <dl className="mt-8">
              {FAQ.map(([q, a]) => (
                <div key={q} className="border-t py-20 first:mt-16">
                  <dt className="text-body font-medium">{q}</dt>
                  <dd className="mt-8 max-w-[64ch] text-body-sm text-foreground-reading">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <EndCta
        title={"Find the feature\nyour hiring team needs."}
        text="Browse the platform, pick a feature, and start with it in your own workspace."
        actions={
          <>
            <Button href="/pricing">Get KareerGrowth</Button>
            <Button href="/animations" theme="surface">Browse the platform</Button>
          </>
        }
      />
    </Section>
  )
}
