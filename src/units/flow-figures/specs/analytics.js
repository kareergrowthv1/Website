// Analytics (category slug "section-transition"). One figure per kept box; nothing merged.
export const specs = {
  // Predictive Hiring Analytics
  'split-reveal': {
    layout: 'chart',
    kind: 'bars',
    alt: 'Hiring metrics such as applicant flow and cost-per-hire are tracked and shown as growing bars with a headline stat.',
    title: 'Hiring funnel',
    values: [40, 55, 48, 70, 86],
    labels: ['Apply', 'Screen', 'Test', 'Interview', 'Hire'],
    stat: '-32% cost',
  },
  // Employability Skill Benchmarking
  'section-stack': {
    layout: 'score',
    alt: 'A student cohort is assessed and its employability score fills up, with domain, coding and aptitude bars.',
    input: { icon: 'cap', label: 'Cohort' },
    label: 'Employability',
    score: 78,
    bars: [
      { label: 'Domain', value: 82 },
      { label: 'Coding', value: 74 },
      { label: 'Aptitude', value: 70 },
    ],
  },
  // Scorecard sharing
  'color-shift': {
    layout: 'chain',
    alt: 'An assessment scorecard is formatted and posted into Slack so the team can decide together.',
    steps: [
      { icon: 'document', label: 'Scorecard' },
      { icon: 'send', label: 'Post to Slack' },
      { icon: 'users', label: 'Team review', accent: true },
    ],
  },
  // Placement Metrics
  'image-handoff': {
    layout: 'fan-in',
    alt: 'Public repositories, commits and design decisions are analyzed and combined into verified skill badges.',
    sources: [
      { icon: 'code', label: 'Repos' },
      { icon: 'layers', label: 'Commits' },
      { icon: 'target', label: 'Design' },
    ],
    result: { icon: 'trophy', label: 'Skill badge', sub: 'verified', accent: true },
  },
  // Growth analytics
  'horizon-gradient': {
    layout: 'chart',
    kind: 'line',
    alt: 'Skills, profile views and application success are plotted over time and the line climbs upward.',
    title: 'Your progress',
    values: [20, 28, 35, 33, 48, 60, 74],
    stat: '+54%',
  },
  // Predictive Placement Analytics
  'card-expand': {
    layout: 'columns',
    alt: 'Placement records are grouped by branch, company and package band, and a card moves into the selected column.',
    columns: [{ label: 'Branch' }, { label: 'Company' }, { label: 'Package' }],
  },
  // Source analytics
  'pixel-wipe': {
    layout: 'rank',
    alt: 'Hiring sources are compared on offer acceptance, time-to-hire and pass rate, and ranked best first.',
    input: { icon: 'filter', label: 'Sources' },
    rows: [
      { label: 'Indeed', score: 91 },
      { label: 'LinkedIn', score: 84 },
      { label: 'Referrals', score: 77 },
      { label: 'Job fairs', score: 60 },
    ],
  },
  // Real-time analytics
  'word-split-expand': {
    layout: 'loop',
    alt: 'Each practice session is scored, shown on a dashboard, and the progress feeds the next session.',
    steps: [
      { icon: 'play', label: 'Session' },
      { icon: 'star', label: 'Score' },
      { icon: 'chart', label: 'Dashboard' },
      { icon: 'trending', label: 'Improve', accent: true },
    ],
  },
  // Full performance report
  'gradient-reveal': {
    layout: 'checklist',
    alt: 'Each interview round is broken down, improvement areas are listed and a report with ideal answers is produced.',
    title: 'Performance report',
    items: [{ label: 'Round 1 scored' }, { label: 'Round 2 scored' }, { label: 'Improvement areas' }],
    result: { label: 'Ideal answers' },
  },
}

export const redirects = {}

export default specs
