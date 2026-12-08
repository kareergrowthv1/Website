// /platform, /nextjs, /vue, /nuxt, /page-transitions
import { useState } from 'react'
import clsx from 'clsx'
import {
  BookOpenIcon, BookmarkSimpleIcon, CopyIcon, CubeIcon, DiscordLogoIcon, FileCodeIcon, FilesIcon,
  GearIcon, GraduationCapIcon, LightbulbIcon, MagnifyingGlassIcon, PlugsIcon, QuestionIcon, RocketLaunchIcon, SlidersHorizontalIcon, SquaresFourIcon, TerminalWindowIcon,
} from '@phosphor-icons/react'
import { BrandLogo, CodeBlock, FadeUp, LazyVideo, LineReveal, LogoMark, Section, TextLink } from '../../components'
import { items } from '../../data/items'
import { homeFaq } from '../../data/faq'
import { TryItSection } from '../home-demo'
import { LibraryVsKit } from '../pricing'
import { EndCta, FaqSection } from '../closers'
import { MediaCard } from '../library'
import copy from './copy.json'
import { Band, Btn, GroundHero, ProblemRows, SLIM_CODE, SectionHead, SliderBand, Steps, WRAP_CODE, itemsFor } from './shared'

/* ---------- platform ---------- */

const NAV = [
  ['Platform', [['Features', SquaresFourIcon, '/animations'], ['Saved', BookmarkSimpleIcon, '/animations'], ['Teams', CubeIcon, '/kits'], ['Roadmap', LightbulbIcon, '/roadmap']]],
  ['Support', [['Help center', BookOpenIcon, '/docs'], ['Integrations', PlugsIcon, '/docs/guides/mcp'], ['Research', GraduationCapIcon, '/learn'], ['Help & Support', QuestionIcon, '/faq'], ['Settings', GearIcon, '/platform'], ['Contact', DiscordLogoIcon, '/contact']]],
]
const MOCK = ['gooey-preloader', 'shape-reveal', 'bubble-tabs', 'card-transition', 'word-stream', 'wipe-transition', 'bend-slider', 'edge-carousel', 'split-reveal']

function AppMock() {
  return (
    <div className="h-full w-full px-32 pt-40 max-lg:[mask-image:linear-gradient(to_bottom,black_65%,transparent)] lg:px-96 lg:pt-64">
      <FadeUp mode="enter" delay={0.45} className="overflow-hidden border border-foreground/15 bg-background">
        <div className="flex min-h-520 lg:min-h-720">
          <aside className="m-8 hidden w-220 shrink-0 flex-col rounded-[6px] border border-foreground/15 bg-surface p-12 md:flex">
            <div className="mb-24 flex items-center gap-8 px-8 py-4">
              <LogoMark className="h-16 w-auto" />
              <BrandLogo name="wordmark" title="KareerGrowth" className="h-14" />
            </div>
            <nav className="flex flex-1 flex-col">
              {NAV.map(([group, links], g) => (
                <div key={group} className={clsx('flex flex-col', g && 'mt-16')}>
                  <div className="mb-4 px-12 pt-4 text-mono-sm text-foreground-muted">{group}</div>
                  {links.map(([label, Icon, href], i) => {
                    const on = !g && !i
                    return (
                      <a key={label} href={href} className={clsx('relative flex items-center gap-8 rounded-[2px] px-12 py-8 text-[14px] leading-20 transition-colors duration-300', on ? 'bg-foreground/10' : 'text-foreground-muted hover:bg-foreground/6 hover:text-foreground')}>
                        {on && <span className="absolute inset-y-8 left-0 w-2 bg-brand" />}
                        <Icon weight="fill" className="size-16" />
                        {label}
                      </a>
                    )
                  })}
                </div>
              ))}
              <div className="mt-auto flex items-center gap-8 border-t border-foreground/10 px-4 pt-16 pb-4">
                <span className="flex size-28 items-center justify-center rounded-full bg-foreground/10 text-mono-sm text-foreground-muted">CN</span>
                <span className="flex flex-col text-[14px] leading-20">
                  Customer name 1
                  <span className="text-mono-sm text-foreground-muted">Candidate</span>
                </span>
              </div>
            </nav>
          </aside>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-center justify-between gap-16 border-b border-foreground/15 px-16 py-12 lg:px-20">
              <div className="flex items-center gap-12">
                <p className="text-h6">Features</p>
                <span className="text-mono-sm text-foreground-muted">Showing 9 of {items.length}</span>
              </div>
              <div aria-hidden="true" className="flex items-center gap-12 text-foreground-muted">
                {['Candidates', 'Recruiters', 'Colleges'].map((name) => <span key={name} className="text-mono-sm max-sm:hidden">{name}</span>)}
              </div>
            </div>
            <FadeUp mode="enter" delay={0.6} stagger={0.06} y={32} className="grid grid-cols-1 content-start gap-16 p-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-24 lg:p-24">
              {itemsFor(MOCK).map((item) => <MediaCard key={item.slug} item={item} />)}
            </FadeUp>
          </div>
        </div>
      </FadeUp>
    </div>
  )
}

