import { useState } from 'react'
import clsx from 'clsx'
import { Check, Copy } from '@phosphor-icons/react'

const TOKENS = /(\/\/.*$|\/\*.*?\*\/|<!--.*?-->)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|import|export|from|default|if|else|new|await|async|for|of|true|false|null)\b|(<\/?[A-Za-z][\w.-]*|\/?>)|\b([A-Za-z_$][\w$]*)(?=\()|\b(\d+(?:\.\d+)?)\b/g
const COLORS = [null, '#7d8590', '#a5d6ff', '#ff7b72', '#7ee787', '#79c0ff', '#ffa657']

function highlight(line) {
  const out = []
  let last = 0
  for (const m of line.matchAll(TOKENS)) {
    const group = [1, 2, 3, 4, 5, 6].find((g) => m[g] !== undefined)
    out.push(line.slice(last, m.index), <span key={m.index} style={{ color: COLORS[group] }}>{m[0]}</span>)
    last = m.index + m[0].length
  }
  out.push(line.slice(last))
  return out
}

// line index of a multi-line bracket opener -> line index of its closer
function foldRanges(lines) {
  const ranges = {}
  const open = []
  lines.forEach((line, i) => {
    const bare = line.replace(TOKENS, (m, comment, string) => (comment || string ? '' : m))
    for (const ch of bare) {
      if ('{[('.includes(ch)) open.push(i)
      else if ('}])'.includes(ch)) {
        const start = open.pop()
        if (i - start > 1) ranges[start] = Math.max(i, ranges[start] ?? 0)
      }
    }
  })
  return ranges
}

export function CodeBlock({ code, filename = 'code', className, maxHeight }) {
  const [copied, setCopied] = useState(false)
  const [folded, setFolded] = useState([])
  const lines = code.replace(/\n$/, '').split('\n')
  const ranges = foldRanges(lines)
  const toggle = (i) => setFolded((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]))
  const copy = () => {
    navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <figure data-theme="dark" className={clsx('min-w-0 border border-foreground/10', className)}>
      <figcaption className="flex items-center justify-between border-b border-foreground/10 bg-foreground/4 px-12 py-8 text-accent-xs text-foreground-muted">
        <span className="normal-case">{filename}</span>
        <button type="button" onClick={copy} className={clsx('flex items-center gap-6 px-8 py-4 text-accent-xs transition-opacity max-lg:min-h-32 max-lg:px-12', copied ? 'bg-brand text-[#141314]' : 'bg-foreground text-background hover:opacity-90')}>
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? 'Copied.' : 'Copy'}</span>
        </button>
      </figcaption>
      <pre data-lenis-prevent={maxHeight ? true : undefined} style={{ maxHeight }} className="overflow-auto py-16 font-mono text-[13px] leading-[18.2px] text-[#c9d1d9]">
        {lines.map((line, i) => folded.some((f) => i > f && i < ranges[f]) ? null : (
          <div key={i} className="flex">
            <span aria-hidden="true" className="flex w-50 shrink-0 select-none text-[#7d8590]">
              <span className="w-32 pr-1 text-right">{i + 1}</span>
              <span onClick={ranges[i] ? () => toggle(i) : undefined} className={clsx('w-18 text-center', ranges[i] && 'cursor-pointer')}>{ranges[i] ? (folded.includes(i) ? '›' : '⌄') : null}</span>
            </span>
            <code className="min-w-0 flex-1 whitespace-pre-wrap px-16 [overflow-wrap:anywhere]">
              {highlight(line)}
              {ranges[i] && folded.includes(i) ? <span className="mx-4 bg-foreground/10 px-4">…</span> : null}
            </code>
          </div>
        ))}
      </pre>
    </figure>
  )
}
