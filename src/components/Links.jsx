import clsx from 'clsx'
import { RollLabel } from './Button'

/** header / footer / menu link: chip + rolling label */
export function NavLink({ href, active, className, chipClassName, children, ...rest }) {
  return (
    <a href={href} data-active={active ? 'true' : undefined} className={clsx('roll-host', className)} {...rest}>
      <span className={clsx('nav-chip', chipClassName)}>
        <RollLabel>{children}</RollLabel>
      </span>
    </a>
  )
}

/** link with a brand square that grows in. inline: inside running text */
export function ArrowLink({ href, inline, className, children, ...rest }) {
  return (
    <a href={href} className={clsx('arrow-link', inline && 'arrow-link-inline', className)} {...rest}>
      <i aria-hidden="true" />
      <span>{children}</span>
    </a>
  )
}

export function TextLink({ className, ...rest }) {
  return <a className={clsx('text-link', className)} {...rest} />
}
