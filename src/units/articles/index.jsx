// Docs-like pages. Each page is data (./data/<path>.json) rendered by one shell.
import { use, useMemo } from 'react'
import { useParams } from 'react-router'
import { NotFoundPage } from '../utility-pages'
import { loadPage } from './data'
import { Shell } from './Shell'
import { ArticleHeader } from './ArticleHeader'
import { Blocks } from './Blocks'

const KINDS = { learn: 'learn', patterns: 'patterns', compare: 'compare', alternatives: 'alternatives', docs: 'docs', developers: 'docs' }
const EMAIL = ['docs', 'patterns', 'compare', 'alternatives']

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
      <Shell kind={kind} current={path} toc={toc} email={EMAIL.includes(root)} wide={data.body.some((b) => b.t === 'steps')}>
        <article className="flex min-w-0 flex-col gap-80 pb-96 lg:gap-128">
          <ArticleHeader data={data} path={path} />
          <Blocks list={data.body} pageKey={pageKey} />
        </article>
      </Shell>
    </>
  )
}

function Article({ pageKey }) {
  const promise = loadPage(pageKey)
  if (!promise) return <NotFoundPage />
  return <Loaded key={pageKey} pageKey={pageKey} promise={promise} />
}

export const DocsHubPage = () => <Article pageKey="docs" />
export const DocPage = () => {
  const { section, slug } = useParams()
  return <Article pageKey={`docs/${section}/${slug}`} />
}
export const LearnHubPage = () => <Article pageKey="learn" />
export const LearnTrackPage = () => <Article pageKey={`learn/${useParams().track}`} />
export const LessonPage = () => {
  const { track, slug } = useParams()
  return <Article pageKey={`learn/${track}/${slug}`} />
}
export const PatternsPage = () => <Article pageKey="patterns" />
export const PatternPage = () => <Article pageKey={`patterns/${useParams().slug}`} />
export const CompareHubPage = () => <Article pageKey="compare" />
export const ComparePage = () => <Article pageKey={`compare/${useParams().slug}`} />
export const AlternativesHubPage = () => <Article pageKey="alternatives" />
export const AlternativePage = () => <Article pageKey={`alternatives/${useParams().slug}`} />
export const DevelopersPage = () => <Article pageKey="developers" />
export const LegalPage = ({ doc = 'terms' }) => <Article pageKey={doc} />
