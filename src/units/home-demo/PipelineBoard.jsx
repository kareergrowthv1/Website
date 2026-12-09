import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import {
  ArrowRight, ArrowCounterClockwise, BookmarkSimple, CalendarCheck, ChatsCircle, DotsSixVertical,
  FunnelSimple, Handshake, PaperPlaneTilt, Sparkle, Tray, Trophy,
} from '@phosphor-icons/react'
import { Button, Container } from '../../components'

// "Try the pipeline": a small kanban board the visitor can really play with.
// Recruiters see the candidate pipeline tracker, students see the Application Tracker (both are real features).
// All people, companies and scores are made up and labelled "Demo data". Nothing is sent anywhere.
// Move a card by: dragging (mouse, pen, or the grip on touch), the "Move" button, or keyboard
// (Enter/Space to select, then Left/Right arrows; Esc to drop the selection).

const MODES = {
  students: {
    label: 'Students',
    sub: 'Drag a job from Saved to Offer. This is how the Application Tracker follows every application you make.',
    stages: [
      { name: 'Saved', Icon: BookmarkSimple, note: 'Saved to your tracker. Status updated.' },
      { name: 'Applied', Icon: PaperPlaneTilt, note: 'Application logged. Status set to Applied in the tracker.' },
      { name: 'Interview', Icon: ChatsCircle, note: 'Interview added. A prep checklist is drafted.' },
      { name: 'Offer', Icon: Trophy, note: 'Offer logged. Time to compare and decide.' },
    ],
    chipLabel: 'Match',
    cards: [
      ['Brightloop', 'Frontend Intern', 0, 2], ['Kitepath', 'Data Analyst Trainee', 0, 1],
      ['Orbitly', 'Junior QA Engineer', 1, 2], ['Mintwave', 'Product Design Intern', 1, 0],
      ['Lanternly', 'Backend Trainee', 2, 2], ['Pebbleworks', 'Support Associate', 2, 1],
      ['Quillstack', 'Graduate Engineer', 3, 2], ['Fernhill Labs', 'Marketing Intern', 3, 0],
    ],
  },
  recruiters: {
    label: 'Recruiters',
    sub: 'Move one candidate from Applied to Offer. This is the candidate pipeline, with notes and history at every stage.',
    stages: [
      { name: 'Applied', Icon: Tray, note: 'Candidate is back in Applied. Change added to the audit history.' },
      { name: 'Screened', Icon: FunnelSimple, note: 'Resume screened. AI summary attached to the profile.' },
      { name: 'Interview', Icon: CalendarCheck, note: 'Interview scheduled. Calendar invite drafted.' },
      { name: 'Offer', Icon: Handshake, note: 'Offer stage. Approval note added to the audit history.' },
    ],
    chipLabel: 'AI score',
    cards: [
      ['Aarav', 'Frontend Developer', 0, 2], ['Meera', 'Data Analyst', 0, 1],
      ['Kabir', 'QA Engineer', 1, 2], ['Isha', 'Product Designer', 1, 0],
      ['Rohan', 'Backend Developer', 2, 2], ['Anaya', 'Support Lead', 2, 1],
      ['Dev', 'DevOps Engineer', 3, 2], ['Sana', 'Marketing Associate', 3, 0],
    ],
  },
}
const LEVELS = ['Fair', 'Good', 'Strong']
const makeCards = (mode) => MODES[mode].cards.map(([name, role, col, level], i) => ({ id: `${mode}-${i}`, name, role, col, level }))

const SPRING = 'cubic-bezier(0.34, 1.5, 0.64, 1)'
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const isStrip = () => typeof window !== 'undefined' && window.innerWidth < 1024

