import { useLayoutEffect, useRef } from 'react'
import clsx from 'clsx'
import { gsap } from '../lib/gsap'
import { reducedMotion } from '../lib/motion'
import { useReveal } from './Reveal'

const FACES = ['kyle', 'matt_thompson', 'jordan', 'elliott', 'edoardo']

/** "Customer faces go here" row. mode 'enter' for the hero, delay in seconds */
export function AvatarRow({ label = 'Customer faces go here', mode = 'scroll', delay = 0, className }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (!reducedMotion()) gsap.set(ref.current.querySelectorAll('img, span'), { autoAlpha: 0 })
  }, [])
  useReveal(
    ref,
    (el) => {
      const done = reducedMotion() ? 0 : 1
      return gsap
        .timeline({ delay: delay * done })
        .fromTo(el.querySelectorAll('img'), { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.6 * done, stagger: 0.05 * done, ease: 'kgDrift' }, 0)
        .fromTo(el.querySelector('span'), { autoAlpha: 0, x: -8 }, { autoAlpha: 1, x: 0, duration: 0.6 * done, ease: 'kgDrift' }, 0.25 * done)
    },
    { mode },
  )
  return (
    <div ref={ref} className={clsx('flex items-center gap-12', className)}>
      <div className="flex pl-12">
        {FACES.map((f) => (
          <img key={f} src={`/media/img/imgs_${f}_avatar.avif`} alt="" className="-ml-12 size-32 rounded-full object-cover" />
        ))}
      </div>
      <span className="text-body-sm">{label}</span>
    </div>
  )
}
