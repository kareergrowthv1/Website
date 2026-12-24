import { useEffect, useId, useRef, useState } from 'react'
import clsx from 'clsx'
import { ArrowLeft, ArrowRight, Check, FileText, UploadSimple } from '@phosphor-icons/react'
import { ArrowLink, HeadingWipe, LineReveal } from '../../components'
import { JD_MAX, JD_TEXT_MAX, LEAD_URL, MESSAGES, RESUME_MAX, SCORE_URL, TIMEOUT_MS, arr, clamp, extOf, fmtSize, friendly, post, prefersReduced, str } from './ResumeScore'

// Centred, single-column version of the ATS-score section. Same flow and rules as ResumeScore.jsx (lead gate,
// file limits, error codes, 3 checks), different layout. TryIt.jsx picks it with LAYOUT = 'centered'.

const STEPS = ['Your details', 'Resume', 'Job description', 'Your score']
const SHORT = 'lg:[@media(max-height:800px)]:' // desktop viewports that are short

const FIELD = 'h-48 w-full min-w-0 rounded-[10px] border border-foreground/12 bg-foreground/5 px-14 text-[15px] text-foreground outline-none transition-[border-color,box-shadow,background-color] placeholder:text-foreground/35 hover:bg-foreground/7 focus:border-brand/80 focus:bg-foreground/7 focus:shadow-[0_0_0_3px_rgba(253,85,29,0.18)] aria-[invalid=true]:border-red-400/70'
const BTN = 'group inline-flex h-48 items-center justify-center gap-8 rounded-[10px] bg-brand px-28 text-[15px] font-medium text-ink no-underline transition-[transform,box-shadow,opacity] duration-200 hover:-translate-y-1 hover:shadow-[0_10px_28px_-8px_rgba(253,85,29,0.65)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none motion-reduce:transition-none motion-reduce:hover:translate-y-0'
const GHOST = 'inline-flex h-48 items-center justify-center gap-8 rounded-[10px] border border-foreground/15 px-20 text-[14px] text-foreground no-underline transition-colors hover:bg-foreground/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'
const LINK = 'text-foreground-muted underline underline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'

function Err({ id, children, className }) {
  return <p id={id} role="alert" className={clsx('mt-6 text-[12px] leading-snug text-red-300', className)}>{children}</p>
}

function Head({ n, title, sub }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-[12px] font-medium tracking-[0.08em] text-brand uppercase">Step {n} of 4</p>
      <h3 data-step-title tabIndex={-1} className={clsx('text-h4 outline-none', SHORT + 'text-h5')}>{title}</h3>
      {sub && <p className="text-[14px] leading-snug text-foreground-muted">{sub}</p>}
    </div>
  )
}

function Stepper({ index }) {
  return (
    <div className="w-full max-w-[760px]">
      <ol className="flex items-center" aria-label="Progress">
        {STEPS.map((label, i) => {
          const done = i < index, active = i === index
          return (
            <li key={label} aria-current={active ? 'step' : undefined} className={clsx('flex items-center', i < STEPS.length - 1 && 'flex-1')}>
              <span className="flex items-center gap-10">
                <span className={clsx('flex size-28 shrink-0 items-center justify-center rounded-full border text-[13px] font-medium transition-[background-color,border-color,color,box-shadow] duration-500 motion-reduce:transition-none', done ? 'border-brand bg-brand text-ink' : active ? 'border-brand text-brand shadow-[0_0_0_4px_rgba(253,85,29,0.18)]' : 'border-foreground/20 text-foreground-muted')}>
                  {done ? <Check size={14} weight="bold" aria-hidden="true" /> : i + 1}
                  <span className="sr-only">{done ? ' (done)' : active ? ' (current)' : ''}</span>
                </span>
                <span className={clsx('hidden text-[14px] whitespace-nowrap transition-colors duration-500 sm:inline', done || active ? 'text-foreground' : 'text-foreground-muted')}>{label}</span>
              </span>
              {i < STEPS.length - 1 && (
                <span aria-hidden="true" className="mx-12 h-2 flex-1 overflow-hidden rounded-full bg-foreground/12 sm:mx-16">
                  <span className="block h-full origin-left rounded-full bg-brand transition-transform duration-700 ease-out motion-reduce:transition-none" style={{ transform: `scaleX(${done ? 1 : 0})` }} />
                </span>
              )}
            </li>
          )
        })}
      </ol>
      <p className="mt-10 text-center text-[13px] text-foreground-muted sm:hidden">Step {Math.min(index + 1, 4)} of 4: {STEPS[Math.min(index, 3)]}</p>
    </div>
  )
}

