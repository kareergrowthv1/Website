import { useEffect, useId, useRef, useState } from 'react'
import clsx from 'clsx'
import { ArrowLink } from '../../components'

export const LEAD_URL = '/api/resume-lead.php'
export const SCORE_URL = '/api/resume-score.php'
export const RESUME_MAX = 3 * 1024 * 1024
export const JD_MAX = 2 * 1024 * 1024
export const JD_TEXT_MAX = 8000
export const TIMEOUT_MS = 60000

export const MESSAGES = {
  rate_limited: 'You have reached the limit for now. Please try again a little later.',
  bad_token: 'Your session expired. Please share your details again to continue.',
  bad_file: 'We could not read that file. Try a text-based PDF or DOCX.',
  too_large: 'That file is too large. Resumes can be up to 3 MB.',
  ai_unavailable: 'Our scoring service is busy right now. Please try again in a minute.',
}
export function checkResumeFile(f) {
  if (!['pdf', 'docx'].includes(extOf(f))) return 'That file type is not supported. Use PDF or DOCX.'
  if (f.size > RESUME_MAX) return `That file is ${fmtSize(f.size)}. The limit is 3 MB.`
  if (f.size === 0) return 'That file looks empty.'
  return ''
}
export const GENERIC = 'Something went wrong. Please try again.'

export const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
export const fmtSize = (n) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)
export const extOf = (f) => (f.name.split('.').pop() || '').toLowerCase()

export async function post(url, body, signal) {
  let res
  try {
    res = await fetch(url, { method: 'POST', body, signal, ...(typeof body === 'string' ? { headers: { 'Content-Type': 'application/json' } } : {}) })
  } catch (e) {
    if (e.name === 'AbortError') throw e
    return { ok: false, code: 'network', message: '' }
  }
  try {
    const data = await res.json()
    return data && typeof data === 'object' ? data : { ok: false, code: 'bad_response' }
  } catch {
    return { ok: false, code: res.status === 413 ? 'too_large' : 'bad_response' }
  }
}

export const friendly = (r) => (r.code === 'network' ? 'We could not reach the server. Check your connection and try again.' : MESSAGES[r.code] || GENERIC)

const ROW = 'relative flex h-40 items-center justify-between gap-12 border border-foreground/8 bg-foreground/4 px-12 text-[14px] transition-colors focus-within:border-brand/60 hover:bg-foreground/5.5'
const FIELD = 'w-full min-w-0 rounded-[7px] border border-foreground/10 bg-foreground/4 px-12 h-36 text-[14px] text-foreground outline-none placeholder:text-foreground-muted focus:border-brand/70 aria-[invalid=true]:border-red-400/70'
const BTN = 'inline-flex h-38 items-center justify-center gap-8 rounded-[7px] bg-brand px-20 text-[14px] font-medium text-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-40'
const BTN2 = 'inline-flex h-38 items-center justify-center rounded-[7px] border border-foreground/15 px-16 text-[14px] text-foreground transition-colors hover:bg-foreground/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'

function StepLabel({ children }) {
  return <p data-step-title tabIndex={-1} className="text-h5 outline-none">{children}</p>
}

function Err({ id, children }) {
  return <p id={id} role="alert" className="mt-4 text-[12px] text-red-300">{children}</p>
}

