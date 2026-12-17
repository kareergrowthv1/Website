// Trust & safety (category slug "shader"). One figure per kept box; merged duplicates are in trust-safety.removals.json.
const specs = {
  // Fake Offer Detection
  'focus-tiles': {
    layout: 'chain',
    alt: 'A job offer is submitted, AI checks it against fraud patterns and a fraud alert is shown before you apply.',
    steps: [
      { icon: 'upload', label: 'Offer' },
      { icon: 'ai', label: 'Fraud check' },
      { icon: 'warning', label: 'Alert', accent: true },
    ],
  },
  // Compliance-safe data handling
  'condensation': {
    layout: 'checklist',
    alt: 'Candidate data is checked for OAuth 2.0 transfer and GDPR, CCPA and DPDP compliant storage.',
    title: 'Data handling',
    items: [{ label: 'OAuth 2.0' }, { label: 'GDPR' }, { label: 'CCPA' }, { label: 'DPDP' }],
    result: { label: 'Compliant' },
  },
  // Indian data compliance
  'torn-paper-transition': {
    layout: 'chain',
    alt: 'Candidate data passes a consent checkpoint and is then handled under the DPDP Act 2023.',
    steps: [
      { icon: 'user', label: 'Candidate' },
      { icon: 'check', label: 'Consent' },
      { icon: 'lock', label: 'DPDP Act', sub: '2023', accent: true },
    ],
  },
  // Offered
  'ascii-image': {
    layout: 'columns',
    alt: 'An offer is logged with CTC, joining date and deadline, and moves from offered to the decision column.',
    columns: [{ label: 'Offer A' }, { label: 'Offer B' }, { label: 'Decision', cards: 1 }],
  },
  // Assessment Integrity
  'scroll-mesh-bend': {
    layout: 'loop',
    alt: 'AI proctoring watches the camera, screen and behaviour during an exam and flags issues to keep it credible.',
    steps: [
      { icon: 'camera', label: 'Watch' },
      { icon: 'ai', label: 'Detect' },
      { icon: 'flag', label: 'Flag' },
      { icon: 'shield', label: 'Valid', accent: true },
    ],
  },
  // Privacy compliant
  'dither-cursor-trail': {
    layout: 'fan-in',
    alt: 'Only public web sources are monitored and collected, with no private data scraping.',
    sources: [
      { icon: 'globe', label: 'Public web' },
      { icon: 'link', label: 'Public links' },
      { icon: 'eye', label: 'Open posts' },
    ],
    result: { icon: 'shield', label: 'Public only', sub: 'no scraping', accent: true },
  },
  // Data-Driven Shortlists
  'ascii-overlay': {
    layout: 'rank',
    alt: 'Competency reports score candidates on concrete capability metrics and sort them into a shortlist.',
    input: { icon: 'chart', label: 'Competency' },
    rows: [
      { label: 'Candidate A', score: 93 },
      { label: 'Candidate B', score: 84 },
      { label: 'Candidate C', score: 68 },
    ],
  },
  // Secure meeting rooms
  'image-glitch': {
    layout: 'chat',
    alt: 'A guest tries to join an interview Meet link and is only admitted after authentication.',
    messages: [
      { from: 'a', text: 'Join interview', icon: 'video' },
      { from: 'b', text: 'Sign in required', icon: 'lock' },
      { from: 'a', text: 'Signed in', icon: 'user' },
      { from: 'b', text: 'Access granted', icon: 'check' },
    ],
  },
  // Company legitimacy check
  'dithering': {
    layout: 'checklist',
    alt: 'A company is verified as registered, active and genuinely hiring, so it is not a shell entity.',
    title: 'Company check',
    items: [{ label: 'Registered' }, { label: 'Active' }, { label: 'Real hiring' }],
    result: { label: 'Legitimate' },
  },
  // AI Campus Recruitment Platform
  'gooey-hover-reveal': {
    layout: 'fan-in',
    alt: 'Verified student profiles, portfolios and graduation timelines are shared securely with recruiters.',
    sources: [
      { icon: 'id', label: 'Profiles' },
      { icon: 'briefcase', label: 'Portfolios' },
      { icon: 'calendar', label: 'Graduation' },
    ],
    result: { icon: 'building', label: 'Recruiters', sub: 'secure access', accent: true },
  },
  // Closed
  'mesh-gradient': {
    layout: 'columns',
    alt: 'A closed role is marked with an outcome: no response, rejected, in progress, offer or withdrew.',
    columns: [{ label: 'Rejected' }, { label: 'In progress' }, { label: 'Offer' }, { label: 'Withdrew' }],
  },
  // Smart role matching
  'image-dissolve-scroll': {
    layout: 'score',
    alt: 'A job listing is scored against your verified skills, experience and salary expectations to show a match.',
    input: { icon: 'briefcase', label: 'Job listing' },
    label: 'Match score',
    score: 88,
    bars: [
      { label: 'Skills', value: 91 },
      { label: 'Experience', value: 86 },
      { label: 'Salary', value: 82 },
    ],
  },
}

// removed duplicate slug -> kept slug
export const redirects = {
  'edge-carousel': 'focus-tiles',
  'fog-reveal': 'focus-tiles',
  'ink-bloom': 'torn-paper-transition',
}

export default specs