/** number that rolls when it changes */
function Count({ value }) {
  const el = useRef(null)
  const prev = useRef(value)
  useEffect(() => {
    if (prev.current !== value && el.current && !reduced()) {
      el.current.animate([{ transform: `translateY(${value > prev.current ? 60 : -60}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: SPRING })
    }
    prev.current = value
  }, [value])
  return <span ref={el} className="inline-block tabular-nums">{value}</span>
}

function burst(host) {
  if (!host || reduced()) return
  const colors = ['#fd551d', '#fd8d68', '#ffffff', '#ffd2c0']
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('span')
    const size = 4 + Math.random() * 5
    Object.assign(p.style, { position: 'absolute', left: '50%', top: '38px', width: `${size}px`, height: `${size * (Math.random() > 0.5 ? 1 : 2)}px`, borderRadius: '1px', background: colors[i % colors.length] })
    host.appendChild(p)
    const a = (Math.PI * 2 * i) / 18 + Math.random() * 0.4
    const d = 50 + Math.random() * 80
    const anim = p.animate(
      [{ transform: 'translate(-50%,0) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), ${Math.sin(a) * d * 0.8 + 30}px) rotate(${Math.random() * 540}deg) scale(0.6)`, opacity: 0 }],
      { duration: 800 + Math.random() * 400, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'forwards' }
    )
    anim.onfinish = () => p.remove()
  }
}

function Chip({ level, label }) {
  return (
    <span className="inline-flex items-center gap-6 rounded-full border border-white/12 bg-white/[0.05] px-8 py-2 text-[11px] leading-[16px] text-white/75">
      <span aria-hidden="true" className={clsx('size-6 rounded-full', level === 2 ? 'bg-brand' : level === 1 ? 'bg-white/70' : 'bg-white/30')} />
      {label}: {LEVELS[level]}
    </span>
  )
}

export function PipelineBoard() {
  const [mode, setMode] = useState('students')
  const [byMode, setByMode] = useState(() => ({ students: makeCards('students'), recruiters: makeCards('recruiters') }))
  const [selected, setSelected] = useState(null)
  const [dragId, setDragId] = useState(null)
  const [hoverCol, setHoverCol] = useState(null)
  const [toast, setToast] = useState(null)
  const [live, setLive] = useState('')
  const [tab, setTab] = useState(0)

  const cfg = MODES[mode]
  const cards = byMode[mode]
  const stripRef = useRef(null)
  const colRefs = useRef([])
  const burstRefs = useRef([])
  const snap = useRef(null) // card rects measured just before a move (FLIP)
  const focusAfter = useRef(null)
  const pulseId = useRef(null)
  const justDragged = useRef(false)

  const cardEls = () => stripRef.current.querySelectorAll('[data-card]')
  const measure = () => { const m = new Map(); cardEls().forEach((el) => m.set(el.dataset.card, el.getBoundingClientRect())); return m }

  // FLIP: after cards change, glide each moved card from where it was to where it is
  useLayoutEffect(() => {
    const before = snap.current
    snap.current = null
    if (before && !reduced()) {
      cardEls().forEach((el) => {
        const b = before.get(el.dataset.card)
        if (!b) return
        const a = el.getBoundingClientRect()
        const dx = b.left - a.left, dy = b.top - a.top
        if (Math.abs(dx) + Math.abs(dy) < 2) return
        el.animate([{ transform: `translate(${dx}px, ${dy}px) scale(1.04)` }, { transform: 'none' }], { duration: 480, easing: SPRING })
      })
    }
    if (pulseId.current && !reduced()) {
      const el = stripRef.current.querySelector(`[data-card="${pulseId.current}"]`)
      el?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.045)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' })
    }
    pulseId.current = null
    if (focusAfter.current) {
      const { id, kind } = focusAfter.current
      focusAfter.current = null
      stripRef.current.querySelector(`[data-${kind}="${id}"]`)?.focus({ preventScroll: true })
    }
  }, [byMode, mode])

  const scrollToCol = (i, smooth = true) => {
    const strip = stripRef.current, col = colRefs.current[i]
    if (!strip || !col || !isStrip()) return
    strip.scrollTo({ left: col.offsetLeft - strip.offsetLeft - 16, behavior: smooth && !reduced() ? 'smooth' : 'auto' })
  }

  const moveCard = useCallback((id, to, { from: fromKind, keep } = {}) => {
    const card = byMode[mode].find((c) => c.id === id)
    if (!card || card.col === to) return
    const stage = cfg.stages[to]
    if (!isStrip()) snap.current = measure()
    pulseId.current = id
    if (keep) focusAfter.current = { id, kind: keep }
    setByMode((s) => ({ ...s, [mode]: s[mode].map((c) => (c.id === id ? { ...c, col: to } : c)) }))
    setToast({ k: Date.now(), text: stage.note, name: card.name, stage: stage.name })
    setLive(`${card.name} moved to ${stage.name}. ${stage.note} Demo only.`)
    if (to === cfg.stages.length - 1) setTimeout(() => burst(burstRefs.current[to]), 120)
    const ring = colRefs.current[to]
    if (ring && !reduced()) ring.animate([{ boxShadow: '0 0 0 0 rgba(253,85,29,0.7)' }, { boxShadow: '0 0 0 14px rgba(253,85,29,0)' }], { duration: 650, easing: 'ease-out' })
    if (isStrip() && fromKind !== 'drag') setTimeout(() => scrollToCol(to), 60)
  }, [byMode, mode, cfg])

  /* ---------- drag ---------- */
  const startDrag = (e, id) => {
    if (e.button !== 0 || e.target.closest('[data-nodrag]')) return
    if (e.pointerType === 'touch' && !e.target.closest('[data-grip]')) return // touch scrolls the strip; the grip drags
    const el = e.currentTarget
    const strip = stripRef.current
    const st = { id, el, x: e.clientX, y: e.clientY, cx: e.clientX, cy: e.clientY, s0: strip.scrollLeft, on: false, raf: 0, pid: e.pointerId }

    const colAt = (x, y) => colRefs.current.findIndex((c) => { const r = c.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top - 40 && y <= r.bottom + 40 })
    const paint = () => {
      const dx = st.cx - st.x + (strip.scrollLeft - st.s0)
      const dy = st.cy - st.y
      el.style.transform = `translate(${dx}px, ${dy}px) scale(1.05) rotate(${Math.max(-4, Math.min(4, dx / 60))}deg)`
    }
    const loop = () => {
      if (!st.on) return
      // near the edge of the strip on a phone: let the strip scroll under the finger
      if (isStrip()) {
        const r = strip.getBoundingClientRect()
        const edge = 48
        const v = st.cx < r.left + edge ? -1 : st.cx > r.right - edge ? 1 : 0
        if (v) strip.scrollLeft += v * 10
      }
      paint()
      const c = colAt(st.cx, st.cy)
      setHoverCol((p) => (p === c ? p : c))
      st.raf = requestAnimationFrame(loop)
    }
    const move = (ev) => {
      if (ev.pointerId !== st.pid) return
      st.cx = ev.clientX; st.cy = ev.clientY
      if (!st.on) {
        if (Math.hypot(st.cx - st.x, st.cy - st.y) < 6) return
        st.on = true
        setDragId(id); setSelected(null)
        el.style.transition = 'none'; el.style.zIndex = '50'; el.style.willChange = 'transform'
        try { el.setPointerCapture(st.pid) } catch { /* pointer already gone */ }
        st.raf = requestAnimationFrame(loop)
      }
      if (ev.cancelable) ev.preventDefault()
    }
    const end = (ev) => {
      if (ev.pointerId !== st.pid) return
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
      cancelAnimationFrame(st.raf)
      if (!st.on) return
      justDragged.current = true
      setTimeout(() => { justDragged.current = false }, 60)
      const to = ev.type === 'pointercancel' ? -1 : colAt(st.cx, st.cy)
      const cur = el.style.transform
      const rect = el.getBoundingClientRect()
      el.style.transform = ''; el.style.zIndex = ''; el.style.willChange = ''; el.style.transition = ''
      setDragId(null); setHoverCol(null)
      const card = byMode[mode].find((c) => c.id === id)
      if (to >= 0 && card && to !== card.col) {
        if (!isStrip()) { snap.current = new Map([...measure(), [id, rect]]) } // start the glide from where it was dropped
        moveCard(id, to, { from: 'drag' })
        if (isStrip()) { setTimeout(() => scrollToCol(to), 60) }
      } else if (!reduced()) {
        el.animate([{ transform: cur }, { transform: 'none' }], { duration: 420, easing: SPRING })
      }
    }
    window.addEventListener('pointermove', move, { passive: false })
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
  }

  /* ---------- select + keyboard ---------- */
  const onCardKey = (e, card) => {
    if (selected !== card.id) return
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (d) {
      e.preventDefault()
      const to = Math.max(0, Math.min(cfg.stages.length - 1, card.col + d))
      moveCard(card.id, to, { keep: 'main' })
    } else if (e.key === 'Escape') setSelected(null)
  }
  const toggleSelect = (id) => { if (!justDragged.current) setSelected((s) => (s === id ? null : id)) }
  const nextCol = (c) => (c.col + 1) % cfg.stages.length

  const reset = () => { setByMode((s) => ({ ...s, [mode]: makeCards(mode) })); setSelected(null); setToast(null); setLive('Board reset.'); scrollToCol(0) }
  const changeMode = (m) => { setMode(m); setSelected(null); setToast(null); setTab(0); snap.current = null; requestAnimationFrame(() => stripRef.current?.scrollTo({ left: 0 })) }

  // which column is in view on the phone strip
  useEffect(() => {
    const strip = stripRef.current
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const mid = strip.scrollLeft + strip.clientWidth * 0.4
        let best = 0
        colRefs.current.forEach((c, i) => { if (c.offsetLeft - strip.offsetLeft <= mid) best = i })
        setTab(best)
      })
    }
    strip.addEventListener('scroll', on, { passive: true })
    return () => { strip.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section aria-labelledby="board-title" className="relative isolate overflow-x-clip bg-[#0d0c0d] py-48 text-white lg:flex lg:h-svh lg:items-center lg:py-0">
      {/* texture: faint grid + warm glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-80 [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_45%,#000_30%,transparent_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-120 left-1/2 -z-10 h-[420px] w-[820px] max-w-full -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />

      <Container className="flex w-full flex-col gap-20 lg:gap-14 lg:pt-[calc(var(--header-h)+var(--banner-h)+8px)] lg:pb-16 lg:[@media(min-height:900px)]:gap-24">
        <div className="flex flex-col gap-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-[640px] flex-col gap-8">
            <p className="flex items-center gap-8 text-[12px] font-medium tracking-[0.14em] text-brand uppercase"><Sparkle size={14} weight="fill" aria-hidden="true" />Try the pipeline</p>
            <h2 id="board-title" className="text-h3 text-white">Move one candidate. Feel the pipeline.</h2>
            <p className="min-h-[3em] text-body text-white/60 lg:min-h-0">{cfg.sub}</p>
          </div>
          <div className="flex items-center justify-between gap-12 lg:flex-col lg:items-end">
            <div role="radiogroup" aria-label="Board view" className="relative inline-flex rounded-full border border-white/15 bg-white/[0.04] p-3">
              {Object.entries(MODES).map(([k, m]) => (
                <button key={k} type="button" role="radio" aria-checked={mode === k} onClick={() => changeMode(k)}
                  className={clsx('relative h-36 cursor-pointer rounded-full px-16 text-[14px] font-medium outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-brand', mode === k ? 'bg-brand text-ink' : 'text-white/70 hover:text-white')}>
                  {m.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-10 text-[12px] text-white/50">
              <span className="rounded-full border border-dashed border-white/25 px-8 py-2">Demo data</span>
              <button type="button" onClick={reset} className="inline-flex cursor-pointer items-center gap-4 rounded-full px-4 py-2 text-white/60 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-brand">
                <ArrowCounterClockwise size={13} aria-hidden="true" />Reset
              </button>
            </div>
          </div>
        </div>

        {/* phone / tablet: sticky stage tabs that scroll the strip */}
        <div className="sticky top-[var(--sticky-top)] z-20 -mx-4 rounded-[14px] border border-white/10 bg-[#141214]/90 p-4 backdrop-blur lg:hidden">
          <div role="tablist" aria-label="Stages" className="grid grid-cols-4 gap-2">
            {cfg.stages.map((s, i) => {
              const n = cards.filter((c) => c.col === i).length
              return (
                <button key={s.name} type="button" role="tab" aria-selected={tab === i} onClick={() => { setTab(i); scrollToCol(i) }}
                  className={clsx('flex h-40 cursor-pointer items-center justify-center gap-4 rounded-[10px] px-2 text-[12px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand sm:text-[13px]', tab === i ? 'bg-white/12 text-white' : 'text-white/55')}>
                  <span className="truncate">{s.name}</span>
                  <span className={clsx('rounded-full px-5 text-[11px] leading-[16px]', tab === i ? 'bg-brand text-ink' : 'bg-white/10')}><Count value={n} /></span>
                </button>
              )
            })}
          </div>
        </div>

        <div ref={stripRef}
          className={clsx('no-scrollbar -mx-16 flex gap-12 overflow-x-auto px-16 pb-4 [scroll-padding-inline:16px] lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-14 lg:overflow-visible lg:px-0 lg:pb-0', dragId ? 'snap-none' : 'snap-x snap-mandatory lg:snap-none')}>
          {cfg.stages.map((s, i) => {
            const list = cards.filter((c) => c.col === i)
            const hot = hoverCol === i && dragId
            const sel = selected ? cards.find((c) => c.id === selected) : null
            return (
              <div key={s.name} ref={(el) => (colRefs.current[i] = el)}
                className={clsx('relative flex w-[85vw] shrink-0 snap-center flex-col rounded-[18px] border p-10 transition-[border-color,background-color,box-shadow] duration-300 sm:w-[40%] lg:w-auto lg:min-w-0',
                  hot ? 'border-brand/80 bg-brand/[0.09] shadow-[0_0_40px_-8px_rgba(253,85,29,0.55)]' : 'border-white/10 bg-white/[0.035] shadow-[0_-24px_50px_-40px_rgba(253,85,29,0.5)]')}>
                <div ref={(el) => (burstRefs.current[i] = el)} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-[18px]" />
                <div className="mb-10 flex items-center justify-between px-4 pt-2">
                  <h3 className="flex items-center gap-8 text-[15px] font-medium text-white">
                    <s.Icon size={18} weight="light" aria-hidden="true" className="text-brand" />{s.name}
                  </h3>
                  <span className="rounded-full bg-white/10 px-8 text-[12px] leading-[22px] text-white/80" aria-label={`${list.length} cards`}><Count value={list.length} /></span>
                </div>
                <ul aria-label={`${s.name} stage`} className="flex min-h-[148px] flex-1 flex-col gap-8 lg:min-h-[132px] lg:[@media(max-height:760px)]:min-h-[120px]">
                  {list.map((c) => {
                    const on = selected === c.id
                    const dragging = dragId === c.id
                    return (
                      <li key={c.id} data-card={c.id} onPointerDown={(e) => startDrag(e, c.id)}
                        className={clsx('group relative flex touch-pan-x flex-col gap-8 rounded-[14px] border p-12 select-none lg:cursor-grab lg:p-12 lg:[@media(max-height:760px)]:p-10',
                          dragging ? 'cursor-grabbing border-brand bg-[#201a18] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.7)]' : on ? 'border-brand bg-brand/10' : 'border-white/10 bg-[#181617] hover:border-white/25')}>
                        <button type="button" data-main={c.id} aria-pressed={on} onClick={() => toggleSelect(c.id)} onKeyDown={(e) => onCardKey(e, c)}
                          aria-label={`${c.name}, ${c.role}, ${cfg.chipLabel} ${LEVELS[c.level]}, in ${s.name}. ${on ? 'Selected. Use left and right arrows to move, or Escape to cancel.' : 'Press Enter to select.'}`}
                          className="flex min-w-0 cursor-pointer items-center gap-10 rounded-[8px] text-left outline-none focus-visible:ring-2 focus-visible:ring-brand">
                          <span aria-hidden="true" className="flex size-32 shrink-0 items-center justify-center rounded-full bg-white/10 text-[13px] font-medium text-white">{c.name[0]}</span>
                          <span className="flex min-w-0 flex-col">
                            <span className="truncate text-[15px] leading-tight font-medium text-white">{c.name}</span>
                            <span className="truncate text-[13px] text-white/55">{c.role}</span>
                          </span>
                        </button>
                        <div className="flex items-center justify-between gap-8">
                          <Chip level={c.level} label={cfg.chipLabel} />
                          <span className="flex items-center gap-4">
                            <span data-grip aria-hidden="true" className="flex h-36 w-28 touch-none items-center justify-center text-white/35 lg:hidden"><DotsSixVertical size={20} /></span>
                            <button type="button" data-nodrag data-move={c.id} onClick={() => moveCard(c.id, nextCol(c), { keep: 'move' })}
                              aria-label={`Move ${c.name} to ${cfg.stages[nextCol(c)].name}`}
                              className="inline-flex h-36 cursor-pointer items-center gap-6 rounded-full border border-white/20 bg-white/[0.06] px-12 text-[13px] font-medium text-white outline-none transition-colors hover:border-brand hover:bg-brand hover:text-ink focus-visible:ring-2 focus-visible:ring-brand lg:h-30 lg:px-10 lg:text-[12px]">
                              {c.col === cfg.stages.length - 1 ? 'Restart' : 'Move'}<ArrowRight size={13} aria-hidden="true" />
                            </button>
                          </span>
                        </div>
                      </li>
                    )
                  })}
                  {sel && sel.col !== i && (
                    <li className="list-none">
                      <button type="button" data-nodrag onClick={() => { moveCard(sel.id, i, { keep: 'main' }); setSelected(null) }}
                        className="flex h-44 w-full cursor-pointer items-center justify-center rounded-[12px] border border-dashed border-brand/60 bg-brand/[0.06] text-[13px] text-brand outline-none focus-visible:ring-2 focus-visible:ring-brand">
                        Move {sel.name} here
                      </button>
                    </li>
                  )}
                  {list.length === 0 && !(sel && sel.col !== i) && (
                    <li aria-hidden="true" className="flex flex-1 items-center justify-center rounded-[12px] border border-dashed border-white/12 text-[13px] text-white/35">Drop a card here</li>
                  )}
                </ul>
              </div>
            )
          })}
        </div>

        <div className="flex flex-col gap-14 lg:flex-row lg:items-center lg:justify-between lg:gap-24">
          <div className="flex min-h-[44px] min-w-0 items-center gap-10 rounded-[12px] border border-white/10 bg-white/[0.04] px-14 py-8 text-[14px] lg:flex-1 lg:py-0">
            <Sparkle size={16} weight="fill" aria-hidden="true" className="shrink-0 text-brand" />
            {toast ? (
              <p key={toast.k} className="min-w-0 text-white/85 [animation:toastIn_.4s_both]"><span className="font-medium text-white">{toast.name} to {toast.stage}.</span> <span className="text-white/60">{toast.text}</span> <span className="text-white/40">(AI note, demo)</span></p>
            ) : (
              <p className="text-white/55">Drag a card, tap Move, or select one and use the arrow keys. It is only a demo.</p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-12">
            <Button href="/contact">Book a demo</Button>
            <Button href="/pricing" theme="surface">See pricing</Button>
          </div>
        </div>
        <p role="status" aria-live="polite" className="sr-only">{live}</p>
      </Container>
      <style>{'@keyframes toastIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){[data-card]{animation:none!important}}'}</style>
    </section>
  )
}