function Lead({ onDone }) {
  const [v, setV] = useState({ name: '', email: '', phone: '', website: '', consent: false })
  const [errs, setErrs] = useState({})
  const [touched, setTouched] = useState({})
  const [busy, setBusy] = useState(false)
  const [serverErr, setServerErr] = useState('')
  const ctl = useRef(null)
  useEffect(() => () => ctl.current?.abort(), [])

  const check = (x) => {
    const e = {}
    if (x.name.trim().length < 2) e.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x.email.trim())) e.email = 'Enter a valid email address.'
    const digits = x.phone.replace(/\D/g, '')
    if (!/^[\d\s()+\-.]+$/.test(x.phone) || digits.length < 7 || digits.length > 15) e.phone = 'Enter a valid phone number.'
    if (!x.consent) e.consent = 'Please tick to continue.'
    return e
  }
  const set = (k) => (ev) => {
    const nv = { ...v, [k]: k === 'consent' ? ev.target.checked : ev.target.value }
    setV(nv)
    if (touched[k]) setErrs(check(nv))
  }
  const blur = (k) => () => { setTouched((t) => ({ ...t, [k]: true })); setErrs(check(v)) }

  const submit = async (ev) => {
    ev.preventDefault()
    const e = check(v)
    setErrs(e); setTouched({ name: 1, email: 1, phone: 1, consent: 1 })
    if (Object.keys(e).length) return
    setBusy(true); setServerErr('')
    ctl.current = new AbortController()
    try {
      const r = await post(LEAD_URL, JSON.stringify({ name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim(), consent: true, website: v.website }), ctl.current.signal)
      if (r.ok && typeof r.lead_token === 'string') onDone(r.lead_token)
      else { setServerErr(r.code === 'rate_limited' ? MESSAGES.rate_limited : r.code === 'network' ? friendly(r) : 'We could not save your details. Please check them and try again.'); setBusy(false) }
    } catch (err) { if (err.name !== 'AbortError') setBusy(false) }
  }

  const vis = (k) => touched[k] && errs[k]
  const field = (k, label, props) => (
    <div className="min-w-0">
      <label htmlFor={`rs-${k}`} className="mb-8 block text-[13px] leading-none text-foreground/80">{label}</label>
      <input id={`rs-${k}`} name={k} value={v[k]} onChange={set(k)} onBlur={blur(k)} className={FIELD} aria-invalid={!!vis(k)} aria-describedby={vis(k) ? `rs-${k}-e` : undefined} {...props} />
      {vis(k) && <Err id={`rs-${k}-e`}>{errs[k]}</Err>}
    </div>
  )
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-20">
      <Head n={1} title="Tell us where to send it" />
      <div className="grid gap-16 sm:grid-cols-3">
        {field('name', 'Full name', { type: 'text', autoComplete: 'name', placeholder: 'Your name' })}
        {field('email', 'Email', { type: 'email', inputMode: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}
        {field('phone', 'Phone', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '+91 98765 43210' })}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} /></label>
      </div>
      <div className="flex flex-col gap-16 sm:flex-row sm:items-center sm:justify-between sm:gap-32">
        <div className="min-w-0 sm:max-w-[600px]">
          <label className="flex cursor-pointer items-start gap-12 text-[12px] leading-snug text-foreground-muted">
            <span className="relative mt-1 size-18 shrink-0">
              <input type="checkbox" checked={v.consent} onChange={set('consent')} onBlur={blur('consent')} aria-invalid={!!vis('consent')} className="peer size-18 cursor-pointer appearance-none rounded-[5px] border border-foreground/30 bg-foreground/4 transition-colors checked:border-brand checked:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" />
              <Check size={12} weight="bold" aria-hidden="true" className="pointer-events-none absolute inset-0 m-auto hidden text-ink peer-checked:block" />
            </span>
            <span>I agree that KareerGrowth may use these details only to contact me about my resume, and that my resume text is analysed by an AI service to produce the score. See the <ArrowLink inline href="/privacy" className="text-foreground">privacy policy</ArrowLink>.</span>
          </label>
          {vis('consent') && <Err>{errs.consent}</Err>}
        </div>
        <button type="submit" disabled={busy} className={clsx(BTN, 'w-full shrink-0 sm:w-auto')}>
          {busy ? 'Saving...' : <>Continue<ArrowRight size={16} weight="bold" aria-hidden="true" className="transition-transform group-hover:translate-x-2 motion-reduce:transition-none" /></>}
        </button>
      </div>
      {serverErr && <Err className="-mt-8">{serverErr}</Err>}
    </form>
  )
}

