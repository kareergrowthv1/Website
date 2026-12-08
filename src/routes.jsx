// Route table (foundation-owned). Page components get no props except those listed here; read useParams().
import { lazy } from 'react'

const pick = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })))
const route = (path, load, name, props) => {
  const C = pick(load, name)
  return { path, element: <C {...props} /> }
}

const library = () => import('./units/library')
const detail = () => import('./units/component-detail')
const showcase = () => import('./units/showcase')
const kits = () => import('./units/kits')
const landings = () => import('./units/landings')
const articles = () => import('./units/articles')
const tools = () => import('./units/tools')
const utility = () => import('./units/utility-pages')
const Home = lazy(() => import('./pages/Home'))
const NotFound = pick(utility, 'NotFoundPage')

export const routes = [
  { path: '/', element: <Home /> },
  route('/animations', library, 'LibraryPage'),
  route('/animations/:slug', detail, 'ComponentPage'),
  route('/animations/:slug/:framework', detail, 'GuidePage'),
  route('/showcase', showcase, 'ShowcasePage'),
  route('/showcase/:slug', showcase, 'ShowcaseDetailPage'),
  route('/pricing', () => import('./units/pricing'), 'PricingPage'),
  route('/faq', () => import('./units/closers'), 'FaqPage'),
  route('/kits', kits, 'KitsPage'),
  route('/kits/menu', kits, 'KitMenuPage'),
  route('/kits/reveal', kits, 'KitRevealPage'),
  route('/platform', landings, 'PlatformPage'),
  route('/nextjs', landings, 'FrameworkPage', { framework: 'nextjs' }),
  route('/vue', landings, 'FrameworkPage', { framework: 'vue' }),
  route('/nuxt', landings, 'FrameworkPage', { framework: 'nuxt' }),
  route('/page-transitions', landings, 'PageTransitionsPage'),
  route('/affiliate', landings, 'AffiliatePage'),
  route('/students', landings, 'StudentsPage'),
  route('/packs/landing', landings, 'PackPage'),
  route('/state-of-web-animation', landings, 'StateOfWebPage'),
  route('/docs', articles, 'DocsHubPage'),
  route('/docs/:section/:slug', articles, 'DocPage'),
  route('/learn', articles, 'LearnHubPage'),
  route('/learn/:track', articles, 'LearnTrackPage'),
  route('/learn/:track/:slug', articles, 'LessonPage'),
  route('/patterns', articles, 'PatternsPage'),
  route('/patterns/:slug', articles, 'PatternPage'),
  route('/compare', articles, 'CompareHubPage'),
  route('/compare/:slug', articles, 'ComparePage'),
  route('/alternatives', articles, 'AlternativesHubPage'),
  route('/alternatives/:slug', articles, 'AlternativePage'),
  route('/developers', articles, 'DevelopersPage'),
  ...['terms', 'privacy', 'cookies', 'refund', 'legal-notice'].map((doc) => route(`/${doc}`, articles, 'LegalPage', { doc })),
  route('/tools', tools, 'ToolsPage'),
  route('/tools/ease-visualizer', tools, 'EaseVisualizerPage'),
  route('/tools/scrolltrigger-builder', tools, 'ScrollTriggerBuilderPage'),
  route('/tools/stagger-playground', tools, 'StaggerPlaygroundPage'),
  route('/free-pack', utility, 'FreePackPage'),
  route('/starter-pack', utility, 'FreePackPage'),
  route('/contact', utility, 'ContactPage'),
  route('/changelog', utility, 'ChangelogPage'),
  route('/whats-new', utility, 'ChangelogPage'),
  route('/roadmap', utility, 'RoadmapPage'),
  { path: '*', element: <NotFound />, bare: true },
]
