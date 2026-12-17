// Tracking (category slug "menu"). One figure per kept box; see tracking.removals.json for the merged duplicates.
export const specs = {
  // Application Tracker (merged: Job Tracker, Tracker, Dynamic Application Tracker)
  'preview-menu': {
    layout: 'columns',
    alt: 'Jobs saved or applied through the extension land in the Application Tracker and are dragged across Saved, Applied, Preparing and Active stages.',
    columns: [{ label: 'Saved', cards: 2 }, { label: 'Applied', cards: 2 }, { label: 'Preparing', cards: 1 }, { label: 'Active', cards: 1 }],
  },
  // Stage mapping
  'multi-level-drawer-menu': {
    layout: 'chain',
    alt: 'Stages from your Zoho pipeline are mapped one to one onto KareerGrowth milestones such as Invited, Assessment and Shortlisted, so reports match across tools.',
    steps: [
      { icon: 'plug', label: 'Zoho stage', sub: 'Interview 1' },
      { icon: 'sliders', label: 'Map', sub: 'Application Flow' },
      { icon: 'flag', label: 'Milestone', sub: 'Schedule Interview' },
      { icon: 'chart', label: 'Same report', sub: 'one stage count', accent: true },
    ],
  },
  // Company-specific tracks
  'fullscreen-slide-menu': {
    layout: 'checklist',
    alt: 'You enter a company such as TCS or Amazon, a job description and skills, and a tailored practice track is prepared from placement patterns and past assessments.',
    title: 'Company track',
    items: [{ label: 'Company: TCS' }, { label: 'Paste the JD' }, { label: 'Skills chips' }],
    result: { label: 'Practice track' },
  },
}

export const redirects = {
  'floating-navbar': 'preview-menu',
  'morphing-pill-menu': 'preview-menu',
  'mega-menu': 'preview-menu',
}

export default specs