const SNIPPETS = [
  ['Candidates', 'candidates.js', `const workspace = {
  role: "Candidate",
  tools: ["Resume Studio", "Tracker"],
  practice: ["Mock Interview"],
  // Sign in at candidate.kareergrowth.com
};`],
  ['Recruiters', 'recruiters.js', `const workspace = {
  role: "Recruiter",
  tools: ["AI Screening", "Assessments"],
};`],
  ['Colleges', 'colleges.js', `const workspace = {
  role: "College",
  tools: ["Placement Center", "Audits"],
};`],
]

function CodeTabs() {
  const [tab, setTab] = useState(0)
  const [, filename, snippet] = SNIPPETS[tab]
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2 border border-b-0 border-foreground/10 bg-foreground/4 px-8 py-6">
        {SNIPPETS.map(([label], i) => (
          <button key={label} type="button" aria-pressed={i === tab} onClick={() => setTab(i)} className={clsx('px-10 py-4 text-accent-xs transition-colors duration-300 ease-expo-out max-lg:px-14 max-lg:py-10', i === tab ? 'bg-foreground text-background' : 'text-foreground-muted hover:text-foreground')}>
            {label}
          </button>
        ))}
      </div>
      <CodeBlock key={tab} filename={filename} code={snippet} className={WRAP_CODE} />
    </div>
  )
}

const DOCS = [
  ['Mock Interview', 'Four rounds: Communication, Technical, Aptitude and HR.', 'Get real-time AI feedback and detailed scoring after every session, with a full report on where to improve.'],
  ['Resume Studio', 'An ATS-optimised resume with AI suggestions.', 'Paste a job description to tailor the resume in one click and see the ATS score change as you write.'],
  ['Tracker', 'Every application, interview, follow-up and offer in one command centre.', 'Move roles through Saved, Applied, Active, Preparation, Offered and Closed so nothing gets lost.'],
  ['Practice Hub', 'DSA, coding and aptitude practice in an in-browser IDE.', 'Practice sets, courses and a knowledge base need no setup: write, run and debug code directly in the browser.'],
  ['Career Platform', 'Roadmap, Jobs, Resume, Portfolio, Auto Apply and My Profile.', 'The stronger your profile, the better your job matches, roadmap accuracy and Auto Apply performance.'],
  ['Fake Offer Detection', 'Verify a job offer before you accept it.', 'Company details, offer patterns and known scam signals are cross-checked to keep you protected.'],
  ['Integrations', 'Job boards, ATS, chat and calendar connections.', 'Connect LinkedIn, Indeed, Naukri, Zoho Recruit, Slack, WhatsApp, Gmail and Google Calendar.'],
]

