// rendered at /__preview/header
import { Header } from '.'

export default function Preview() {
  return (
    <>
      <Header />
      <main>
        {['dark', 'light', 'dark', 'brand', 'dark'].map((theme, i) => (
          <section key={i} data-theme={theme} className="wrap min-h-svh py-160">
            {theme} section
          </section>
        ))}
      </main>
    </>
  )
}
