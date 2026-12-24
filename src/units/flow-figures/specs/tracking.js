// Tracking (category slug "menu"). One figure per kept box; see tracking.removals.json for the merged duplicates.
export const specs = {
  // Application Tracker (merged: Job Tracker, Tracker, Dynamic Application Tracker)
  'preview-menu': {
    layout: 'columns',
    alt: 'Jobs saved or applied through the extension land in the Application Tracker and are dragged across Saved, Applied, Preparing and Active stages.',
    columns: [{ label: 'Saved', cards: 2 }, { label: 'Applied', cards: 2 }, { label: 'Preparing', cards: 1 }, { label: 'Active', cards: 1 }],
  },
  // Stage mapping
  // Company-specific tracks
}

export const redirects = {
  'floating-navbar': 'preview-menu',
  'morphing-pill-menu': 'preview-menu',
  'mega-menu': 'preview-menu',
}

export default specs