export function PlatformPage() {
  const access = <Btn href="/contact">Book a demo</Btn>
  return (
    <>
      <GroundHero
        tone="blue"
        fixed
        title="Screen it. Test it. Hire it."
        body="One connected AI platform for hiring, placements and careers: candidates, recruiters and colleges."
        actions={<>{access}<Btn href="/animations" theme="surface">Explore features</Btn></>}
      >
        <AppMock />
      </GroundHero>

      <Band theme="light" title={'Four steps\nto get started.'} action={access}>
        <Steps
          steps={[
            { title: 'Sign in', Icon: MagnifyingGlassIcon, body: 'Pick the workspace for candidates, recruiters or colleges.' },
            { title: 'Set up', Icon: SlidersHorizontalIcon, body: 'Add your profile, roles or student cohorts once, and the platform connects them.' },
            { title: 'Assess', Icon: CopyIcon, body: 'Screen resumes, run skill assessments or practice with AI mock interviews.' },
            { title: 'Track', Icon: RocketLaunchIcon, body: 'Follow applications, hiring and placements with real-time visibility in one place.' },
          ]}
        />
      </Band>

      <TryItSection />

      <Band title={'One platform.\nEvery role.'} action={access}>
        <div className="grid grid-cols-12 gap-y-48 lg:gap-x-24">
          <div className="col-span-12 flex flex-col gap-24 lg:col-span-5">
            <LineReveal className="max-w-[44ch] text-body-lg text-foreground-muted">
              Candidates, recruiters and colleges each get a workspace. Set things up once and assessments, placements and career journeys stay connected.
            </LineReveal>
            <FadeUp className="flex flex-col items-start gap-8 border-t border-border pt-24">
              <p className="max-w-[44ch] text-body-sm text-foreground-muted">Already using other tools? Integrations connect job boards, your ATS, chat and calendars, so teams stop copying data by hand.</p>
              <TextLink href="/docs/guides/mcp" className="text-body-sm">How integrations work</TextLink>
            </FadeUp>
          </div>
          <FadeUp className="col-span-12 min-w-0 lg:col-span-6 lg:col-start-7">
            <CodeTabs />
          </FadeUp>
        </div>
      </Band>

      <Section theme="light" className="py-64 lg:py-160">
        <div className="wrap flex flex-col gap-48 lg:gap-64">
          <SectionHead
            title={'Explore what the\nplatform can do.'}
            lead="Start with the modules that fit your needs best, or use the full recruiting and career platform."
            action={<Btn href="/docs" theme="surface">Read the help</Btn>}
            hideAction
          />
          <ul className="border-t border-border">
            {DOCS.map(([title, line, warning]) => (
              <FadeUp as="li" key={title} className="grid grid-cols-12 gap-y-8 border-b border-border py-24 lg:gap-x-24">
                <p className="col-span-12 text-body font-medium lg:col-span-3">{title}</p>
                <p className="col-span-12 text-body-sm text-foreground-muted max-lg:hidden lg:col-span-4">{line}</p>
                <p className="col-span-12 text-body-sm lg:col-span-5">{warning}</p>
              </FadeUp>
            ))}
          </ul>
          <FadeUp className="lg:hidden"><Btn href="/docs" theme="surface">Read the help</Btn></FadeUp>
        </div>
      </Section>

      <LibraryVsKit />
      <EndCta />
    </>
  )
}

/* ---------- framework pages ---------- */

const HTML_IMPORT = (base, role) => `<script setup>
import Workspace from "${base}/kareergrowth/${role}/workspace.vue";
import "${base}/kareergrowth/${role}/workspace.css";
</script>

<template>
  <Workspace role="${role}" login="admin.kareergrowth.com/login" />
</template>`

const FRAMEWORKS = {
  nextjs: {
    title: 'AI-powered career\ngrowth for candidates.',
    handled: 'What slows a job hunt\ndown is already handled.',
    end: 'Your next role,\nwithout the guesswork.',
    file: 'app/page.jsx',
    guide: 'react',
    code: `import Workspace from "@/kareergrowth/candidates/workspace";

const tools = [
  { name: "Resume Studio", use: "ATS-optimised resume" },
  { name: "Mock Interview", use: "AI feedback and scoring" },
  { name: "Tracker", use: "Applications and offers" },
];

export default function Page() {
  return <Workspace role="candidate" tools={tools} login="candidate.kareergrowth.com" />;
}`,
  },
  vue: { title: 'Smart screening\nbuilt for recruiters.', handled: 'What slows hiring\ndown is already handled.', end: 'Better hires, without\nthe busywork.', file: 'App.vue', guide: 'vue', code: HTML_IMPORT('.', 'recruiters') },
  nuxt: { title: 'Placement tools\nbuilt for colleges.', handled: 'What slows placements\ndown is already handled.', end: 'Campus drives, without\nthe chaos.', file: 'pages/index.vue', guide: 'vue', code: HTML_IMPORT('~', 'colleges') },
}

const STEP_ICONS = [TerminalWindowIcon, FilesIcon, FileCodeIcon, SlidersHorizontalIcon]
const SHIPPED = ['gooey-preloader', 'shape-reveal', 'bubble-tabs', 'card-transition', 'word-stream', 'wipe-transition', 'bend-slider', 'edge-carousel', 'split-reveal', 'section-stack', 'color-shift', 'mask-slider', 'focus-tiles', 'depth-stack', 'image-handoff', 'shape-stretch', 'morph-gap', 'horizon-gradient', 'condensation', 'card-expand']
const FREE_Q = homeFaq[6] // the "free version" question of the home FAQ