function LeadStep({ onDone }) {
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
  const Field = ({ k, label, ...p }) => (
    <div>
      <label htmlFor={`rs-${k}`} className="mb-4 block text-[12px] leading-none text-foreground-muted">{label}</label>
      <input id={`rs-${k}`} name={k} value={v[k]} onChange={set(k)} onBlur={blur(k)} className={FIELD} aria-invalid={!!vis(k)} aria-describedby={vis(k) ? `rs-${k}-e` : undefined} {...p} />
      {vis(k) && <Err id={`rs-${k}-e`}>{errs[k]}</Err>}
    </div>
  )
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-12">
      <StepLabel>Your details</StepLabel>
      <div className="flex flex-col gap-8">
        {Field({ k: 'name', label: 'Full name', type: 'text', autoComplete: 'name', placeholder: 'Your name' })}
        {Field({ k: 'email', label: 'Email', type: 'email', inputMode: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}
        {Field({ k: 'phone', label: 'Phone', type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '+91 98765 43210' })}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} /></label>
      </div>
      <div>
        <label className="flex items-start gap-10 text-[12px] leading-snug text-foreground-muted">
          <input type="checkbox" checked={v.consent} onChange={set('consent')} onBlur={blur('consent')} aria-invalid={!!vis('consent')} className="mt-2 size-16 shrink-0 appearance-none rounded-[3px] border border-foreground/30 checked:border-brand checked:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" />
          <span>I agree that KareerGrowth may use these details only to contact me about my resume, and that my resume text is analysed by an AI service to produce the score. See the <ArrowLink inline href="/privacy" className="text-foreground">privacy policy</ArrowLink>.</span>
        </label>
        {vis('consent') && <Err>{errs.consent}</Err>}
      </div>
      {serverErr && <Err>{serverErr}</Err>}
      <button type="submit" disabled={busy} className={BTN}>{busy ? 'Saving...' : 'Continue'}</button>
    </form>
  )
}

function DropZone({ file, onFile, accept, exts, max, maxLabel, label, hint }) {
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
  if (file) {
    return (
      <div className="flex items-center justify-between gap-12 rounded-[7px] border border-foreground/10 bg-foreground/4 px-12 py-10 text-[13px]">
        <span className="min-w-0 truncate">{file.name} <span className="text-foreground-muted">({fmtSize(file.size)})</span></span>
        <span className="flex shrink-0 gap-12">
          <button type="button" onClick={() => input.current?.click()} className="text-foreground-muted underline hover:text-foreground">Replace</button>
          <button type="button" onClick={() => { onFile(null); setErr('') }} className="text-foreground-muted underline hover:text-foreground" aria-label={`Remove ${file.name}`}>Remove</button>
        </span>
        <input ref={input} type="file" accept={accept} className="hidden" tabIndex={-1} onChange={(e) => { take(e.target.files?.[0]); e.target.value = '' }} />
      </div>
    )
  }
  return (
    <div>
      <label
        htmlFor={id}
        onDragOver={(e) => { e.preventDefault(); setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files?.[0]) }}
        className={clsx('flex cursor-pointer flex-col items-center justify-center gap-4 rounded-[7px] border border-dashed px-16 py-20 text-center text-[13px] transition-colors focus-within:outline-2 focus-within:outline-brand', over ? 'border-brand bg-brand/10' : 'border-foreground/20 bg-foreground/4 hover:bg-foreground/6')}
      >
        <span className="text-foreground">{label}</span>
        <span className="text-[12px] text-foreground-muted">{hint}, up to {maxLabel}</span>
        <input id={id} ref={input} type="file" accept={accept} className="sr-only" onChange={(e) => { take(e.target.files?.[0]); e.target.value = '' }} />
      </label>
      {err && <Err>{err}</Err>}
    </div>
  )
}

function UploadStep({ file, setFile, onNext, onBack }) {
  return (
    <div className="flex flex-col gap-12">
      <StepLabel>Your resume</StepLabel>
      {file
        ? <DropZone file={file} onFile={setFile} accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" exts={['pdf', 'docx']} max={RESUME_MAX} maxLabel="3 MB" label="" hint="PDF or DOCX" />
        : <p className="text-[13px] text-foreground-muted">Use the Upload Resume button on the left. PDF or DOCX, up to 3 MB.</p>}
      <div className="flex gap-8">
        <button type="button" onClick={onBack} className={BTN2}>Back</button>
        <button type="button" disabled={!file} onClick={onNext} className={clsx(BTN, 'flex-1')}>Next</button>
      </div>
    </div>
  )
}

