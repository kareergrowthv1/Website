// "[label](/href)" -> link
export function Answer({ text }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    return link ? (
      <a key={i} href={link[2]} className="underline decoration-current/40 underline-offset-2 hover:decoration-current">
        {link[1]}
      </a>
    ) : (
      part
    )
  })
}
