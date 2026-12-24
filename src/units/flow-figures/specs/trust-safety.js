// Trust & safety (category slug "shader"). One figure per kept box; merged duplicates are in trust-safety.removals.json.
const specs = {
  // Fake Offer Detection
  'focus-tiles': {
    layout: 'chain',
    alt: 'An offer letter is uploaded with company details, its text is extracted, AI scores it and a High Risk, Suspicious or Authentic verdict is shown.',
    steps: [
      { icon: 'upload', label: 'Offer PDF', sub: 'plus company, CTC' },
      { icon: 'document', label: 'Read text' },
      { icon: 'ai', label: 'Score /10', sub: 'fraud risk' },
      { icon: 'warning', label: 'Verdict', sub: 'High Risk / Authentic', accent: true },
    ],
  },
  // Compliance-safe data handling
  // Indian data compliance
  'torn-paper-transition': {
    layout: 'checklist',
    alt: 'Before a test the candidate ticks a consent box for camera, mic and screen data, accepts Terms and Privacy, and old chats are purged after 90 days under the DPDP Act 2023.',
    title: 'DPDP Act 2023',
    items: [{ label: 'Consent tick' }, { label: 'Terms/Privacy' }, { label: 'Purge at 90d' }],
    result: { label: 'DPDP ready' },
  },
  // Offered
  // Assessment Integrity
  'scroll-mesh-bend': {
    layout: 'loop',
    alt: 'A webcam frame is taken every 3 seconds, face and gaze are checked, violations like no_face or looking_left are flagged and a screenshot is saved as evidence.',
    steps: [
      { icon: 'camera', label: 'Frame /3s' },
      { icon: 'eye', label: 'Face+gaze' },
      { icon: 'flag', label: 'Flag event' },
      { icon: 'camera', label: 'Evidence', accent: true },
    ],
  },
  // Privacy compliant
  // Data-Driven Shortlists
  // Secure meeting rooms
  // Company legitimacy check
  // AI Campus Recruitment Platform
  // Closed
  // Smart role matching
}

// removed duplicate slug -> kept slug
export const redirects = {
  'edge-carousel': 'focus-tiles',
  'fog-reveal': 'focus-tiles',
  'ink-bloom': 'torn-paper-transition',
}

export default specs
