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
  'ai-calling-good-time': {
    layout: 'chat',
    alt: 'The AI introduces itself, asks if it is a good time to talk, and starts the questions when the candidate says yes.',
    messages: [
      { from: 'b', text: 'Hello, this is Riya from Acme.', icon: 'mic' },
      { from: 'b', text: 'Is this a good time to talk?' },
      { from: 'a', text: 'Yes, go ahead.' },
      { from: 'b', text: 'Great. First question...' },
    ],
  },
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
  'ai-calling-question-slots': {
    layout: 'chart',
    alt: 'Each question uses one slot and a question with a follow-up uses two, counted against the question slot limit.',
    kind: 'bars',
    title: 'Question slots used',
    values: [1, 1, 2, 1, 1],
    labels: ['Q1', 'Q2', 'Q3+F', 'Q4', 'Q5'],
    stat: '6 of 6',
    hot: 2,
  },
  // Callback
  'ai-calling-callback': {
    layout: 'chain',
    alt: 'The candidate says it is not a good time, gives a time, and the AI calls back at that time in India time.',
    steps: [
      { icon: 'chat', label: 'Not now' },
      { icon: 'clock', label: 'Time asked', sub: 'in IST' },
      { icon: 'calendar', label: 'Callback set' },
      { icon: 'mic', label: 'Called back', accent: true },
    ],
  },
  // Auto retry + calling window
  'ai-calling-auto-retry': {
    layout: 'loop',
    alt: 'When the candidate does not pick up, the AI re-calls after a set gap inside the calling hours, up to the maximum attempts.',
    center: 'No answer',
    steps: [
      { icon: 'mic', label: 'Call' },
      { icon: 'x', label: 'No answer' },
      { icon: 'clock', label: 'Wait gap' },
      { icon: 'calendar', label: 'In window' },
    ],
  },
  // Job doubts + salary
  'ai-calling-job-doubts': {
    layout: 'chat',
    alt: 'The candidate asks about the role, the AI answers from the job description, shares salary only if enabled, then returns to its question.',
    messages: [
      { from: 'a', text: 'Is the role remote?', icon: 'user' },
      { from: 'b', text: 'It is hybrid, per the JD.', icon: 'mic' },
      { from: 'a', text: 'What is the salary?' },
      { from: 'b', text: 'Team will share salary.' },
    ],
  },
  // Pipeline stage per job
  'ai-calling-job-stage': {
    layout: 'columns',
    alt: 'A job with AI calling switched on gets an AI Calling column in its pipeline before Schedule Interview, and a candidate moves into it.',
    columns: [
      { label: 'Applied', cards: 2 },
      { label: 'AI Calling', cards: 1 },
      { label: 'Interview', cards: 1 },
    ],
  },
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
  // Silence / max length limits
  'ai-calling-call-limits': {
    layout: 'fan-in',
    alt: 'The super admin sets the silence cutoff and the maximum call minutes, and every AI call follows those limits.',
    sources: [
      { icon: 'clock', label: 'Max minutes' },
      { icon: 'mic', label: 'Silence' },
      { icon: 'settings', label: 'Daily cap' },
    ],
    result: { icon: 'shield', label: 'Call limits', sub: 'auto hang-up', accent: true },
  },
  // Minutes credit
  'ai-calling-minutes-credit': {
    layout: 'chain',
    alt: 'The platform admin grants calling minutes to an organisation, each call is charged from real duration, and low or used-up minutes show a warning.',
    steps: [
      { icon: 'dollar', label: 'Grant min' },
      { icon: 'mic', label: 'Calls', sub: 'real time' },
      { icon: 'chart', label: 'Min left' },
      { icon: 'warning', label: 'Low alert', accent: true },
    ],
  },
  // Status tracking
  'ai-calling-call-status': {
    layout: 'rank',
    alt: 'Calls move through Queued, Ringing, In progress and Completed, with failed, no answer, busy and cancelled outcomes tracked on the calls page.',
    input: { icon: 'list', label: 'Calls page' },
    rows: [
      { label: 'Completed', score: 92 },
      { label: 'In progress', score: 70 },
      { label: 'Ringing', score: 45 },
      { label: 'No answer', score: 20 },
    ],
  },
}

export const redirects = {}

export default specs
