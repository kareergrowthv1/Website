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
  'condensation': {
    layout: 'fan-in',
    alt: 'OAuth 2.0 sign-in, AES-256 encrypted secrets and per-tenant databases together keep candidate data safe for GDPR, CCPA and DPDP.',
    sources: [
      { icon: 'lock', label: 'OAuth 2.0' },
      { icon: 'shield', label: 'AES-256' },
      { icon: 'database', label: 'Tenant DB' },
    ],
    result: { icon: 'check', label: 'Safe storage', sub: 'GDPR CCPA DPDP', accent: true },
  },
  // Indian data compliance
  'torn-paper-transition': {
    layout: 'checklist',
    alt: 'Before a test the candidate ticks a consent box for camera, mic and screen data, accepts Terms and Privacy, and old chats are purged after 90 days under the DPDP Act 2023.',
    title: 'DPDP Act 2023',
    items: [{ label: 'Consent tick' }, { label: 'Terms/Privacy' }, { label: 'Purge at 90d' }],
    result: { label: 'DPDP ready' },
  },
  // Offered
  'ascii-image': {
    layout: 'chart',
    kind: 'bars',
    alt: 'Logged offers with CTC, in-hand pay, bonus and growth are compared side by side and the best offer is highlighted.',
    title: 'Offer compare',
    values: [14, 17, 21],
    labels: ['Offer A', 'Offer B', 'Offer C'],
    stat: 'Best offer',
  },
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
  'dither-cursor-trail': {
    layout: 'chat',
    alt: 'The extension reads only the public job page you open and fills forms only when you trigger it.',
    messages: [
      { from: 'a', text: 'Opens a job page', icon: 'globe' },
      { from: 'b', text: 'Reads public JD only', icon: 'eye' },
      { from: 'a', text: 'Clicks autofill', icon: 'bolt' },
      { from: 'b', text: 'Fills from profile', icon: 'check' },
    ],
  },
  // Data-Driven Shortlists
  'ascii-overlay': {
    layout: 'rank',
    alt: 'Round scores from the assessment report rank candidates into Recommended, Cautiously Recommended and Not Recommended using 70 and 50 thresholds.',
    input: { icon: 'chart', label: 'Round scores' },
    rows: [
      { label: 'Recommended', score: 86 },
      { label: 'Cautious', score: 62 },
      { label: 'Not Rec.', score: 41 },
    ],
  },
  // Secure meeting rooms
  'image-glitch': {
    layout: 'chain',
    alt: 'An interview Google Meet link is opened, sign-in is required, the guest is checked against candidate and panel invites and only then joins.',
    steps: [
      { icon: 'video', label: 'Meet link' },
      { icon: 'lock', label: 'Sign in' },
      { icon: 'users', label: 'On invite?' },
      { icon: 'check', label: 'Joined', accent: true },
    ],
  },
  // Company legitimacy check
  'dithering': {
    layout: 'score',
    alt: 'The company name, website and address are checked by AI and given a company authenticity score so shell entities stand out.',
    input: { icon: 'building', label: 'Company' },
    label: 'Authenticity',
    score: 82,
    bars: [
      { label: 'Website', value: 88 },
      { label: 'Address', value: 79 },
      { label: 'Email', value: 70 },
    ],
  },
  // AI Campus Recruitment Platform
  'gooey-hover-reveal': {
    layout: 'checklist',
    alt: 'A campus drive is a position with a deadline, students are added to it, take the AI assessment and are marked Recommended.',
    title: 'Campus drive',
    items: [{ label: 'Position + deadline' }, { label: 'Add students' }, { label: 'AI assessment' }],
    result: { label: 'Recommended' },
  },
  // Closed
  'mesh-gradient': {
    layout: 'columns',
    alt: 'A tracker card moves into the Closed stage and is tagged with an outcome: No response, Rejected, In progress, Offer or Withdrew.',
    columns: [{ label: 'Applied' }, { label: 'Active' }, { label: 'Closed', cards: 1 }, { label: 'Offer', cards: 1 }],
  },
  // Smart role matching
  'image-dissolve-scroll': {
    layout: 'fan-in',
    alt: 'Your resume skills, experience and salary expectation are matched against each job and a match percent is shown on the tracker card.',
    sources: [
      { icon: 'document', label: 'Resume' },
      { icon: 'briefcase', label: 'Experience' },
      { icon: 'dollar', label: 'Salary' },
    ],
    result: { icon: 'target', label: 'Match %', sub: 'on each job card', accent: true },
  },
}

// removed duplicate slug -> kept slug
export const redirects = {
  'edge-carousel': 'focus-tiles',
  'fog-reveal': 'focus-tiles',
  'ink-bloom': 'torn-paper-transition',
}

export default specs
