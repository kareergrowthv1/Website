import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Buildings, FacebookLogo, GraduationCap, InstagramLogo, LinkedinLogo, UsersThree, YoutubeLogo } from '@phosphor-icons/react'
import { Button, Container } from '../../components'

// "About us" section. Every sentence is existing KareerGrowth copy (see the report for sources);
// nothing here states a year, team size, name, count or award.
const HEADLINE = 'We bridge the gap between student education and employment.'
const STORY =
  'KareerGrowth by SystemMindz is an AI-powered hiring, assessment and career growth platform. It brings candidate screening, skill assessments, mock interviews, resume tools, application tracking and campus placement workflows together, so candidates, recruiters and colleges can work in one place.'

// Real profile URLs go here. No company profile URLs exist anywhere in the repos yet, so an empty
// url renders the icon as a disabled "coming soon" placeholder (no link). Fill in to enable.
const SOCIAL_LINKS = [
  { name: 'Instagram', Icon: InstagramLogo, url: '' },
  { name: 'LinkedIn', Icon: LinkedinLogo, url: '' },
  { name: 'Facebook', Icon: FacebookLogo, url: '' },
  { name: 'YouTube', Icon: YoutubeLogo, url: '' },
]

const PILLARS = [
  { Icon: GraduationCap, title: 'Students', line: 'Practise with AI in conversation, coding and aptitude rounds, then read your report.', href: '/students', cta: 'For students' },
  { Icon: UsersThree, title: 'Recruiters', line: 'Keep jobs, resumes, candidates and hiring stages in one applicant tracking system.', href: '/vue', cta: 'For recruiters' },
  { Icon: Buildings, title: 'Colleges', line: 'Registrations, invitations and outcomes sit in one connected workspace.', href: '/nuxt', cta: 'For colleges' },
]

// reveal-once flag: flips true when the section is ~25% in view
function useInView(ref) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') { setShown(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect() } }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return shown
}

const rise = (shown, delay = 0) => ({
  className: `transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${shown ? 'translate-y-0 opacity-100' : 'translate-y-[14px] opacity-0'}`,
  style: { transitionDelay: `${delay}ms` },
})

export function AboutUsCards() {
  const ref = useRef(null)
  const shown = useInView(ref)
  const words = HEADLINE.split(' ')

  return (
    <section ref={ref} aria-labelledby="about-title" className="relative isolate overflow-x-clip py-64 text-white lg:flex lg:min-h-svh lg:items-center lg:py-0">

      <Container className="flex w-full flex-col gap-32 lg:gap-28 lg:pt-[calc(var(--header-h)+var(--banner-h)+16px)] lg:pb-24">
        <div className="flex flex-col gap-16 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-48">
          <div className="flex flex-col gap-16 lg:col-span-7">
            <p {...rise(shown)} className={`${rise(shown).className} flex items-center gap-8 text-[12px] font-medium tracking-[0.14em] text-brand uppercase`}>
              <span aria-hidden="true" className="h-px w-24 bg-brand" />About us
            </p>
            <h2 id="about-title" className="text-[34px] leading-[1.06] font-medium tracking-[-0.035em] sm:text-[44px] lg:text-[clamp(40px,3.9vw,60px)]">
              {words.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-top">
                  <span
                    className={`inline-block transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${shown ? 'translate-y-0 opacity-100' : 'translate-y-[60%] opacity-0'} ${/^(gap|education|employment)/.test(w) ? 'text-brand' : ''}`}
                    style={{ transitionDelay: `${80 + i * 70}ms` }}
                  >{w}</span>
                  {i < words.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h2>
          </div>
          <p {...rise(shown, 500)} className={`${rise(shown, 500).className} max-w-[60ch] text-[16px] leading-[1.6] text-white/65 lg:col-span-5 lg:text-[15px] xl:text-[16px]`}>{STORY}</p>
        </div>

        <ul className="grid list-none gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {PILLARS.map(({ Icon, title, line, href, cta }, i) => (
            <li key={title} {...rise(shown, 650 + i * 110)} className={`${rise(shown, 650 + i * 110).className} ${i === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
              <a href={href} className="group flex h-full flex-col gap-12 rounded-[18px] border border-white/10 p-20 outline-none transition-[transform,border-color,background-color] duration-300 hover:-translate-y-[4px] hover:border-brand/60 focus-visible:ring-2 focus-visible:ring-brand motion-reduce:transition-colors motion-reduce:hover:translate-y-0 lg:p-24">
                <Icon size={34} weight="light" aria-hidden="true" className="text-brand" />
                <h3 className="text-[20px] font-medium tracking-[-0.02em]">{title}</h3>
                <p className="text-[15px] leading-[1.55] text-white/65">{line}</p>
                <span className="mt-auto inline-flex items-center gap-6 pt-4 text-[13px] font-medium text-white/80 group-hover:text-brand">
                  {cta}<ArrowRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-[3px] motion-reduce:transition-none" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div {...rise(shown, 1000)} className={`${rise(shown, 1000).className} flex flex-col gap-20 border-t border-white/10 pt-20 sm:flex-row sm:items-center sm:justify-between lg:pr-72`}>
          <ul aria-label="KareerGrowth on social media" className="flex list-none items-center gap-10">
            {SOCIAL_LINKS.map(({ name, Icon, url }) => {
              const cls = 'flex size-44 items-center justify-center rounded-full border border-white/12 text-white/80 outline-none transition-[transform,border-color,color,background-color] duration-300 focus-visible:ring-2 focus-visible:ring-brand'
              return (
                <li key={name}>
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`KareerGrowth on ${name}`} className={`${cls} hover:-translate-y-[3px] hover:border-brand hover:text-brand motion-reduce:hover:translate-y-0`}>
                      <Icon size={20} weight="regular" aria-hidden="true" />
                    </a>
                  ) : (
                    <span role="img" aria-disabled="true" aria-label={`KareerGrowth on ${name} (coming soon)`} title={`${name}: coming soon`} className={`${cls} cursor-not-allowed opacity-45`}>
                      <Icon size={20} weight="regular" aria-hidden="true" />
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="flex flex-col gap-10 sm:flex-row sm:items-center">
            <Button href="/contact" full className="sm:w-auto">Talk to us</Button>
            <Button href="/pricing" theme="surface" full className="sm:w-auto">See pricing</Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
