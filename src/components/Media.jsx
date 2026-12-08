import { useEffect, useRef } from 'react'
import { useInView, reducedMotion } from '../lib/motion'

/** muted loop that plays only while on screen. active=false pauses and keeps the poster */
export function LazyVideo({ src, poster, active = true, className, ...rest }) {
  const ref = useRef(null)
  const inView = useInView(ref, '100px')
  useEffect(() => {
    const v = ref.current
    if (inView && active && !reducedMotion()) v.play().catch(() => {})
    else v.pause()
  }, [inView, active, src])
  return <video ref={ref} src={inView ? src : undefined} poster={poster} muted loop playsInline preload="none" className={className} {...rest} />
}