/** drop target + chosen-file chip. big = the resume step */
function Drop({ file, onFile, accept, exts, max, maxLabel, hint, big, ariaLabel }) {
  const [over, setOver] = useState(false)
  const [err, setErr] = useState('')
  const input = useRef(null)
  const id = useId()
  const take = (f) => {
    if (!f) return
    if (!exts.includes(extOf(f))) return setErr(`That file type is not supported. Use ${hint}.`)
    if (f.size > max) return setErr(`That file is ${fmtSize(f.size)}. The limit is ${maxLabel}.`)
    if (f.size === 0) return setErr('That file looks empty.')
    setErr(''); onFile(f)
  }
  const inputEl = <input id={id} ref={input} type="file" accept={accept} aria-label={ariaLabel} className="sr-only" tabIndex={-1} onChange={(e) => { take(e.target.files?.[0]); e.target.value = '' }} />
  if (file) {
    return (
      <div>
        <div className={clsx('flex items-center gap-14 rounded-[14px] border border-brand/40 bg-brand/8 px-16', big ? 'py-20' : 'py-12')}>
          <span className="flex size-40 shrink-0 items-center justify-center rounded-[10px] bg-brand/15 text-brand"><FileText size={22} weight="duotone" aria-hidden="true" /></span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[15px]">{file.name}</span>
            <span className="block text-[12px] text-foreground-muted">{fmtSize(file.size)} · ready</span>
          </span>
          <span className="flex shrink-0 gap-16 text-[13px]">
            <button type="button" onClick={() => input.current?.click()} className={LINK}>Replace</button>
            <button type="button" onClick={() => { onFile(null); setErr('') }} className={LINK} aria-label={`Remove ${file.name}`}>Remove</button>
          </span>
          {inputEl}
        </div>
        {err && <Err>{err}</Err>}
      </div>
    )
  }
  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files?.[0]) }}
        className={clsx('flex flex-col items-center justify-center gap-10 rounded-[16px] border-2 border-dashed px-16 text-center transition-colors duration-200', big ? 'py-32 lg:py-40' : 'py-20', over ? 'border-brand bg-brand/10' : 'border-foreground/18 bg-foreground/3 hover:border-foreground/30')}
      >
        <span className={clsx('flex items-center justify-center rounded-full bg-brand/12 text-brand transition-transform duration-300', big ? 'size-52' : 'size-40', over && 'scale-110')}><UploadSimple size={big ? 24 : 20} weight="bold" aria-hidden="true" /></span>
        <p className={clsx('text-foreground', big ? 'text-[18px] font-medium' : 'text-[14px]')}>{big ? 'Drop your resume here' : 'Drop the job description here'}</p>
        <button type="button" onClick={() => input.current?.click()} className={clsx(big ? BTN : GHOST, big ? 'h-44' : 'h-38 px-16 text-[13px]')}>
          <UploadSimple size={16} weight="bold" aria-hidden="true" />{big ? 'Upload Resume' : 'Choose file'}
        </button>
        <p className="text-[12px] text-foreground-muted">{hint}, up to {maxLabel}</p>
        {inputEl}
      </div>
      {err && <Err>{err}</Err>}
    </div>
  )
}

