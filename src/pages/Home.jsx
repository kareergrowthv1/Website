// Home composition (foundation-owned). Each section comes from its unit; do not reorder.
import { lazy } from 'react'
import { ErrorBoundary } from '../components/ErrorBoundary'

const pick = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })))
const demo = () => import('../units/home-demo')
const agentic = () => import('../units/home-agentic')
const stacks = () => import('../units/stacks')
const closers = () => import('../units/closers')

const SECTIONS = [
  ['HomeHero', pick(() => import('../units/home-hero'), 'HomeHero')],
  ['TryItSection', pick(demo, 'TryItSection')],
  ['ClientReadySection', pick(demo, 'ClientReadySection')],
  ['AgenticSection', pick(agentic, 'AgenticSection')],
  ['JustShippedSection', pick(stacks, 'JustShippedSection')],
  ['SitesSection', pick(stacks, 'SitesSection')],
  ['TestimonialsSection', pick(agentic, 'TestimonialsSection')],
  ['PricingSection', pick(() => import('../units/pricing'), 'PricingSection')],
  ['FreePackSection', pick(closers, 'FreePackSection')],
  ['FaqSection', pick(closers, 'FaqSection')],
  ['EndCta', pick(closers, 'EndCta')],
]

export default function Home() {
  return SECTIONS.map(([name, C]) => (
    <ErrorBoundary key={name} name={name}>
      <C />
    </ErrorBoundary>
  ))
}
