// Screening (category slug "button"). One figure per kept box; see REMOVED.md for the merged duplicates.
const specs = {
  // Resume Studio
  'text-underline': {
    layout: 'loop',
    alt: 'A resume PDF is uploaded and parsed, edited inline on an ATS Friendly template, improved with AI Enhance per section and exported as a PDF.',
    center: 'Resume',
    steps: [
      { icon: 'upload', label: 'Upload' },
      { icon: 'edit', label: 'Edit' },
      { icon: 'ai', label: 'AI Enhance' },
      { icon: 'pdf', label: 'Export PDF', accent: true },
    ],
  },
  // ATS score in real time
  'rainbow-button': {
    layout: 'score',
    alt: 'A resume and job description are checked by AI, the ATS score fills up to 92 out of 100 with keyword, strengths and summary bars.',
    input: { icon: 'document', label: 'Resume + JD' },
    label: 'ATS score',
    score: 92,
    bars: [
      { label: 'Keywords', value: 94 },
      { label: 'Strengths', value: 88 },
      { label: 'Summary', value: 80 },
    ],
  },
  // AI Candidate Screening
  'magnetic-button': {
    layout: 'chain',
    alt: 'An applicant resume is scored 0 to 100 against the job, below 50 it is Resume Rejected, otherwise the candidate is Active and moves on to Recommended.',
    steps: [
      { icon: 'document', label: 'Resume', sub: 'parsed' },
      { icon: 'ai', label: 'ATS score', sub: 'Skills 30% Exp 25%' },
      { icon: 'filter', label: 'Active', sub: 'score 50 or more' },
      { icon: 'star', label: 'Recommended', sub: 'assessment over 70', accent: true },
    ],
  },
  // Smart Resume Match & Ranking
  'jiggly-button': {
    layout: 'rank',
    alt: 'A job description with weighted criteria is matched against applicant resumes, which are sorted by match score, best first.',
    input: { icon: 'target', label: 'JD + weights' },
    rows: [
      { label: 'Candidate A', score: 91 },
      { label: 'Candidate B', score: 78 },
      { label: 'Candidate C', score: 64 },
      { label: 'Candidate D', score: 42 },
    ],
  },
  // Recruiters Platform
  'background-fill-button': {
    layout: 'fan-in',
    alt: 'AI calling agents, proctored coding tests, ATS resume ranking and interviews all feed one hiring decision for top talent.',
    sources: [
      { icon: 'mic', label: 'AI calling' },
      { icon: 'code', label: 'Coding test' },
      { icon: 'chart', label: 'ATS rank' },
      { icon: 'video', label: 'Interview' },
    ],
    result: { icon: 'trophy', label: 'Top talent', sub: 'hire', accent: true },
  },
}

/** removed duplicate slug -> kept slug */
export const redirects = {
  'icon-button': 'text-underline',
  'curve-fill-button': 'text-underline',
  'circle-fill-button': 'text-underline',
}

export default specs