function Resume({ file, setFile, onNext, onBack }) {
  return (
    <div className="flex flex-col gap-20">
      <Head n={2} title="Add your resume" sub="We read it the way an applicant tracking system does." />
      <Drop big file={file} onFile={setFile} accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" exts={['pdf', 'docx']} max={RESUME_MAX} maxLabel="3 MB" hint="PDF or DOCX" ariaLabel="Upload your resume (PDF or DOCX)" />
      <div className="flex items-center justify-between gap-12">
        <button type="button" onClick={onBack} className={GHOST}><ArrowLeft size={16} aria-hidden="true" />Back</button>
        <button type="button" disabled={!file} onClick={onNext} className={BTN}>Continue<ArrowRight size={16} weight="bold" aria-hidden="true" className="transition-transform group-hover:translate-x-2 motion-reduce:transition-none" /></button>
      </div>
    </div>
  )
}

function Jd({ jd, setJd, onSubmit, onBack }) {
  const modes = [['paste', 'Paste it'], ['upload', 'Upload it'], ['none', 'No JD, that’s fine']]
  const ready = jd.mode === 'none' || (jd.mode === 'paste' && jd.text.trim().length > 0) || (jd.mode === 'upload' && jd.file)
  const refs = useRef([])
  const onKey = (e) => {
    const i = modes.findIndex(([m]) => m === jd.mode)
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (i + d + modes.length) % modes.length
    setJd({ ...jd, mode: modes[n][0] }); refs.current[n]?.focus()
  }
  return (
    <div className="flex flex-col gap-20">
      <Head n={3} title="Do you have a job description?" sub="Add one and we also check how well your resume matches it." />
      <div role="radiogroup" aria-label="Job description option" onKeyDown={onKey} className="grid grid-cols-3 gap-8 rounded-[14px] border border-foreground/10 bg-foreground/4 p-6">
        {modes.map(([m, l], i) => (
          <button key={m} ref={(el) => (refs.current[i] = el)} type="button" role="radio" aria-checked={jd.mode === m} tabIndex={jd.mode === m ? 0 : -1} onClick={() => setJd({ ...jd, mode: m })}
            className={clsx('min-h-44 rounded-[10px] px-8 py-6 text-[13px] leading-tight transition-[background-color,color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand sm:text-[15px] motion-reduce:transition-none', jd.mode === m ? 'bg-brand font-medium text-ink shadow-[0_6px_20px_-8px_rgba(253,85,29,0.7)]' : 'text-foreground/75 hover:bg-foreground/8 hover:text-foreground')}>
            {l}
          </button>
        ))}
      </div>
      <div className="min-h-[132px] lg:min-h-[148px]">
        {jd.mode === 'paste' && (
          <div>
            <label htmlFor="rs-jd" className="sr-only">Job description</label>
            <textarea id="rs-jd" rows={5} maxLength={JD_TEXT_MAX} value={jd.text} onChange={(e) => setJd({ ...jd, text: e.target.value })} placeholder="Paste the job description here" className={clsx(FIELD, 'block h-auto resize-none py-12 leading-snug lg:h-[124px]')} />
            <p className="mt-4 text-right text-[12px] text-foreground-muted">{jd.text.length} / {JD_TEXT_MAX}</p>
          </div>
        )}
        {jd.mode === 'upload' && <Drop file={jd.file} onFile={(f) => setJd({ ...jd, file: f })} accept=".pdf,.docx,.txt,application/pdf,text/plain" exts={['pdf', 'docx', 'txt']} max={JD_MAX} maxLabel="2 MB" hint="PDF, DOCX or TXT" ariaLabel="Upload the job description (PDF, DOCX or TXT)" />}
        {jd.mode === 'none' && <p className="flex h-full min-h-[132px] items-center justify-center rounded-[14px] border border-dashed border-foreground/12 px-16 text-center text-[14px] text-foreground-muted lg:min-h-[148px]">No problem. We will score your resume on general ATS readability.</p>}
      </div>
      <div className="flex items-center justify-between gap-12">
        <button type="button" onClick={onBack} className={GHOST}><ArrowLeft size={16} aria-hidden="true" />Back</button>
        <button type="button" disabled={!ready} onClick={onSubmit} className={BTN}>Get my ATS score<ArrowRight size={16} weight="bold" aria-hidden="true" className="transition-transform group-hover:translate-x-2 motion-reduce:transition-none" /></button>
      </div>
    </div>
  )
}

const PROGRESS = ['Reading resume', 'Checking ATS readability', 'Matching keywords', 'Scoring']

