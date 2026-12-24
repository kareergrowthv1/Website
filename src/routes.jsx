// Route table (foundation-owned). Page components get no props except those listed here; read useParams().
import { lazy } from 'react'
import { Navigate, useLocation } from 'react-router'

const pick = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })))
const route = (path, load, name, props) => {
  const C = pick(load, name)
  return { path, element: <C {...props} /> }
}

const library = () => import('./units/library')
const detail = () => import('./units/component-detail')
const showcase = () => import('./units/showcase')
const landings = () => import('./units/landings')
const articles = () => import('./units/articles')
const tools = () => import('./units/tools')
const utility = () => import('./units/utility-pages')
const Home = lazy(() => import('./pages/Home'))
const NotFound = pick(utility, 'NotFoundPage')
const ArticlePage = pick(articles, 'ArticlePage')

// old library URLs keep working
function ToProducts() {
  const { pathname, search, hash } = useLocation()
  return <Navigate to={pathname.replace(/^\/animations/, '/products') + search + hash} replace />
}

export const routes = [
  { path: '/', element: <Home /> },
  route('/products', library, 'LibraryPage'),
  route('/products/:slug', detail, 'ComponentPage'),
  route('/products/:slug/:framework', detail, 'GuidePage'),
  route('/showcase', showcase, 'ShowcasePage'),
  route('/showcase/:slug', showcase, 'ShowcaseDetailPage'),
  route('/faq', () => import('./units/closers'), 'FaqPage'),
  route('/teams', utility, 'TeamsPage'),
  ...[['/kits', '/teams'], ['/kits/*', '/teams'], ['/kits/menu', '/teams#colleges'], ['/kits/reveal', '/teams#recruiters']].map(([path, to]) => ({ path, element: <Navigate to={to} replace /> })),
  route('/platform', landings, 'PlatformPage'),
  route('/nextjs', landings, 'FrameworkPage', { framework: 'nextjs' }),
  route('/vue', landings, 'FrameworkPage', { framework: 'vue' }),
  route('/nuxt', landings, 'FrameworkPage', { framework: 'nuxt' }),
  route('/page-transitions', landings, 'PageTransitionsPage'),
  route('/affiliate', landings, 'AffiliatePage'),
  route('/students', landings, 'StudentsPage'),
  route('/packs/landing', landings, 'PackPage'),
  route('/state-of-web-animation', landings, 'StateOfWebPage'),
  ...[
    '/docs', '/docs/:section/:slug', '/learn', '/learn/:track', '/learn/:track/:slug', '/patterns', '/patterns/:slug',
    '/integrations', '/integrations/:slug', '/developers', '/terms', '/privacy', '/cookies', '/legal-notice',
  ].map((path) => ({ path, element: <ArticlePage />, shell: 'article' })),
  route('/tools', tools, 'ToolsPage'),
  { path: '/tools/*', element: <Navigate to="/tools" replace /> },
  route('/free-pack', utility, 'FreePackPage'),
  route('/starter-pack', utility, 'FreePackPage'),
  route('/contact', utility, 'ContactPage'),
  route('/courses', utility, 'CoursesPage'),
  route('/courses/:slug', utility, 'CoursePage'),
  route('/changelog', utility, 'ChangelogPage'),
  route('/whats-new', utility, 'ChangelogPage'),
  { path: '/animations/*', element: <ToProducts /> },
  // old comparison and /alternatives URLs
  ...['/compare', '/compare/:slug', '/alternatives', '/alternatives/*'].map((path) => ({ path, element: <Navigate to="/integrations" replace /> })),
  ...Object.entries({ '21st-dev': 'linkedin', 'aceternity-ui': 'indeed', 'animata': 'naukri', 'anime-js': 'zoho-recruit', 'cult-ui': 'slack', 'framer-motion': 'whatsapp', 'hover-dev': 'google-calendar', 'hyperiux': 'google-meet', 'kokonut-ui': 'gmail', 'lightswind': 'google-alerts', 'magic-ui': 'shine' }).map(([from, to]) => ({ path: `/alternatives/${from}`, element: <Navigate to={`/integrations/${to}`} replace /> })),
  ...['/pricing', '/roadmap', '/refund'].map((path) => ({ path, element: <Navigate to="/" replace /> })),
  { path: '*', element: <NotFound />, bare: true },
]
