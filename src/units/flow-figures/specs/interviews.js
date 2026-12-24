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
  // Interview schedule & reminders (candidate)
  // Automated Interview Scheduler (recruiter): Schedule Interview stage > Meet link > panel > scorecard
}

export const redirects = {
  'gooey-preloader': 'dappled-light',
  'elastic-divider': 'dappled-light',
  '3d-card-flip': 'dappled-light',
  'image-vignette': 'text-shimmer-wave',
}

export default specs
