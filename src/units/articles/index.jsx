// Docs-like pages. Each page is data (./data/<path>.json) rendered by one shell.
import { use, useDeferredValue, useMemo } from 'react'
import { useLocation } from 'react-router'
import { NotFoundPage } from '../utility-pages'
import { loadPage } from './data'
import { Shell } from './Shell'
import { ArticleHeader } from './ArticleHeader'
import { Blocks } from './Blocks'

const KINDS = { learn: 'learn', patterns: 'patterns', compare: 'compare', integrations: 'integrations', docs: 'docs', developers: 'docs' }
const EMAIL = ['docs', 'patterns', 'compare', 'integrations']

const headings = (list) => list.flatMap((b) => (b.t === 'section' || b.t === 'track' ? [[b.id, b.h2]] : b.t === 'tracks' ? headings(b.c) : []))

function Loaded({ pageKey, promise }) {
  const data = use(promise)
  const toc = useMemo(() => headings(data.body), [data])
  const root = pageKey.split('/')[0]
  const kind = KINDS[root] ?? 'legal'
  const path = `/${pageKey}`
  return (
    <>
      <title>{data.title}</title>
      <Shell kind={kind} current={path} toc={toc} email={EMAIL.includes(root)} wide={pageKey === 'learn' || data.body.some((b) => b.t === 'steps')}>
        <article key={pageKey} className="flex min-w-0 flex-col gap-80 pb-96 lg:gap-128">
          <ArticleHeader data={data} path={path} />
          <Blocks list={data.body} pageKey={pageKey} />
        </article>
      </Shell>
    </>
  )
}

/** one component for every article route, so the shell (and its left nav) stays mounted between pages */
export function ArticlePage() {
  // keeps the current page on screen while the next one's data loads
  const pageKey = useDeferredValue(useLocation().pathname.replace(/^\/|\/$/g, ''))
  const promise = loadPage(pageKey)
  if (!promise) return <NotFoundPage />
  return <Loaded pageKey={pageKey} promise={promise} />
}
