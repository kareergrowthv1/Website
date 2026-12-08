// placeholder used until a unit is built
export function Stub({ name, theme = 'dark' }) {
  return (
    <section data-theme={theme} data-stub={name} className="section-y wrap">
      <p className="border border-dashed border-foreground/30 p-24 text-body-sm text-foreground-muted">Unit not built yet: {name}</p>
    </section>
  )
}
