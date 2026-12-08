import { useEffect, useState } from 'react'
import clsx from 'clsx'
import { Button, FadeUp, HeadingWipe, LineReveal, Section, Segmented } from '../../components'
import { scrollToTarget } from '../../lib/scroll'
import { FaqAccordion } from './FaqAccordion'
import { EndCta } from './EndCta'
import { faqGroups } from './faqData'

const TOPICS = faqGroups.map((g) => ({ value: g.id, label: g.label }))
// room above a group after a jump: header (+ topic bar below 1024) + 24
const clearance = () => (window.innerWidth >= 1024 ? 112 : 154)

function useActiveGroup() {
  const [active, setActive] = useState(TOPICS[0].value)
  useEffect(() => {
    const spy = () => {
      const passed = faqGroups.filter((g) => document.getElementById(`faq-${g.id}`).getBoundingClientRect().top <= clearance() + 40)
      setActive((passed.at(-1) ?? faqGroups[0]).id)
    }
    spy()
    window.addEventListener('scroll', spy, { passive: true })
    return () => window.removeEventListener('scroll', spy)
  }, [])
  return active
}

const go = (id) => scrollToTarget(`#faq-${id}`, { duration: 1, offset: -clearance() })

export function FaqPage() {
  const active = useActiveGroup()
  return (
    <>
      <Section className="pt-144 pb-64 lg:pt-200 lg:pb-96">
        <div className="wrap flex flex-col items-start gap-24">
          <HeadingWipe as="h1" mode="enter" text="Questions and answers." className="text-h1" />
          <LineReveal mode="enter" delay={0.2} className="max-w-[466px] text-body-lg text-foreground-muted">
            Answers about KareerGrowth: mock interviews, resumes, job search and integrations. If your question is not here, write to us.
          </LineReveal>
        </div>
      </Section>

      <Section className="pb-96 lg:pb-160">
        <div className="wrap lg:grid lg:grid-cols-12 lg:gap-x-24">
          <div data-sticky className="sticky top-[var(--sticky-top)] z-20 -mx-16 bg-background px-16 sm:-mx-24 sm:px-24 lg:hidden">
            <Segmented label="Topics" options={TOPICS} value={active} onChange={go} className="w-full" />
          </div>

          <aside className="hidden lg:col-span-2 lg:block">
            <nav data-sticky aria-label="Topics" className="sticky top-[var(--sticky-top)] pb-16">
              <span className="block text-accent-xs text-foreground-muted">Topics</span>
              <ul className="mt-12">
                {TOPICS.map((t) => (
                  <li key={t.value}>
                    <button
                      type="button"
                      onClick={() => go(t.value)}
                      aria-current={active === t.value ? 'true' : undefined}
                      className={clsx(
                        'flex min-h-32 w-full items-center border-l py-4 pl-16 text-left text-body-sm transition-colors duration-400 ease-power3-out',
                        active === t.value ? 'border-brand text-foreground' : 'border-foreground/20 text-foreground-reading/75 hover:text-foreground',
                      )}
                    >
                      {t.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="lg:col-span-9 lg:col-start-4">
            {faqGroups.map((g) => (
              <div key={g.id} id={`faq-${g.id}`} className="grid grid-cols-9 content-start gap-x-24 gap-y-32 border-t border-foreground/15 py-48 first:border-t-0 lg:py-64 lg:first:pt-0">
                <div className="col-span-9 lg:col-span-2">
                  <FadeUp data-sticky className="flex flex-col gap-12 lg:sticky lg:top-[var(--sticky-top)]">
                    <h2 className="text-h4">{g.label}</h2>
                    <p className="text-body-sm text-foreground-muted">{g.lead}</p>
                  </FadeUp>
                </div>
                <FadeUp className="col-span-9 lg:col-span-5 lg:col-start-5">
                  <FaqAccordion items={g.items} />
                </FadeUp>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <EndCta
        title="That covers it."
        text="If something slipped through, write to us. Otherwise the platform is ready for your next hire."
        actions={
          <>
            <Button href="/contact">Book a demo</Button>
            <Button href="/contact" theme="surface">
              Write us
            </Button>
          </>
        }
      />
    </>
  )
}
