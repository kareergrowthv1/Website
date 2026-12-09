import { useCallback, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, FacebookLogo, InstagramLogo, LinkedinLogo, YoutubeLogo } from '@phosphor-icons/react'
import { Button, Container } from '../../components'

// "About us" as an editorial slider (layout borrowed from the "In their words." testimonial pattern).
// Every sentence is existing KareerGrowth copy; no founders, years, counts or quotes are invented.
// The previous card layout is kept in AboutUsCards.jsx (switch with LAYOUT = 'about-cards' in TryIt.jsx).

// Real profile URLs go here. No company profile URLs exist anywhere in the repos yet, so an empty
// url renders the icon as a disabled "coming soon" placeholder (no link). Fill in to enable.
const SOCIAL_LINKS = [
  { name: 'Instagram', Icon: InstagramLogo, url: '' },
  { name: 'LinkedIn', Icon: LinkedinLogo, url: '' },
  { name: 'Facebook', Icon: FacebookLogo, url: '' },
  { name: 'YouTube', Icon: YoutubeLogo, url: '' },
]

const SLIDES = [
  {
    text: 'We bridge the gap between student education and employment.',
    name: 'KareerGrowth',
    role: 'by SystemMindz',
    note: 'An AI-powered hiring, assessment and career growth platform for candidates, recruiters and colleges, working together in one place.',
  },
  {
    text: 'Practise with AI in conversation, coding and aptitude rounds, then read your report.',
    name: 'For students',
    role: 'Mock Interview',
    note: 'For recruiters: keep jobs, resumes, candidates and hiring stages in one applicant tracking system.',
  },
  {
    text: 'Registrations, invitations and outcomes sit in one connected workspace.',
    name: 'For colleges',
    role: 'Campus placement',
    note: 'Placement tools built for colleges.',
  },
]

const pad = (n) => String(n).padStart(2, '0')
const SQUARE = 'flex size-44 items-center justify-center border border-white/20 text-white outline-none transition-[border-color,color,opacity] duration-300 focus-visible:ring-2 focus-visible:ring-brand'

export function AboutUs() {
  const [i, setI] = useState(0)
  const drag = useRef(null)
  const go = useCallback((n) => setI((cur) => Math.min(SLIDES.length - 1, Math.max(0, typeof n === 'function' ? n(cur) : n))), [])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go((c) => c + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go((c) => c - 1) }
  }
  const onDown = (e) => { drag.current = { x: e.clientX, y: e.clientY } }
  const onUp = (e) => {
    const d = drag.current; drag.current = null
    if (!d) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - d.y)) go((c) => c + (dx < 0 ? 1 : -1))
  }

  return (
    <section aria-labelledby="about-title" className="relative isolate overflow-x-clip py-64 text-white lg:flex lg:min-h-svh lg:items-center lg:py-0">
      <Container className="grid w-full gap-x-48 gap-y-32 lg:grid-cols-[44px_minmax(0,1fr)_minmax(0,2.2fr)] lg:pt-[calc(var(--header-h)+var(--banner-h)+16px)] lg:pb-48">
        {/* socials: stacked squares on desktop, a row on phone (after the slider) */}
        <ul aria-label="KareerGrowth on social media" className="order-3 flex list-none gap-8 lg:order-none lg:flex-col lg:self-start lg:gap-8">
          {SOCIAL_LINKS.map(({ name, Icon, url }) => (
            <li key={name}>
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`KareerGrowth on ${name}`} className={`${SQUARE} hover:border-brand hover:text-brand`}>
                  <Icon size={20} aria-hidden="true" />
                </a>
              ) : (
                <span role="img" aria-disabled="true" aria-label={`KareerGrowth on ${name} (coming soon)`} title={`${name}: coming soon`} className={`${SQUARE} cursor-not-allowed opacity-40`}>
                  <Icon size={20} aria-hidden="true" />
                </span>
              )}
            </li>
          ))}
        </ul>

        <div className="order-1 flex flex-col gap-16 lg:order-none lg:pt-4">
          <p className="text-[12px] tracking-[0.04em] text-white/60 uppercase">{pad(i + 1)} / About us</p>
          <h2 id="about-title" className="text-[44px] leading-[0.95] font-bold tracking-[-0.03em] lg:text-[clamp(40px,3.4vw,52px)]">
            About
            <span className="block text-[1.18em] leading-[1] font-normal tracking-[-0.02em] text-brand italic" style={{ fontFamily: "var(--font-serif-demo), Georgia, 'Times New Roman', serif" }}>us.</span>
          </h2>
        </div>

        <div className="order-2 flex min-w-0 flex-col lg:order-none">
          <div
            role="group" aria-roledescription="carousel" aria-label="About KareerGrowth" tabIndex={0}
            onKeyDown={onKeyDown} onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => { drag.current = null }}
            className="touch-pan-y rounded-[4px] outline-none focus-visible:ring-2 focus-visible:ring-brand/70"
          >
            <span aria-hidden="true" className="block h-[56px] text-[110px] leading-[1] text-brand italic" style={{ fontFamily: "var(--font-serif-demo), Georgia, serif" }}>&ldquo;</span>
            {/* slides share one grid cell so the tallest sets the height: no layout shift */}
            <div className="grid" aria-live="polite">
              {SLIDES.map((s, n) => (
                <div key={n} role="group" aria-roledescription="slide" aria-label={`${n + 1} of ${SLIDES.length}`} aria-hidden={n !== i}
                  className={`col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-x-0 motion-reduce:transition-none ${n === i ? 'translate-x-0 opacity-100' : `pointer-events-none opacity-0 ${n < i ? '-translate-x-[24px]' : 'translate-x-[24px]'}`}`}>
                  <p className="text-[28px] leading-[1.14] font-light tracking-[-0.025em] sm:text-[36px] lg:text-[clamp(30px,3.7vw,58px)]">{s.text}</p>
                  <p className="mt-24 text-[18px] font-semibold">{s.name}</p>
                  <p className="mt-4 text-[14px] text-white/60">{s.role}</p>
                  <p className="mt-4 max-w-[62ch] text-[13px] text-white/50">{s.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-24 flex flex-wrap items-center justify-between gap-x-24 gap-y-16 border-t border-white/15 pt-20 lg:pr-72">
            <p className="text-[14px] text-white/70 tabular-nums" aria-hidden="true">{pad(i + 1)} <span className="text-white/45">/ {pad(SLIDES.length)}</span></p>
            <div className="order-last flex w-full flex-col gap-10 sm:order-none sm:w-auto sm:flex-row sm:items-center">
              <Button href="/contact" size="sm" full className="sm:w-auto">Talk to us</Button>
              <Button href="/pricing" size="sm" theme="surface" full className="sm:w-auto">See pricing</Button>
            </div>
            <div className="flex gap-8">
              <button type="button" aria-label="Previous slide" disabled={i === 0} onClick={() => go(i - 1)} className={`${SQUARE} cursor-pointer disabled:cursor-default disabled:opacity-30 enabled:hover:border-brand enabled:hover:text-brand`}><ArrowLeft size={18} aria-hidden="true" /></button>
              <button type="button" aria-label="Next slide" disabled={i === SLIDES.length - 1} onClick={() => go(i + 1)} className={`${SQUARE} cursor-pointer disabled:cursor-default disabled:opacity-30 enabled:hover:border-brand enabled:hover:text-brand`}><ArrowRight size={18} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
