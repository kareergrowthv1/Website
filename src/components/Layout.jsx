import clsx from 'clsx'

export function Container({ as: Tag = 'div', className, ...rest }) {
  return <Tag className={clsx('wrap', className)} {...rest} />
}

/** every page band: sets data-theme (the header reads it) */
export function Section({ theme = 'dark', className, ...rest }) {
  return <section data-theme={theme} className={clsx('relative', className)} {...rest} />
}
