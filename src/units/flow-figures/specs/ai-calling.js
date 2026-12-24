// AI calling (new category, slug "ai-calling"). Facts: AdminBackend/docs/ai-calling.md and services/calling.
const specs = {
  // Start an AI call (Call now / Schedule)
  'ai-calling-call-now': {
    layout: 'chain',
    alt: 'A recruiter moves a candidate to AI Calling, picks Call now or Schedule, and the AI phones the candidate.',
    steps: [
      { icon: 'user', label: 'Candidate' },
      { icon: 'list', label: 'AI Calling', sub: 'stage' },
      { icon: 'calendar', label: 'Now or later', sub: 'IST' },
      { icon: 'mic', label: 'AI calls', accent: true },
    ],
  },
  // Availability check
  // Per-job questions with follow-ups
  'ai-calling-job-questions': {
    layout: 'checklist',
    alt: 'Each job gets its own screening questions, with an optional follow-up question, saved for that job.',
    title: 'Questions for this job',
    items: [
      { label: 'Notice period?' },
      { label: 'Current CTC?' },
      { label: 'Why this role?' },
      { label: 'Follow-up asked' },
    ],
    result: { label: 'Saved for job' },
  },
  // Slot budget
  // Callback
  // Auto retry + calling window
  // Job doubts + salary
  // Pipeline stage per job
  // Result in profile
  'ai-calling-call-result': {
    layout: 'score',
    alt: 'After the call, the transcript is turned into a summary and a fit score out of 10 shown in the candidate profile.',
    input: { icon: 'mic', label: 'Transcript' },
    label: 'Call score',
    score: 80,
    bars: [
      { label: 'Interest', value: 85 },
      { label: 'Fit', value: 75 },
      { label: 'Summary', value: 90 },
    ],
  },
  // Follow-up after a call
  'ai-calling-auto-follow-up': {
    layout: 'chain',
    alt: 'After a call ends, a follow-up to the candidate happens automatically.',
    steps: [
      { icon: 'mic', label: 'Call ends' },
      { icon: 'calendar', label: 'Follow-up', accent: true },
      { icon: 'user', label: 'Candidate' },
    ],
  },
  // Silence / max length limits
  // Minutes credit
  // Status tracking
}

export const redirects = {}

export default specs
