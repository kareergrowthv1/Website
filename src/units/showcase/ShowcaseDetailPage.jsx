import { useParams } from 'react-router'
import { ArrowSquareOutIcon } from '@phosphor-icons/react'
import { Button, LazyVideo, RollLabel, Section } from '../../components'
import { getItem } from '../../data/items'
import { NotFoundPage } from '../utility-pages'
import { sites } from './sites'
import { REDIRECTS } from '../flow-figures/specs'

const LINK = 'text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors duration-300 hover:decoration-foreground'

function LinkCard({ href, image, title, text }) {
  return (
    <a href={href} className="group flex h-full flex-col border border-foreground/10 bg-foreground/[0.02] transition-colors duration-400 ease-power3-out hover:border-foreground/40 hover:bg-foreground/5">
      <span className="relative block aspect-[16/10] overflow-hidden bg-foreground/[0.04]">
        <img src={image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
      </span>
      <span className="flex flex-col px-16 py-12">
        <span className="text-body-sm font-medium text-foreground transition-colors group-hover:text-brand">{title}</span>
        <span className="mt-6 text-body-sm text-foreground-muted">{text}</span>
      </span>
    </a>
  )
}

const Cards = ({ children }) => <div className="grid grid-cols-1 gap-12 md:grid-cols-2">{children}</div>

/** `slug` prop is only for the preview route; the app reads it from the URL */
export function ShowcaseDetailPage({ slug: forced }) {
  const params = useParams()
  const slug = forced ?? params.slug
  const site = sites.find((s) => s.slug === slug)
  if (!site) return <NotFoundPage />

  return (
    <Section theme="dark">
      <div className="mx-auto w-full max-w-[1600px] px-16 pt-120 sm:px-24 lg:px-64 lg:pt-136 lg:pb-48 max-lg:pb-32">
        <div className="grid grid-cols-12 gap-x-24">
          {/* key: moving between sites must remount the video */}
          <article key={slug} className="col-span-12 flex max-w-[980px] flex-col gap-80 pb-96 lg:col-span-9 lg:col-start-3 lg:gap-128">
            <header className="pt-12">
              <h1 className="text-h2">{site.title}</h1>
              <p className="mt-16 max-w-[600px] text-body text-foreground-reading">{site.description}</p>
            </header>

            <figure className="bg-surface p-12">
              <div className="relative aspect-[16/10] overflow-hidden bg-foreground/6">
                {site.video ? (
                  <LazyVideo src={site.video} poster={site.cover} className="absolute inset-0 size-full object-cover" />
                ) : (
                  <img src={site.image} alt={site.title} className="absolute inset-0 size-full object-cover" />
                )}
              </div>
            </figure>

            <div className="flex flex-wrap items-center gap-16">
              <a href={site.visit} target="_blank" rel="noopener noreferrer" className="btn btn-brand roll-host">
                <span className="btn-surface-layer h-32 px-10 lg:h-40 lg:px-14">
                  <ArrowSquareOutIcon size={14} aria-hidden="true" className="mr-6" />
                  <RollLabel>Visit site</RollLabel>
                </span>
              </a>
              <Button theme="surface" size="sm">Share yours</Button>
            </div>

            <section>
              <h2 className="text-h3">Who built it</h2>
              <dl className="mt-24 flex flex-col lg:mt-32">
                {site.rows.map(([term, value, href]) => (
                  <div key={term} className="grid grid-cols-12 gap-x-16 border-t border-foreground/10 py-16 first:border-t-0">
                    <dt className="col-span-12 text-body-sm font-medium md:col-span-4">{term}</dt>
                    <dd className="col-span-12 min-w-0 text-body-sm break-words text-foreground-muted md:col-span-8">
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>{value}</a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <span className="text-accent-xs text-foreground-muted">Features</span>
              <h2 className="mt-12 mb-16 text-h4">KareerGrowth features in it</h2>
              <Cards>
                {[...new Map(site.components.map(([c, text]) => [REDIRECTS[c] ?? c, text]))].filter(([c]) => getItem(c)).map(([c, text]) => ({ ...getItem(c), text })).map((c) => (
                  <LinkCard key={c.slug} href={`/products/${c.slug}`} image={c.cover} title={c.title} text={c.text} />
                ))}
              </Cards>
            </section>

            {site.awards && (
              <section>
                <h2 className="text-h3">Awards</h2>
                <div className="mt-24 flex flex-wrap gap-8 lg:mt-32">
                  {site.awards.map(([award]) => (
                    <span key={award} className="inline-flex h-32 max-w-full items-center border border-foreground/15 px-12 text-body-sm">
                      <span className="truncate">{award}</span>
                    </span>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="mb-24 text-h3 lg:mb-32">More from our stories</h2>
              <Cards>
                {site.more.map((m) => sites.find((s) => s.slug === m)).map((s) => (
                  <LinkCard key={s.slug} href={s.href} image={s.thumb} title={s.title} text={s.studio} />
                ))}
              </Cards>
            </section>
          </article>
        </div>
      </div>
    </Section>
  )
}
