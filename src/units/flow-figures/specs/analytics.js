// Analytics (category slug "section-transition"). One figure per kept box; nothing merged.
export const specs = {
  // Predictive Hiring Analytics (ATS ANALYTICS > Summary)
  'split-reveal': {
    layout: 'chart',
    kind: 'bars',
    alt: 'The ATS Analytics summary counts candidates added, assessments invited and completed, interviews and selected for a date range.',
    title: 'Analytics summary',
    values: [90, 64, 48, 30, 12],
    labels: ['Added', 'Invited', 'Completed', 'Interviews', 'Selected'],
    stat: '12 selected',
  },
  // Employability Skill Benchmarking
  'section-stack': {
    layout: 'score',
    alt: 'A student cohort takes the 4-round assessment and its total out of 100 fills up, with position, coding and aptitude bars.',
    input: { icon: 'cap', label: 'Students' },
    label: 'Out of 100',
    score: 72,
    bars: [
      { label: 'Position /40', value: 76 },
      { label: 'Coding /40', value: 68 },
      { label: 'Aptitude /10', value: 70 },
    ],
  },
  // Scorecard sharing
  'color-shift': {
    layout: 'chain',
    alt: 'A finished assessment gets its recommendation, the Slack bot posts it to the default channel and the panel reviews it.',
    steps: [
      { icon: 'check', label: 'Test done' },
      { icon: 'star', label: 'Recommended', sub: 'score 70+' },
      { icon: 'send', label: 'Slack bot' },
      { icon: 'users', label: 'Channel', sub: 'panel decides', accent: true },
    ],
  },
  // Placement Metrics
  'image-handoff': {
    layout: 'chat',
    alt: 'A college admin asks Shree for placement stats and gets department-wise students, assessed and recommended counts.',
    messages: [
      { from: 'a', text: 'Placement stats by dept?' },
      { from: 'b', text: 'CSE: 120 students, 84 assessed', icon: 'ai' },
      { from: 'b', text: '51 Recommended for drives', icon: 'trophy' },
    ],
  },
  // Growth analytics
  'horizon-gradient': {
    layout: 'chart',
    kind: 'line',
    alt: 'The candidate Career Score is plotted over time and climbs as resume, coding, mock interview and applications improve.',
    title: 'Career Score',
    values: [32, 38, 45, 44, 56, 64, 74],
    stat: '74 / 100',
  },
  // Predictive Placement Analytics
  'card-expand': {
    layout: 'columns',
    alt: 'The college dashboard sorts student results into Good, Average and Poor buckets for a chosen date range.',
    columns: [{ label: 'Good' }, { label: 'Average' }, { label: 'Poor' }],
  },
  // Source analytics
  'pixel-wipe': {
    layout: 'rank',
    alt: 'Candidates are grouped by their source and the sources are ranked by assessment pass rate, best first.',
    input: { icon: 'filter', label: 'Source' },
    rows: [
      { label: 'Indeed', score: 82 },
      { label: 'LinkedIn', score: 74 },
      { label: 'Naukri', score: 66 },
      { label: 'Vendor', score: 51 },
    ],
  },
  // Real-time analytics
  'word-split-expand': {
    layout: 'loop',
    alt: 'Each mock interview ends in a report, the scores update the Career Score and guide the next practice round.',
    steps: [
      { icon: 'mic', label: 'Mock round' },
      { icon: 'document', label: 'Report' },
      { icon: 'chart', label: 'Career Score' },
      { icon: 'trending', label: 'Practise', accent: true },
    ],
  },
  // Full performance report
  'gradient-reveal': {
    layout: 'checklist',
    alt: 'The mock interview report lists communication, aptitude and coding scores, then strengths and improvements.',
    title: 'Interview report',
    items: [{ label: 'Communication' }, { label: 'Aptitude' }, { label: 'Coding' }],
    result: { label: 'Strengths + fixes' },
  },
}

export const redirects = {}

export default specs