export function FrameworkPage({ framework = 'nextjs' }) {
  const { common, [framework]: t } = copy.frameworks
  const page = FRAMEWORKS[framework]
  const access = <Btn href="/contact">Book a demo</Btn>
  const faq = [...t.faq.items.map((f) => ({ ...f, a: f.a.replace('The Colleges page', 'The [Colleges page](/nuxt)') })), FREE_Q].filter(Boolean)
  return (
    // key: the three routes share this component; reveals must start over on each
    <div key={framework}>
      <GroundHero tone="violet" title={page.title} body={t.hero.body} actions={<>{access}<Btn href="/animations" theme="surface">{common.secondary}</Btn></>}>
        <div className="flex w-full items-center justify-center gap-24">
          <FadeUp mode="enter" delay={0.45} className="w-560 max-w-full min-w-0">
            <CodeBlock filename={page.file} code={page.code} className={clsx('bg-background', WRAP_CODE, SLIM_CODE)} />
          </FadeUp>
          <FadeUp mode="enter" delay={0.55} className="hidden w-300 shrink-0 lg:block">
            <MediaCard item={itemsFor(['circular-slider'])[0]} href={`/animations/circular-slider/${page.guide}`} />
          </FadeUp>
        </div>
      </GroundHero>

      <TryItSection />

      <Band theme="light" max="max-w-[16ch]" title={'Four steps from\nsign-in to a\nready workspace.'} action={<Btn href="/docs/getting-started/quick-start" theme="surface">{common.start.docs}</Btn>}>
        <Steps steps={common.start.steps.map((title, i) => ({ title, body: t.start.bodies[i], Icon: STEP_ICONS[i] }))} />
      </Band>

      <Band title={page.handled} lead={common.handled.body} action={access} actionBelow>
        <ProblemRows rows={t.handled.rows} />
      </Band>

      <SliderBand title={t.components.headline} line={t.components.line} slugs={SHIPPED} />
      <FaqSection items={faq} lead={t.faq.subtext} />
      <EndCta title={page.end} text={common.endCta.subtext} />
    </div>
  )
}

/* ---------- page transitions ---------- */

const TRANSITIONS = ['card', 'wipe', 'window', 'swing', 'smoke', 'slide-over', 'rows', 'reel', 'morph', 'match-cut', 'fade', 'diagonal', 'curtain', 'columns', 'circle'].map((s) => `${s}-transition`)
const MOUNT = `// KareerGrowth integrations
const jobBoards = ["LinkedIn", "Indeed", "Naukri", "Shine"];
const workspace = ["Zoho Recruit", "Slack", "WhatsApp"];
const scheduling = ["Google Calendar", "Google Meet", "Gmail"];

export default function connect() {
  return { jobBoards, workspace, scheduling };
}`

export function PageTransitionsPage() {
  const t = copy.transitions
  const access = <Btn href="/contact">Book a demo</Btn>
  return (
    <>
      <GroundHero tone="violet" title={'Integrations for jobs,\nchat and calendars.'} body={t.hero.body} actions={<>{access}<Btn href="/animations?category=transition" theme="surface">{t.hero.browse}</Btn></>}>
        <div className="flex w-full items-stretch justify-center gap-24">
          <FadeUp mode="enter" delay={0.45} className="w-560 max-w-full min-w-0">
            <CodeBlock filename="app/integrations.js" code={MOUNT} className={clsx('h-full bg-background', WRAP_CODE, SLIM_CODE)} />
          </FadeUp>
          <FadeUp mode="enter" delay={0.55} className="relative hidden w-452 shrink-0 overflow-hidden xl:block">
            <LazyVideo src="/media/video/page-transitions_marquee.mp4" className="absolute inset-0 size-full object-cover" />
          </FadeUp>
        </div>
      </GroundHero>
      <SliderBand title={t.slider.headline} line={t.slider.line} slugs={TRANSITIONS} />
      <Band title={'What breaks a\nhiring stack is\nalready handled.'} lead={t.handled.body} action={access} actionBelow>
        <ProblemRows rows={t.handled.rows} />
      </Band>
      <FaqSection items={[...t.faq.items, FREE_Q].filter(Boolean)} lead={t.faq.subtext} />
      <EndCta title={'Every tool you use,\nconnected.'} text={copy.frameworks.common.endCta.subtext} />
    </>
  )
}
