// Local inert form: the shared EmailForm underlines the policy link, the footer uses the brand-square link.
import { ArrowLink, Button, inert } from '../../components'

export function Newsletter() {
  return (
    <form noValidate onSubmit={inert} className="flex flex-col gap-16">
      <p className="flex flex-wrap items-center gap-x-12 gap-y-4 text-mono-sm text-foreground-muted">
        <span className="text-foreground">Stay updated</span>
        <span aria-hidden="true" className="inline-block size-8 bg-brand" />
        <span>For recruiters, colleges, candidates</span>
      </p>
      <input type="email" aria-label="Your email" placeholder="you@company.com" className="w-full min-w-0 border-b border-foreground/20 bg-transparent pt-10 pb-20 text-body-lg outline-none transition-colors duration-300 ease-expo-out placeholder:text-foreground-muted/60 focus:border-foreground" />
      <div className="flex flex-wrap items-start justify-between gap-16">
        <label className="flex cursor-pointer items-center gap-8 text-mono-sm text-foreground-muted">
          <input type="checkbox" className="size-18 cursor-pointer appearance-none border border-foreground/30 transition-colors checked:border-brand checked:bg-brand" />
          <span className="inline-flex flex-wrap items-center gap-x-6">
            <span>I agree to the</span>
            <ArrowLink href="/privacy" className="text-foreground">privacy policy</ArrowLink>
          </span>
        </label>
        <Button type="submit" size="sm">Join</Button>
      </div>
    </form>
  )
}
