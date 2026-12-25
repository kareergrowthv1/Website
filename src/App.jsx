import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes, matchRoutes, useLocation } from 'react-router'
import { SmoothScroll } from './lib/scroll'
import { PageTransition, RouteReady } from './lib/transition'
import { setPageReady } from './lib/page'
import { ErrorBoundary } from './components/ErrorBoundary'
import { routes } from './routes'

const Header = lazy(() => import('./units/header').then((m) => ({ default: m.Header })))
const Footer = lazy(() => import('./units/footer').then((m) => ({ default: m.Footer })))
const Orb = lazy(() => import('./units/home-agentic/Orb').then((m) => ({ default: m.Orb })))
const BookingDialog = lazy(() => import('./units/home-agentic/BookingDialog').then((m) => ({ default: m.BookingDialog })))
const Preview = lazy(() => import('./preview/Preview'))

let booted = false
function boot() {
  if (booted) return
  booted = true
  document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => setPageReady(true))))
}
function Boot() {
  return <span hidden ref={boot} />
}

function Site() {
  const location = useLocation()
  const { bare, shell } = matchRoutes(routes, location)?.[0].route ?? {}
  // pages sharing a shell keep it mounted; every other page remounts on navigation
  const pageKey = shell ?? location.pathname
  const chrome = (name, node) => (
    <ErrorBoundary name={name}>
      <Suspense fallback={null}>{node}</Suspense>
    </ErrorBoundary>
  )
  return (
    <>
      {!bare && chrome('header', <Header />)}
      <div data-transition-content>
        <ErrorBoundary key={pageKey} name={location.pathname}>
          <Suspense fallback={<div className="min-h-svh" />}>
            <main>
              <Routes>
                {routes.map((r) => (
                  <Route key={r.path} path={r.path} element={r.element} />
                ))}
              </Routes>
            </main>
            <RouteReady />
            <Boot />
          </Suspense>
        </ErrorBoundary>
        {!bare && chrome('footer', <Footer />)}
      </div>
      {chrome('assistant', <Orb />)}
      {chrome('booking', <BookingDialog />)}
      <PageTransition />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <Routes>
          <Route path="/__preview/:unit?" element={<Preview />} />
          <Route path="*" element={<Site />} />
        </Routes>
      </SmoothScroll>
    </BrowserRouter>
  )
}
