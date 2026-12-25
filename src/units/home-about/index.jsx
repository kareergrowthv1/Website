// The plain statement of what the product is and does, near the top of the home page.
import { NavLink, Section } from '../../components'
import { ABOUT } from '../../data/seo'

export function AboutSection() {
  return (
    <Section aria-labelledby="about-kareergrowth">
      <div className="wrap flex flex-col gap-48 py-64 lg:py-96">
        <div className="flex max-w-[736px] flex-col gap-16">
          <h2 id="about-kareergrowth" className="text-h2 text-balance">{ABOUT.title}</h2>
          <p className="text-body-lg text-foreground-reading">{ABOUT.intro}</p>
        </div>
        <ul className="grid grid-cols-1 gap-24 md:grid-cols-3">
          {ABOUT.audiences.map(([name, href, text]) => (
            <li key={name} className="flex flex-col items-start gap-12 border-t border-foreground/15 pt-24">
              <h3 className="text-h5">
                <a href={href} className="transition-colors duration-300 hover:text-brand">For {name}</a>
              </h3>
              <p className="text-body-sm text-foreground-muted">{text}</p>
            </li>
          ))}
        </ul>
        <div className="flex max-w-[736px] flex-col gap-16">
          <p className="text-body-sm text-foreground-muted">{ABOUT.google}</p>
          <p className="flex flex-wrap gap-x-24 gap-y-8">
            {ABOUT.links.map(([label, href]) => (
              <NavLink key={href} href={href} className="-mx-12 text-body-sm text-foreground underline">{label}</NavLink>
            ))}
          </p>
        </div>
      </div>
    </Section>
  )
}
