// Interviews (category slug "experimental"). One figure per kept box; see interviews.removals.json for merged duplicates.
const specs = {
  // AI Mock Interview (4 rounds, feedback and scoring)
  'dappled-light': {
    layout: 'loop',
    alt: 'Four interview rounds, communication, technical, aptitude and HR, are practised in a cycle with AI feedback after each one.',
    steps: [
      { icon: 'chat', label: 'Communication' },
      { icon: 'code', label: 'Technical' },
      { icon: 'sliders', label: 'Aptitude' },
      { icon: 'users', label: 'HR', accent: true },
    ],
  },
  // DSA & coding practice
  'text-shimmer-wave': {
    layout: 'checklist',
    alt: 'DSA problems filtered by difficulty, topic and company are solved one by one with complexity breakdowns.',
    title: 'DSA problems',
    items: [{ label: 'Pick topic' }, { label: 'Solve problem' }, { label: 'See solution' }],
    result: { label: 'O(n) time' },
  },
  // Practice Hub
  'image-fly-in': {
    layout: 'fan-in',
    alt: 'DSA, coding challenges and aptitude sets are gathered into one role-based practice hub.',
    sources: [
      { icon: 'code', label: 'DSA' },
      { icon: 'bolt', label: 'Challenges' },
      { icon: 'sliders', label: 'Aptitude' },
    ],
    result: { icon: 'target', label: 'Practice sets', sub: 'by role', accent: true },
  },
  // Gaze Tracking
  'gooey-menu': {
    layout: 'checklist',
    alt: 'A locked-down test is monitored for gaze, audio and tab anomalies and the session is flagged clean or suspicious.',
    title: 'Proctoring',
    items: [{ label: 'Gaze on screen' }, { label: 'Audio clean' }, { label: 'Browser locked' }],
    result: { label: 'Integrity OK' },
  },
  // Cognitive Video Evaluation
  'random-rotate': {
    layout: 'chain',
    alt: 'A video interview is transcribed, checked for sentiment and turned into behavioral insights for screening.',
    steps: [
      { icon: 'video', label: 'Video' },
      { icon: 'mic', label: 'Transcript' },
      { icon: 'eye', label: 'Sentiment' },
      { icon: 'chart', label: 'Insights', accent: true },
    ],
  },
  // Interactive Interview Coach
  'marquee': {
    layout: 'chat',
    alt: 'A role-specific interviewer asks a question, the candidate answers and the coach gives feedback on tone and delivery.',
    messages: [
      { from: 'b', text: 'Tell me about yourself' },
      { from: 'a', text: 'I am a data analyst...' },
      { from: 'b', text: 'Good. Slow down a bit.' },
    ],
  },
  // Interview schedule & reminders
  'image-trail': {
    layout: 'calendar',
    alt: 'An interview date is added to the calendar and a reminder with prep links arrives before the round.',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    busy: [[0, 1], [2, 0], [3, 2]],
    pick: [1, 1],
    label: 'Reminder set',
  },
  // Automated Interview Scheduler
  'custom-cursor': {
    layout: 'columns',
    alt: 'Interviews move from scheduled to feedback collected to scorecard done as the hiring team stays aligned.',
    columns: [{ label: 'Scheduled' }, { label: 'Feedback' }, { label: 'Scorecard' }],
  },
}

export const redirects = {
  'gooey-preloader': 'dappled-light',
  'elastic-divider': 'dappled-light',
  '3d-card-flip': 'dappled-light',
  'image-vignette': 'text-shimmer-wave',
}

export default specs
