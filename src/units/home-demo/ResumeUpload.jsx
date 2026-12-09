import { useRef, useState } from 'react'
import clsx from 'clsx'
import { UploadSimple } from '@phosphor-icons/react'
import { checkResumeFile } from './ResumeScore'
import { IconField } from './IconField'
import { ParticleDashes } from './ParticleDashes'

const SHOW_ICON_FIELD = true // floating ATS/resume/JD icon backdrop (IconField.jsx)
const SHOW_PARTICLES = false // dash-particle backdrop (ParticleDashes.jsx), kept but hidden

// Left box: just an "Upload Resume" button and a short description. It is the upload step of the flow on the right.
export function ResumeUpload({ ats, apiRef }) {
  const input = useRef(null)
  const [hint, setHint] = useState('')
  const [err, setErr] = useState('')
  const [over, setOver] = useState(false)
  const ready = !!ats.tokenReady

  const open = () => {
    setErr('')
    if (!ready) { setHint('Add your details first'); apiRef.current?.needDetails?.(); return }
    setHint('')
    input.current?.click()
  }
  const take = (f) => {
    if (!f) return
    if (!ready) { setHint('Add your details first'); apiRef.current?.needDetails?.(); return }
    const m = checkResumeFile(f)
    if (m) return setErr(m)
    setErr(''); setHint('')
    apiRef.current?.pickFile?.(f)
  }
  const phase = ats.phase
  const hasFile = ready && ats.fileName && phase !== 'idle'

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files?.[0]) }}
      className={clsx('absolute inset-0 overflow-hidden bg-[#f2f2ef] text-ink transition-colors', over && 'bg-[#ffe6dc]')}
    >
      {SHOW_ICON_FIELD ? <IconField /> : SHOW_PARTICLES ? <ParticleDashes /> : null}
      <div className="relative z-10 flex size-full flex-col items-center justify-center gap-12 px-24 text-center">
      <input ref={input} type="file" aria-label="Upload your resume (PDF or DOCX)" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="sr-only" tabIndex={-1} onChange={(e) => { take(e.target.files?.[0]); e.target.value = '' }} />
      {hasFile ? (
        <>
          <p className="max-w-full truncate text-h5">{ats.fileName}</p>
          <p role="status" className="text-[13px] text-ink/60">
            {phase === 'scanning' ? 'Analysing your resume...' : phase === 'result' ? 'Your score is ready on the right.' : 'Resume added. Choose a job description on the right.'}
          </p>
          {phase !== 'scanning' && <button type="button" onClick={open} className="text-[13px] text-ink underline underline-offset-2 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">Replace</button>}
        </>
      ) : (
        <>
          <button type="button" onClick={open} className="inline-flex h-48 items-center gap-8 rounded-[7px] bg-brand px-28 text-[16px] font-medium text-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
            <UploadSimple size={18} weight="bold" aria-hidden="true" />
            Upload Resume
          </button>
          <p className="max-w-[30ch] text-[13px] leading-snug text-ink/60">PDF or DOCX, up to 3 MB. Get your ATS score in seconds.</p>
        </>
      )}
      <p role="status" className={clsx('min-h-[18px] text-[13px]', err ? 'text-red-600' : 'text-brand')}>{err || hint}</p>
      </div>
    </div>
  )
}
