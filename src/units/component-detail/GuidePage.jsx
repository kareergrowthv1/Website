import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router'
import clsx from 'clsx'
import { CaretRightIcon, CopyIcon } from '@phosphor-icons/react'
import { BrandLogo, Button, CodeBlock, HeadingWipe, LazyVideo, LineReveal, Section } from '../../components'
import { getItem } from '../../data/items'
import { EndCta } from '../closers'
import { FlowFigure } from '../flow-figures'
import { REDIRECTS, hasSpec } from '../flow-figures/specs'
import { NotFoundPage } from '../utility-pages'
import { FRAMEWORKS } from './data'
import { GUIDES } from './guideCopy'

export function GuidePage(props) {
  const params = useParams()
  const slug = props.slug ?? params.slug
  const framework = FRAMEWORKS.find((f) => f.id === (props.framework ?? params.framework))
  const item = getItem(slug)
  if (!item && REDIRECTS[slug]) return <Navigate to={`/animations/${REDIRECTS[slug]}/${params.framework ?? props.framework ?? ''}`.replace(/\/$/, '')} replace />
  return item && framework ? <Guide key={`${slug}/${framework.id}`} item={item} fw={framework} /> : <NotFoundPage />
}

const code = (text) =>
  text.split('`').map((part, i) => (i % 2 ? <code key={i} className="bg-foreground/6 px-6 py-1 font-mono text-[0.85em] break-words text-foreground">{part}</code> : part))

const H2 = ({ children, className }) => <h2 className={clsx('text-h3', className)}>{children}</h2>

function CopyPage() {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(document.querySelector('[data-guide]').innerText)
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }}
      className="flex h-32 shrink-0 items-center gap-8 border border-foreground/15 px-12 text-accent-xs text-foreground-muted transition-colors duration-400 ease-power3-out hover:text-foreground"
    >
      <CopyIcon size={12} weight="fill" />
      {copied ? 'Copied' : 'Copy page'}
    </button>
  )
}

function Crumbs({ item, fw }) {
  const trail = [['Features', '/animations'], [item.title, `/animations/${item.slug}`], [fw.label]]
  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex flex-wrap items-center gap-x-10 gap-y-4 text-mono-sm text-foreground-muted">
        {trail.map(([label, href], i) => (
          <li key={label} className="flex items-center gap-10">
            {i > 0 && <CaretRightIcon size={10} weight="fill" />}
            {href ? (
              <a href={href} className="flex items-center gap-7 transition-colors duration-400 hover:text-foreground">
                <span className="size-6 bg-foreground/20" />
                {label}
              </a>
            ) : (
              <span aria-current="page" className="flex items-center gap-7 text-foreground">
                <span className="size-6 bg-brand" />
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

function Guide({ item, fw }) {
  const t = item.title
  const g = GUIDES[fw.id](t)
  const heading = `${t} for ${fw.label.toLowerCase()}.`
  const back = `/animations/${item.slug}`
  useEffect(() => {
    document.title = `${t} for ${fw.label.toLowerCase()} | KareerGrowth`
  }, [t, fw])

  return (
    <div data-theme="dark">
      <div data-guide>
        <Section className="wrap pt-96 pb-64 lg:pb-72">
          <div className="mx-auto max-w-760">
            <div className="flex items-start justify-between gap-16">
              <Crumbs item={item} fw={fw} />
              <CopyPage />
            </div>
            <div className="mt-24 flex items-center gap-12">
              <span className="flex size-36 items-center justify-center border border-foreground/15 bg-foreground/3">
                <BrandLogo name={fw.logo} title={fw.label} className="h-18" />
              </span>
              <span className="text-mono-sm text-foreground-muted">KareerGrowth for {fw.label.toLowerCase()}</span>
            </div>
            <HeadingWipe as="h1" mode="enter" text={heading} className="mt-20 text-h2" />
            <LineReveal mode="enter" delay={0.2} className="mt-16 text-body text-foreground-muted">{item.description}</LineReveal>
            <div className="mt-32 aspect-video border border-foreground/12 bg-foreground/3">
              {hasSpec(item.slug) ? (
                <div className="relative size-full">
                  <FlowFigure slug={item.slug} fill />
                </div>
              ) : (
                <LazyVideo src={item.video} poster={item.cover} aria-label={`${t} preview`} className="size-full object-cover" />
              )}
            </div>
          </div>
        </Section>

        <Section className="wrap pb-48">
          <div className="mx-auto flex max-w-760 flex-col gap-40">
            <section>
              <H2>Start using {t} in your workspace</H2>
              <p className="mt-24 max-w-663 text-prose text-foreground-reading lg:mt-32">{code(g.intro)}</p>
              <CodeBlock filename="LOGIN" code={`# Sign in to KareerGrowth:\n${g.install}`} className="mt-24" />
            </section>

            <section>
              <H2>Where it fits for {fw.label.toLowerCase()}</H2>
              <div className="mt-24 flex max-w-663 flex-col gap-24 text-prose text-foreground-reading lg:mt-32">
                {g.where.map((p) => (
                  <p key={p}>{code(p)}</p>
                ))}
              </div>
            </section>

            <section>
              <H2>Tips for {fw.label.toLowerCase()}</H2>
              <div className="mt-24 flex flex-col gap-24 lg:mt-32">
                {g.gotchas.map(([title, text]) => (
                  <div key={title} className="border-l-2 border-foreground/15 bg-foreground/4 px-16 py-12">
                    <h3 className="text-body-sm font-medium">{title}</h3>
                    <p className="mt-4 text-body-sm text-foreground-reading">{code(text)}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="border-t border-foreground/10 pt-32">
              <p className="mb-12 flex h-27 items-end text-accent-xs text-foreground-muted">FAQ</p>
              <h2 className="text-h5">Common questions</h2>
              <dl className="mt-16 flex flex-col gap-24">
                {g.faq.map(([q, a]) => (
                  <div key={q}>
                    <dt className="text-body-sm font-medium">{q}</dt>
                    <dd className="mt-6 text-body-sm text-foreground-muted">{code(a)}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="border-t border-foreground/10 pt-40">
              <h2 className="text-h4">Get started for {fw.label.toLowerCase()}</h2>
              <p className="mt-16 text-body text-foreground-muted">The full overview lives on the feature page, with the preview, common questions and related features, so you can see how it fits before you sign in.</p>
              <Button href={back} size="xs" className="mt-24">Open {t}</Button>
            </section>
          </div>
        </Section>
      </div>

      <EndCta
        eyebrow="KareerGrowth"
        title={'Every feature, for\nevery hiring team.'}
        text={`${t} is one of many KareerGrowth features for candidates, recruiters and colleges, all on the same platform.`}
        slugs={[item.slug, item.slug]}
        actions={
          <>
            <Button href={back}>Open {t}</Button>
            <Button href="/animations" theme="surface">Browse the platform</Button>
          </>
        }
      />
    </div>
  )
}