function Analysing({ fileName }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => Math.min(n + 1, PROGRESS.length - 1)), 3500)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="mx-auto flex w-full max-w-[460px] flex-col gap-20 py-8" role="status" aria-live="polite">
      <div className="flex flex-col gap-4">
        <p className="text-[12px] font-medium tracking-[0.08em] text-brand uppercase">Step 4 of 4</p>
        <h3 data-step-title tabIndex={-1} className={clsx('text-h4 outline-none', SHORT + 'text-h5')}>Analysing your resume</h3>
        {fileName && <p className="truncate text-[14px] text-foreground-muted">{fileName}</p>}
      </div>
      <div className="h-6 w-full overflow-hidden rounded-full bg-foreground/10">
        <div className="relative h-full overflow-hidden rounded-full bg-brand transition-[width] duration-[3000ms] ease-out motion-reduce:transition-none" style={{ width: `${((i + 1) / PROGRESS.length) * 90}%` }}>
          <span className="absolute inset-y-0 -left-1/2 w-1/2 animate-[ats-sheen_1.6s_linear_infinite] bg-gradient-to-r from-transparent via-white/45 to-transparent motion-reduce:hidden" />
        </div>
      </div>
      <ul className="flex flex-col gap-12 text-[15px]">
        {PROGRESS.map((s, n) => (
          <li key={s} className={clsx('flex items-center gap-12 transition-opacity duration-500 motion-reduce:transition-none', n <= i ? 'opacity-100' : 'opacity-35')}>
            <span className={clsx('flex size-22 shrink-0 items-center justify-center rounded-full border', n < i ? 'border-brand bg-brand text-ink' : n === i ? 'border-brand' : 'border-foreground/30')}>
              {n < i ? <Check size={12} weight="bold" aria-hidden="true" /> : n === i ? <span className="size-8 animate-pulse rounded-full bg-brand" /> : null}
            </span>
            {s}
          </li>
        ))}
      </ul>
      <p className="text-[12px] text-foreground-muted">This can take up to a minute.</p>
    </div>
  )
}

