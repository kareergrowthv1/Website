// Screening (category slug "button"). One figure per kept box; see REMOVED.md for the merged duplicates.
const specs = {
  // Resume Studio
  'text-underline': {
    layout: 'chain',
    alt: 'A resume is edited, AI keyword suggestions are applied, a template is chosen and it is exported as a PDF.',
    steps: [
      { icon: 'edit', label: 'Edit resume' },
      { icon: 'ai', label: 'AI keywords' },
      { icon: 'layers', label: 'Template' },
      { icon: 'pdf', label: 'PDF', accent: true },
    ],
  },
  // ATS score in real time
  'rainbow-button': {
    layout: 'score',
    alt: 'A resume is checked by the ATS and its score fills up to 92, with keyword, format and skills bars.',
    input: { icon: 'document', label: 'Resume' },
    label: 'ATS score',
    score: 92,
    bars: [
      { label: 'Keywords', value: 94 },
      { label: 'Format', value: 90 },
      { label: 'Skills', value: 86 },
    ],
  },
  // AI Candidate Screening
  'magnetic-button': {
    layout: 'chain',
    alt: 'Applicants are parsed and scored by AI against the job criteria, and the top ones become a shortlist.',
    steps: [
      { icon: 'users', label: 'Applicants' },
      { icon: 'ai', label: 'Parse and score' },
      { icon: 'star', label: 'Shortlist', sub: 'Top matches', accent: true },
    ],
  },
  // Smart Resume Match & Ranking
  'jiggly-button': {
    layout: 'rank',
    alt: 'A job description and a pile of resumes go in, and the resumes come out ranked by match score, best first.',
    input: { icon: 'document', label: 'JD + resumes' },
    rows: [
      { label: 'Candidate A', score: 94 },
      { label: 'Candidate B', score: 87 },
      { label: 'Candidate C', score: 71 },
      { label: 'Candidate D', score: 58 },
    ],
  },
  // Recruiters Platform
  'background-fill-button': {
    layout: 'chain',
    alt: 'A recruiter posts a job, screens candidates, runs interviews and sends an offer, all in one pipeline.',
    steps: [
      { icon: 'briefcase', label: 'Post job' },
      { icon: 'search', label: 'Screen' },
      { icon: 'video', label: 'Interview' },
      { icon: 'check', label: 'Offer', accent: true },
    ],
  },
}

/** removed duplicate slug -> kept slug */
export const redirects = {
  'icon-button': 'text-underline',
  'curve-fill-button': 'text-underline',
  'circle-fill-button': 'text-underline',
}

export default specs
