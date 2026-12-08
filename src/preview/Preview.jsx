// /__preview lists units; /__preview/<unit> renders src/units/<unit>/preview.jsx without site chrome.
import { Suspense, lazy, useEffect, useMemo } from 'react'
import { useParams } from 'react-router'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { setPageReady } from '../lib/page'

const modules = import.meta.glob('../units/*/preview.jsx')
const units = Object.keys(modules).map((p) => p.split('/')[2])

export default function Preview() {
  const { unit } = useParams()
  const load = modules[`../units/${unit}/preview.jsx`]
  const C = useMemo(() => load && lazy(load), [load])
  useEffect(() => {
    document.fonts.ready.then(() => requestAnimationFrame(() => setPageReady(true)))
  }, [])

  if (!C)
    return (
      <ul className="wrap py-64">
        {units.map((u) => (
          <li key={u}><a className="text-link" href={`/__preview/${u}`}>{u}</a></li>
        ))}
      </ul>
    )
  return (
    <main className="min-h-svh">
      <ErrorBoundary name={unit}>
        <Suspense fallback={null}>
          <C />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