function useCountUp(target) {
  const [n, setN] = useState(prefersReduced() ? target : 0)
  useEffect(() => {
    if (prefersReduced()) return setN(target)
    let raf; const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1400)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return n
}

function Ring({ score, grade }) {
  const n = useCountUp(score)
  const R = 52, C = 2 * Math.PI * R
  return (
    <div className={clsx('relative size-[148px] shrink-0 drop-shadow-[0_0_22px_rgba(253,85,29,0.35)]', SHORT + 'size-[116px]')} role="img" aria-label={`ATS score ${score} out of 100, ${grade}`}>
      <svg viewBox="0 0 120 120" className="size-full -rotate-90">
        <circle cx="60" cy="60" r={R} fill="none" strokeWidth="9" className="stroke-foreground/10" />
        <circle cx="60" cy="60" r={R} fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-brand" strokeDasharray={C} strokeDashoffset={C * (1 - n / 100)} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={clsx('text-[44px] leading-none font-medium tracking-tight tabular-nums', SHORT + 'text-[34px]')}>{n}</span>
        <span className="mt-2 text-[11px] text-foreground-muted">out of 100</span>
      </div>
    </div>
  )
}

function Bar({ label, score, note, i }) {
  const [on, setOn] = useState(prefersReduced())
  useEffect(() => { const t = setTimeout(() => setOn(true), 120 + i * 90); return () => clearTimeout(t) }, [i])
  return (
    <li title={note || undefined}>
      <div className="flex justify-between gap-8 text-[13px]"><span className="truncate">{label}</span><span className="text-foreground-muted tabular-nums">{score}</span></div>
      <div className="mt-5 h-5 overflow-hidden rounded-full bg-foreground/10"><div className="h-full rounded-full bg-brand transition-[width] duration-[900ms] ease-out motion-reduce:transition-none" style={{ width: on ? `${score}%` : 0 }} /></div>
    </li>
  )
}

const PRI = { high: 'bg-red-400/20 text-red-200', medium: 'bg-brand/20 text-brand-muted', low: 'bg-foreground/10 text-foreground-muted' }

function Result({ data, onAgain, canAgain }) {
  const score = clamp(data.score)
  const jd = data.jd && data.jd.provided ? data.jd : null
  const bd = arr(data.breakdown).slice(0, 6)
  const strengths = arr(data.strengths).slice(0, 2)
  const fixes = arr(data.fixes).slice(0, 3)
  const chips = (list, cls) => {
    const l = arr(list)
    return <>{l.slice(0, 5).map((k, i) => <span key={`${k}${i}`} className={clsx('rounded-full px-10 py-2 text-[12px]', cls)}>{str(k)}</span>)}{l.length > 5 && <span className="py-2 text-[12px] text-foreground-muted">+{l.length - 5}</span>}</>
  }
  const h = 'mb-8 text-[12px] font-medium tracking-[0.08em] text-foreground-muted uppercase'
  return (
    <div className="flex h-full flex-col gap-16">
      <h3 data-step-title tabIndex={-1} className="sr-only">Your ATS score</h3>
      <div className="grid min-h-0 flex-1 gap-24 lg:grid-cols-[190px_minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-32">
        <div className="flex flex-col items-center gap-10 text-center">
          <Ring score={score} grade={str(data.grade)} />
          <p className="rounded-full bg-brand/15 px-14 py-3 text-[14px] font-medium text-brand">{str(data.grade)}</p>
          <p className="text-[12px] leading-snug text-foreground-muted lg:line-clamp-4">{str(data.summary)}</p>
        </div>
        <div className="flex min-w-0 flex-col gap-16">
          {bd.length > 0 && (
            <div>
              <p className={h}>Breakdown</p>
              <ul className={clsx('flex flex-col gap-10', SHORT + 'gap-7')}>{bd.map((b, i) => <Bar key={`${b.key}${i}`} i={i} label={str(b.label)} score={clamp(b.score)} note={str(b.note)} />)}</ul>
            </div>
          )}
          {jd && (
            <div>
              <p className={h}>Job match{jd.match_score != null && <span className="ml-8 text-[13px] tracking-normal text-brand normal-case">{clamp(jd.match_score)}%</span>}</p>
              <div className="flex flex-col gap-6 text-[12px]">
                {arr(jd.matched_keywords).length > 0 && <div className="flex flex-wrap items-center gap-4"><span className="mr-2 text-foreground-muted">Matched</span>{chips(jd.matched_keywords, 'bg-green-400/15 text-green-200')}</div>}
                {arr(jd.missing_keywords).length > 0 && <div className="flex flex-wrap items-center gap-4"><span className="mr-2 text-foreground-muted">Missing</span>{chips(jd.missing_keywords, 'bg-red-400/15 text-red-200')}</div>}
              </div>
            </div>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-16">
          {strengths.length > 0 && (
            <div>
              <p className={h}>Strengths</p>
              <ul className="flex flex-col gap-6 text-[13px] leading-snug text-foreground/85">
                {strengths.map((x, i) => <li key={i} className="flex gap-8"><Check size={14} weight="bold" aria-hidden="true" className="mt-2 shrink-0 text-green-300" /><span>{str(x)}</span></li>)}
              </ul>
            </div>
          )}
          {fixes.length > 0 && (
            <div>
              <p className={h}>Fix these first</p>
              <ul className="flex flex-col gap-8">
                {fixes.map((f, i) => (
                  <li key={i} className="flex items-start gap-10 text-[13px] leading-snug text-foreground/85">
                    <span className={clsx('mt-1 w-56 shrink-0 rounded-full py-1 text-center text-[10px] uppercase', PRI[f.priority] || PRI.low)}>{str(f.priority) || 'low'}</span>
                    <span>{str(f.text)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-8 border-t border-foreground/10 pt-16 sm:flex-row sm:justify-end">
        {canAgain && <button type="button" onClick={onAgain} className={clsx(GHOST, 'h-44')}>Check another resume</button>}
        <a href="https://candidate.kareergrowth.com/login" className={clsx(BTN, 'h-44')}>Get started<ArrowRight size={16} weight="bold" aria-hidden="true" className="transition-transform group-hover:translate-x-2 motion-reduce:transition-none" /></a>
      </div>
    </div>
  )
}

function Flow() {
  const [step, setStep] = useState('lead')
  const [token, setToken] = useState('')
  const [file, setFile] = useState(null)
  const [jd, setJd] = useState({ mode: 'none', text: '', file: null })
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [used, setUsed] = useState(0)
  const ctl = useRef(null)
  const root = useRef(null)
  const first = useRef(true)
  const dir = useRef(1)
  const order = ['lead', 'upload', 'jd', 'analysing', 'result']

  useEffect(() => () => ctl.current?.abort(), [])
  useEffect(() => {
    if (first.current) { first.current = false; return }
    const el = root.current
    if (!el) return
    if (!prefersReduced()) el.animate([{ opacity: 0, transform: `translateX(${18 * dir.current}px)` }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' })
    el.querySelector('[data-step-title]')?.focus({ preventScroll: true })
  }, [step])

  const go = (s) => { dir.current = order.indexOf(s) >= order.indexOf(step) ? 1 : -1; setError(''); setStep(s) }

  const submit = async () => {
    setError(''); dir.current = 1; setStep('analysing')
    const fd = new FormData()
    fd.append('lead_token', token)
    fd.append('resume', file)
    if (jd.mode === 'paste' && jd.text.trim()) fd.append('jd_text', jd.text.trim())
    if (jd.mode === 'upload' && jd.file) fd.append('jd_file', jd.file)
    const c = new AbortController()
    ctl.current = c
    const timer = setTimeout(() => c.abort(), TIMEOUT_MS)
    let timedOut = false
    c.signal.addEventListener('abort', () => { timedOut = true })
    try {
      const r = await post(SCORE_URL, fd, c.signal)
      if (r.ok && typeof r.score === 'number') { setResult(r); setUsed((u) => u + 1); setStep('result') }
      else if (r.code === 'bad_token') { setToken(''); dir.current = -1; setError(MESSAGES.bad_token); setStep('lead') }
      else { dir.current = -1; setError(friendly(r)); setStep('jd') }
    } catch (e) {
      if (e.name === 'AbortError' && timedOut && ctl.current === c) { dir.current = -1; setError('That took too long. Please try again.'); setStep('jd') }
    } finally { clearTimeout(timer) }
  }
  const again = () => { setFile(null); setJd({ mode: 'none', text: '', file: null }); setResult(null); go('upload') }
  const index = { lead: 0, upload: 1, jd: 2, analysing: 3, result: 4 }[step]

  return (
    <>
      <Stepper index={index} />
      <div className="relative w-full max-w-[1040px] lg:min-h-0 lg:flex-1 lg:max-h-[540px]">
        <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[8%] -inset-y-[18%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(253,85,29,0.22),rgba(253,85,29,0.07)_55%,transparent)] blur-2xl" />
        <div className="relative flex h-full flex-col justify-center rounded-[24px] border border-foreground/10 bg-[#171617]/95 p-20 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] sm:p-32 lg:p-36">
          {error && <p role="alert" className="mb-16 rounded-[10px] border border-red-400/40 bg-red-400/10 px-14 py-8 text-[13px] text-red-200">{error}</p>}
          <div ref={root}>
            {step === 'lead' && <Lead onDone={(t) => { setToken(t); go('upload') }} />}
            {step === 'upload' && <Resume file={file} setFile={setFile} onNext={() => go('jd')} onBack={() => go('lead')} />}
            {step === 'jd' && <Jd jd={jd} setJd={setJd} onSubmit={submit} onBack={() => go('upload')} />}
            {step === 'analysing' && <Analysing fileName={file?.name} />}
            {step === 'result' && result && <Result data={result} onAgain={again} canAgain={used < 3} />}
          </div>
        </div>
      </div>
    </>
  )
}

export function CenteredAts() {
  return (
    <div className="flex w-full flex-col items-center gap-24 lg:h-full lg:justify-center lg:gap-20">
      <div className="flex flex-col items-center gap-12 text-center">
        <HeadingWipe text="Get your free ATS score." className={clsx('text-h2 text-center', SHORT + 'text-h3')} />
        <LineReveal className="max-w-[560px] text-body text-foreground-muted text-center">Share your details and our team sends you a free ATS-friendly resume, plus your score.</LineReveal>
      </div>
      <Flow />
    </div>
  )
}