function JdStep({ jd, setJd, onSubmit, onBack }) {
  const modes = [['paste', 'Paste it'], ['upload', 'Upload it'], ['none', 'No JD, that’s fine']]
  const ready = jd.mode === 'none' || (jd.mode === 'paste' && jd.text.trim().length > 0) || (jd.mode === 'upload' && jd.file)
  return (
    <div className="flex flex-col gap-12">
      <StepLabel>Do you have a job description?</StepLabel>
      <div role="radiogroup" aria-label="Job description option" className="grid grid-cols-3 gap-8">
        {modes.map(([m, l]) => (
          <button key={m} type="button" role="radio" aria-checked={jd.mode === m} onClick={() => setJd({ ...jd, mode: m })}
            className={clsx('min-h-40 rounded-[7px] border px-8 py-4 text-[12px] leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand', jd.mode === m ? 'border-brand bg-brand/15 text-foreground' : 'border-foreground/8 bg-foreground/4 text-foreground/80 hover:bg-foreground/5.5')}>
            {l}
          </button>
        ))}
      </div>
      {jd.mode === 'paste' && (
        <div>
          <label htmlFor="rs-jd" className="sr-only">Job description</label>
          <textarea id="rs-jd" rows={3} maxLength={JD_TEXT_MAX} value={jd.text} onChange={(e) => setJd({ ...jd, text: e.target.value })} placeholder="Paste the job description here" className={clsx(FIELD, 'h-auto resize-y py-10')} />
          <p className="mt-4 text-right text-[12px] text-foreground-muted">{jd.text.length} / {JD_TEXT_MAX}</p>
        </div>
      )}
      {jd.mode === 'upload' && (
        <DropZone file={jd.file} onFile={(f) => setJd({ ...jd, file: f })} accept=".pdf,.docx,.txt,application/pdf,text/plain" exts={['pdf', 'docx', 'txt']} max={JD_MAX} maxLabel="2 MB" label="Drop the job description or click to browse" hint="PDF, DOCX or TXT" />
      )}
      <div className="flex gap-8">
        <button type="button" onClick={onBack} className={BTN2}>Back</button>
        <button type="button" disabled={!ready} onClick={onSubmit} className={clsx(BTN, 'flex-1')}>Get my ATS score</button>
      </div>
    </div>
  )
}

const PROGRESS = ['Reading resume', 'Checking ATS readability', 'Matching keywords']

