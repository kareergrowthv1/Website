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
  // Scorecard sharing
  // Placement Metrics
  // Growth analytics
  // Predictive Placement Analytics
  'card-expand': {
    layout: 'columns',
    alt: 'The college dashboard sorts student results into Good, Average and Poor buckets for a chosen date range.',
    columns: [{ label: 'Good' }, { label: 'Average' }, { label: 'Poor' }],
  },
  // Source analytics
  // Real-time analytics
  // Full performance report
}

export const redirects = {}

export default specs
