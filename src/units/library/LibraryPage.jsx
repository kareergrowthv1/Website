import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import clsx from 'clsx'
import { ColumnsIcon, CursorClickIcon, FunnelIcon, GridFourIcon, ListIcon } from '@phosphor-icons/react'
import { Button, Section, PageHeader } from '../../components'
import { categories, interactions, items } from '../../data/items'
import { whenPageReady } from '../../lib/page'
import { scrollToTarget } from '../../lib/scroll'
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
const haystack = new Map(
  items.map((i) => [i.slug, [i.title, i.description, i.category, categories.find((c) => c.slug === i.category)?.label, ...i.keywords].join(' ').toLowerCase()]),
)
const matches = (slug, tokens) => {
  const hay = haystack.get(slug)
  return tokens.every((t) => hay.includes(t) || (t.length > 3 && t.endsWith('s') && hay.includes(t.slice(0, -1))))
}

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
      update({ category: '', interaction: '', search: '', sort: '' })
    },
  }
}

function Empty({ query, onReset }) {
  return (
    <div className="grid grid-cols-12 gap-x-24 py-128 text-center">
      <div className="col-span-12 flex flex-col items-center lg:col-span-8 lg:col-start-3">
        <p className="mb-16 text-mono-sm text-foreground-muted">0 results</p>
        <h2 className="text-h3">{query ? `No matches for "${query}".` : 'No features match those filters.'}</h2>
        <p className="mt-16 text-body text-foreground-muted">
          Try a shorter search or clear the filters.
        </p>
        <div className="mt-32 flex flex-wrap items-center justify-center gap-24">
          <Button theme="light" size="sm" onClick={onReset}>Reset filters</Button>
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
        matches(i.slug, tokens),
    )
    return f.sort ? list.sort(SORT_BY[f.sort]) : list
  }, [f.category, f.interaction, f.sort, query])

  // lazy batches of 12, reset on any filter change
  const filterKey = [f.category, f.interaction, f.sort, query].join('|')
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

  return (
    <Section theme="dark">
      <div className="wrap pt-128 pb-32 lg:pt-160 lg:pb-64">
        <PageHeader title={'Hiring features,\nfor every team.'}>
          AI hiring, assessment and career growth features in one platform. Tools for candidates, recruiters and colleges - resume building, screening, mock interviews, application tracking. Start where you need.
        </PageHeader>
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
                <div key={item.slug} {...tile(i)}>
                    <MediaCard item={item} />
                  </div>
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
          search={{ value: f.query, onChange: f.search, placeholder: 'Search features...' }}
          sort={{ value: f.sort, options: SORTS, onChange: (v) => f.update({ sort: v }) }}
          view={{ value: view, options: VIEWS, onChange: changeView }}
          onReset={f.reset}
        />
      </div>

    </Section>
  )
}