function Analysing({ withJd }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => Math.min(n + 1, PROGRESS.length - 1)), 4000)
    return () => clearInterval(t)
  }, [])
  const steps = withJd ? PROGRESS : PROGRESS.slice(0, 2).concat('Scoring')
  return (
    <div className="flex flex-col gap-16 py-8 lg:py-24" role="status" aria-live="polite">
      <StepLabel>Analysing your resume</StepLabel>
      <div className="h-2 w-full overflow-hidden bg-foreground/10"><div className="h-full bg-brand transition-[width] duration-[3000ms] ease-out" style={{ width: `${((i + 1) / steps.length) * 90}%` }} /></div>
      <ul className="flex flex-col gap-8 text-[13px]">
        {steps.map((s, n) => (
          <li key={s} className={clsx('flex items-center gap-8 transition-opacity', n <= i ? 'opacity-100' : 'opacity-35')}>
            <span className={clsx('size-8 rounded-full', n < i ? 'bg-brand' : n === i ? 'animate-pulse bg-brand' : 'bg-foreground/30')} />{s}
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
      const p = Math.min(1, (t - t0) / 1200)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return n
}

export const clamp = (n) => Math.max(0, Math.min(100, Number.isFinite(+n) ? Math.round(+n) : 0))
export const arr = (a) => (Array.isArray(a) ? a : [])
export const str = (s) => (typeof s === 'string' ? s : '')

function Ring({ score, grade }) {
  const n = useCountUp(score)
  const R = 52, C = 2 * Math.PI * R
  return (
    <div className="relative size-72 shrink-0" role="img" aria-label={`ATS score ${score} out of 100, ${grade}`}>
      <svg viewBox="0 0 120 120" className="size-full -rotate-90">
        <circle cx="60" cy="60" r={R} fill="none" strokeWidth="8" className="stroke-foreground/10" />
        <circle cx="60" cy="60" r={R} fill="none" strokeWidth="8" strokeLinecap="butt" className="stroke-brand" strokeDasharray={C} strokeDashoffset={C * (1 - n / 100)} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-h5 leading-none">{n}</span>
        <span className="mt-2 text-[11px] text-foreground-muted">{grade}</span>
      </div>
    </div>
  )
}

const PRI = { high: 'bg-red-400/20 text-red-200', medium: 'bg-brand/20 text-brand-muted', low: 'bg-foreground/10 text-foreground-muted' }

const top = (list, n) => arr(list).slice(0, n)

function Result({ data, onAgain, canAgain }) {
  const score = clamp(data.score)
  const jd = data.jd && data.jd.provided ? data.jd : null
  const chips = (list, cls) => {
    const l = arr(list)
    return <>{l.slice(0, 4).map((k, i) => <span key={`${k}${i}`} className={clsx('px-6 py-1 text-[11px]', cls)}>{str(k)}</span>)}{l.length > 4 && <span className="px-4 py-1 text-[11px] text-foreground-muted">+{l.length - 4}</span>}</>
  }
  const strengths = top(data.strengths, 1), fixes = top(data.fixes, 2), bd = top(data.breakdown, 4)
  return (
    <div className="flex flex-col gap-12">
      <StepLabel>Your ATS score</StepLabel>
      <div className="flex flex-col gap-10">
        <div className="flex items-center gap-12">
          <div><Ring score={score} grade={str(data.grade)} /></div>
          <p className="min-w-0 text-[13px] leading-snug text-foreground-muted line-clamp-3">{str(data.summary)}</p>
        </div>
        {bd.length > 0 && (
          <ul className="grid grid-cols-2 gap-x-12 gap-y-4">
            {bd.map((b, i) => (
              <li key={`${b.key}${i}`} className="text-[12px]" title={str(b.note)}>
                <div className="flex justify-between gap-8"><span>{str(b.label)}</span><span className="text-foreground-muted">{clamp(b.score)}</span></div>
                <div className="mt-2 h-3 bg-foreground/10"><div className="h-full bg-brand transition-[width] duration-700" style={{ width: `${clamp(b.score)}%` }} /></div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex flex-col gap-8 text-[12px]">
        {jd && (
          <div className="rounded-[7px] border border-foreground/10 bg-foreground/4 p-10">
            <p className="text-[13px]">Job description match{jd.match_score != null && <span className="ml-8 text-brand">{clamp(jd.match_score)}%</span>}</p>
            {arr(jd.matched_keywords).length > 0 && <div className="mt-6 flex flex-wrap items-center gap-4"><span className="text-foreground-muted">Matched</span>{chips(jd.matched_keywords, 'bg-green-400/15 text-green-200')}</div>}
            {arr(jd.missing_keywords).length > 0 && <div className="mt-6 flex flex-wrap items-center gap-4"><span className="text-foreground-muted">Missing</span>{chips(jd.missing_keywords, 'bg-red-400/15 text-red-200')}</div>}
          </div>
        )}
        {strengths.length > 0 && (
          <div className="lg:[@media(max-height:800px)]:hidden">
            <p className="text-[13px]">Strengths</p>
            <ul className="mt-2 list-disc pl-16 leading-snug text-foreground-muted">{strengths.map((x, i) => <li key={i}>{str(x)}</li>)}</ul>
          </div>
        )}
        {fixes.length > 0 && (
          <div>
            <p className="text-[13px]">Fix these first</p>
            <ul className="mt-4 flex flex-col gap-4">
              {fixes.map((f, i) => (
                <li key={i} className="flex items-start gap-8 leading-snug text-foreground-muted">
                  <span className={clsx('shrink-0 px-6 py-1 text-[10px] uppercase', PRI[f.priority] || PRI.low)}>{str(f.priority) || 'low'}</span>
                  <span>{str(f.text)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex flex-wrap gap-8">
          {canAgain && <button type="button" onClick={onAgain} className={BTN2}>Check another resume</button>}
          <a href="https://candidate.kareergrowth.com/login" className={clsx(BTN, 'no-underline')}>Get started</a>
        </div>
      </div>
    </div>
  )
}

export function ResumeScore({ onStage, apiRef }) {
  const [step, setStep] = useState('lead')
  const [token, setToken] = useState('')
  const tokenRef = useRef('')
  const stepRef = useRef('lead')
  const setTok = (t) => { tokenRef.current = t; setToken(t) }
  const [file, setFile] = useState(null)
  const [jd, setJd] = useState({ mode: 'none', text: '', file: null })
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [used, setUsed] = useState(0)
  const ctl = useRef(null)
  const root = useRef(null)
  const first = useRef(true)

  useEffect(() => () => ctl.current?.abort(), [])
  useEffect(() => {
    if (first.current) { first.current = false; return }
    const el = root.current
    if (!el) return
    if (!prefersReduced()) el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' })
    el.querySelector('[data-step-title]')?.focus({ preventScroll: true })
  }, [step])

  const stage = (x) => onStage?.({ ...x, tokenReady: !!tokenRef.current })
  const go = (s) => { stepRef.current = s; setError(''); setStep(s) }

  const submit = async () => {
    setError(''); setStep('analysing'); stage({ phase: 'scanning', fileName: file?.name, fileSize: file?.size })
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
      if (r.ok && typeof r.score === 'number') { setResult(r); setUsed((u) => u + 1); setStep('result'); stage({ phase: 'result', fileName: file?.name, fileSize: file?.size, grade: str(r.grade), missing: arr(r.jd && r.jd.provided ? r.jd.missing_keywords : []).map(str), score: clamp(r.score), rows: arr(r.breakdown).slice(0, 6).map((b) => ({ label: str(b.label), score: clamp(b.score) })) }) }
      else if (r.code === 'bad_token') { setTok(''); setError(MESSAGES.bad_token); go('lead'); stage({ phase: 'idle' }) }
      else { setError(friendly(r)); setStep('jd'); stage({ phase: 'uploaded', fileName: file?.name, fileSize: file?.size }) }
    } catch (e) {
      if (e.name === 'AbortError' && timedOut && ctl.current === c) { setError('That took too long. Please try again.'); setStep('jd'); stage({ phase: 'uploaded', fileName: file?.name, fileSize: file?.size }) }
    } finally { clearTimeout(timer) }
  }

  if (apiRef) {
    apiRef.current = {
      pickFile: (f) => {
        setFile(f)
        stage({ phase: 'uploaded', fileName: f.name, fileSize: f.size })
        if (stepRef.current === 'upload') go('jd')
      },
      needDetails: () => {
        if (stepRef.current !== 'lead') go('lead')
        setTimeout(() => document.getElementById('rs-name')?.focus(), 0)
      },
    }
  }
  const again = () => { stage({ phase: 'idle' }); setFile(null); setJd({ mode: 'none', text: '', file: null }); setResult(null); go('upload') }

  return (
    <div className={clsx('relative flex flex-col gap-12')}>
      {error && step !== 'analysing' && <p role="alert" className="rounded-[7px] border border-red-400/40 bg-red-400/10 px-12 py-6 text-[13px] text-red-200">{error}</p>}
      <div ref={root}>
        {step === 'lead' && <LeadStep onDone={(t) => { setTok(t); stage({ phase: 'idle' }); go('upload') }} />}
        {step === 'upload' && <UploadStep file={file} setFile={(f) => { setFile(f); stage(f ? { phase: 'uploaded', fileName: f.name, fileSize: f.size } : { phase: 'idle' }) }} onNext={() => go('jd')} onBack={() => go('lead')} />}
        {step === 'jd' && <JdStep jd={jd} setJd={setJd} onSubmit={submit} onBack={() => go('upload')} />}
        {step === 'analysing' && <Analysing withJd={jd.mode !== 'none'} />}
        {step === 'result' && result && <Result data={result} onAgain={again} canAgain={used < 3} />}
      </div>
    </div>
  )
}
