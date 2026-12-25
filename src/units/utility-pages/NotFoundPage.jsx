import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button, HeadingWipe, LineReveal, LogoMark, Section, useReveal } from '../../components'
import { gsap } from '../../lib/gsap'
import { reducedMotion, useInView, useMediaQuery } from '../../lib/motion'
import { createParticles } from './particles'

function Field({ onFail }) {
  const host = useRef(null)
  const inView = useInView(host)
  const [scene, setScene] = useState(null)

  useEffect(() => {
    let live = true
    let made
    Promise.all([import('three'), document.fonts.ready])
      .then(([THREE]) => {
        if (!live) return
        made = createParticles(THREE, host.current, { still: reducedMotion() })
        setScene(made)
      })
      .catch(onFail)
    return () => {
      live = false
      made?.destroy()
      setScene(null)
    }
  }, [])
  useEffect(() => scene?.setRunning(inView), [scene, inView])

  return <div ref={host} role="img" aria-label="404" className="aspect-[16/10] w-full max-w-[1020px]" />
}

export function NotFoundPage() {
  const wide = useMediaQuery('(min-width: 1024px)')
  const [failed, setFailed] = useState(false)
  const cta = useRef(null)

  useLayoutEffect(() => {
    if (!reducedMotion()) gsap.set(cta.current, { autoAlpha: 0, y: 12 })
  }, [])
  useReveal(cta, (el) => gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.9, ease: 'expo.out' }), { mode: 'enter' })

  return (
    <Section className="flex min-h-svh flex-col items-center justify-center gap-24 px-24 text-center lg:gap-32">
      <meta name="robots" content="noindex" />
      <a href="/" aria-label="KareerGrowth home" className="absolute top-24 left-24 lg:top-32 lg:left-32">
        <LogoMark className="h-20 w-40" />
      </a>
      {wide && !failed ? <Field onFail={() => setFailed(true)} /> : <span aria-hidden="true" className="text-h1">404</span>}
      <div className="flex flex-col items-center gap-12 lg:gap-16">
        <HeadingWipe as="h1" mode="enter" delay={0.4} text="This page came apart." className="text-h2" />
        <LineReveal mode="enter" delay={0.55} className="max-w-[391px] text-body-lg text-foreground-muted">
          The link is gone, but the rest of KareerGrowth is one click away.
        </LineReveal>
      </div>
      <div ref={cta}>
        <Button href="/" size="sm">BACK TO KAREERGROWTH</Button>
      </div>
    </Section>
  )
}
