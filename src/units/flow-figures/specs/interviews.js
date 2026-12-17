// Interviews (category slug "experimental"). One figure per kept box; see interviews.removals.json for merged duplicates.
const specs = {
  // AI Mock Interview: package flow /ai (form > Kareer Bot voice round > aptitude > coding > report)
  'dappled-light': {
    layout: 'chain',
    alt: 'A candidate enters job title and JD, answers Kareer Bot by voice, takes aptitude and coding rounds and gets a scored report.',
    caption: 'Overall = 40% talk + 40% code + 20% aptitude',
    steps: [
      { icon: 'edit', label: 'Job + JD' },
      { icon: 'mic', label: 'Kareer Bot' },
      { icon: 'sliders', label: 'Aptitude' },
      { icon: 'code', label: 'Coding' },
      { icon: 'chart', label: 'Report', accent: true },
    ],
  },
  // DSA & coding practice: problem page, editor, Run with test cases, 5-star result
  'text-shimmer-wave': {
    layout: 'checklist',
    alt: 'A DSA problem is solved in the editor, Run checks every test case and the submission earns a 5-star rating.',
    title: 'Two Sum  (Easy)',
    items: [{ label: 'Test case 1' }, { label: 'Test case 2' }, { label: 'Test case 3' }],
    result: { label: '5 / 5 stars' },
  },
  // Practice Hub: role-based sets that feed the Career Score
  'image-fly-in': {
    layout: 'fan-in',
    alt: 'DSA, coding challenges and aptitude sets are combined into role-based practice that feeds the Career Score.',
    sources: [
      { icon: 'code', label: 'DSA' },
      { icon: 'bolt', label: 'Challenges' },
      { icon: 'sliders', label: 'Aptitude' },
    ],
    result: { icon: 'target', label: 'Role practice', sub: 'feeds Career Score', accent: true },
  },
  // Gaze Tracking: proctoring frame every 3 s, head-pose rules, warning banner + evidence
  'gooey-menu': {
    layout: 'loop',
    alt: 'A webcam frame every 3 seconds is checked for face and head direction, a warning banner appears and evidence is saved.',
    center: 'every 3 s',
    steps: [
      { icon: 'camera', label: 'Frame' },
      { icon: 'eye', label: 'Head pose' },
      { icon: 'warning', label: 'Looking left' },
      { icon: 'flag', label: 'Evidence', accent: true },
    ],
  },
  // Cognitive Video Evaluation: video answer, transcript, communication scoring
  'random-rotate': {
    layout: 'score',
    alt: 'A recorded video answer is transcribed and scored for fluency, confidence and clarity to speed up screening.',
    input: { icon: 'video', label: 'Video answer' },
    score: 78,
    label: 'Communication',
    bars: [
      { label: 'Fluency', value: 82 },
      { label: 'Confidence', value: 74 },
      { label: 'Clarity', value: 79 },
    ],
  },
  // Interactive Interview Coach: bot asks, candidate answers by voice, instant feedback
  'marquee': {
    layout: 'chat',
    alt: 'The interview bot asks a role question, the candidate answers and the coach replies with feedback on tone and wording.',
    messages: [
      { from: 'b', text: 'Why this Java role?' },
      { from: 'a', text: 'I built REST APIs at...' },
      { from: 'b', text: 'Clear. Cut filler words.' },
      { from: 'b', text: 'Tone 8/10, grammar 9/10' },
    ],
  },
  // Interview schedule & reminders (candidate)
  'image-trail': {
    layout: 'calendar',
    alt: 'A candidate adds an interview date to the calendar and gets a reminder before the round with prep links.',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    busy: [[0, 1], [2, 0], [3, 2]],
    pick: [1, 1],
    label: 'Reminder + prep links',
  },
  // Automated Interview Scheduler (recruiter): Schedule Interview stage > Meet link > panel > scorecard
  'custom-cursor': {
    layout: 'chain',
    alt: 'A candidate reaches the Schedule Interview stage, a Google Meet is created, the panel is emailed and feedback is collected in a scorecard.',
    steps: [
      { icon: 'calendar', label: 'Schedule', sub: '10:00 to 11:00' },
      { icon: 'video', label: 'Google Meet', sub: 'auto link' },
      { icon: 'users', label: 'Panel', sub: 'emailed' },
      { icon: 'list', label: 'Scorecard', sub: 'feedback in', accent: true },
    ],
  },
}

export const redirects = {
  'gooey-preloader': 'dappled-light',
  'elastic-divider': 'dappled-light',
  '3d-card-flip': 'dappled-light',
  'image-vignette': 'text-shimmer-wave',
}

export default specs
