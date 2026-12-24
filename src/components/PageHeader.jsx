import clsx from 'clsx'
import { FadeUp, HeadingWipe, LineReveal } from './Reveal'

/** The one title + description block for page tops: centred h1, lead under it, optional actions. */
export function PageHeader({ title, actions, className, children }) {
  return (
    <header className={clsx('flex w-full flex-col items-center text-center', className)}>
      <HeadingWipe as="h1" mode="enter" text={title} className="mx-auto max-w-[14em] text-h1 text-balance" />
      <LineReveal mode="enter" delay={0.2} className="mx-auto mt-32 max-w-[32em] text-body-lg text-foreground-muted">{children}</LineReveal>
      {actions && (
        <FadeUp mode="enter" delay={0.3} className="mt-32 flex flex-wrap justify-center gap-12">{actions}</FadeUp>
      )}
    </header>
  )
}
