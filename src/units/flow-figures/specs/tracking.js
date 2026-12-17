// Tracking (category slug "menu"). One figure per kept box; see tracking.removals.json for the merged duplicates.
export const specs = {
  // Application Tracker (merged: Job Tracker, Tracker, Dynamic Application Tracker)
  'preview-menu': {
    layout: 'columns',
    alt: 'Applications are logged automatically and move across Applied, Interview and Offer columns on one tracker board.',
    columns: [{ label: 'Applied', cards: 2 }, { label: 'Interview', cards: 2 }, { label: 'Offer', cards: 1 }],
  },
  // Stage mapping
  'multi-level-drawer-menu': {
    layout: 'chain',
    alt: 'Zoho pipeline stages are mapped to KareerGrowth milestones so reporting stays consistent.',
    steps: [
      { icon: 'plug', label: 'Zoho stages' },
      { icon: 'layers', label: 'Map stages' },
      { icon: 'flag', label: 'Milestones' },
      { icon: 'chart', label: 'Reports', accent: true },
    ],
  },
  // Company-specific tracks
  'fullscreen-slide-menu': {
    layout: 'fan-in',
    alt: 'Placement patterns and past assessment data for TCS, Infosys, Amazon and Google build a company-specific practice track.',
    sources: [
      { icon: 'building', label: 'TCS' }, { icon: 'building', label: 'Infosys' },
      { icon: 'building', label: 'Amazon' }, { icon: 'building', label: 'Google' },
    ],
    result: { icon: 'target', label: 'Your track', sub: 'tailored practice', accent: true },
  },
}

export const redirects = {
  'floating-navbar': 'preview-menu',
  'morphing-pill-menu': 'preview-menu',
  'mega-menu': 'preview-menu',
}

export default specs
