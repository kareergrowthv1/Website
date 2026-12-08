import clsx from 'clsx'

const SIZES = {
  xs: 'h-24 px-8 text-[13px] lg:h-28 lg:px-10',
  sm: 'h-32 px-10 lg:h-40 lg:px-14',
  md: 'h-40 px-14 lg:h-48 lg:px-18',
}

export function RollLabel({ children, className }) {
  return (
    <span className={clsx('roll', className)}>
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

/**
 * theme: brand | surface | light (fg fill). size: xs | sm | md.
 * With href it is a link; without href it is an inert <button> (use that for checkout/login).
 */
export function Button({ href, theme = 'brand', size = 'md', full, className, children, ...rest }) {
  const Tag = href ? 'a' : 'button'
  const external = href && /^(https?:|mailto:)/.test(href)
  return (
    <Tag
      href={href}
      type={href ? undefined : 'button'}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : null)}
      className={clsx('btn roll-host', `btn-${theme}`, full && 'w-full', className)}
      {...rest}
    >
      <span className={clsx('btn-surface-layer', SIZES[size])}>
        <RollLabel>{children}</RollLabel>
      </span>
    </Tag>
  )
}
