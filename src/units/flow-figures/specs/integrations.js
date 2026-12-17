// Integrations (category slug "transition"). One figure per kept box; no duplicates removed (see integrations.removals.json).
const specs = {
  // Bidirectional ATS sync
  'card-transition': {
    layout: 'loop',
    alt: 'Candidate records, stages and notes sync both ways between Zoho Recruit and KareerGrowth in real time.',
    steps: [
      { icon: 'database', label: 'Zoho Recruit' },
      { icon: 'plug', label: 'Sync' },
      { icon: 'briefcase', label: 'KareerGrowth', accent: true },
    ],
  },
  // Bulk resume import
  'wipe-transition': {
    layout: 'chain',
    alt: 'Up to 500 Naukri profiles are imported at once, parsed, scored and ranked.',
    steps: [
      { icon: 'download', label: '500 profiles' },
      { icon: 'document', label: 'Parse' },
      { icon: 'ai', label: 'Score' },
      { icon: 'list', label: 'Ranked', accent: true },
    ],
  },
  // Assessment trigger from Zoho
  'window-transition': {
    layout: 'chain',
    alt: 'One click on a Zoho Recruit candidate profile sends a KareerGrowth skill test to the candidate.',
    steps: [
      { icon: 'user', label: 'Zoho profile' },
      { icon: 'bolt', label: 'One click' },
      { icon: 'send', label: 'Skill test', accent: true },
    ],
  },
  // WhatsApp Business API compliant
  'swing-transition': {
    layout: 'checklist',
    alt: 'Messages use approved WhatsApp Business API templates, so they pass checks and avoid spam flags.',
    title: 'WhatsApp API',
    items: [
      { label: 'Approved template' },
      { label: 'Opt-in verified' },
      { label: 'No spam flag' },
    ],
    result: { label: 'Compliant' },
  },
  // Profile auto-import
  'smoke-transition': {
    layout: 'fan-in',
    alt: 'Shine applicants are imported automatically as KareerGrowth candidates with resume and contact details parsed.',
    sources: [
      { icon: 'user', label: 'Applicant' },
      { icon: 'document', label: 'Resume' },
      { icon: 'mail', label: 'Contact' },
    ],
    result: { icon: 'users', label: 'Candidate', sub: 'from Shine', accent: true },
  },
  // Bi-directional sync (LinkedIn)
  'slide-over-transition': {
    layout: 'columns',
    alt: 'Application status, notes and rejection reasons move both ways so LinkedIn and KareerGrowth stay aligned.',
    columns: [{ label: 'LinkedIn' }, { label: 'Synced' }, { label: 'KareerGrowth' }],
  },
  // Passive talent import
  'rows-transition': {
    layout: 'chain',
    alt: 'LinkedIn profiles are browsed and a shortlisted one is added to the KareerGrowth pipeline with one click.',
    steps: [
      { icon: 'search', label: 'Browse' },
      { icon: 'plus', label: 'Add' },
      { icon: 'users', label: 'Pipeline', accent: true },
    ],
  },
  // Disposition sync
  'reel-transition': {
    layout: 'loop',
    alt: 'Hired, rejected and withdrawn statuses post back to Indeed automatically to close the loop.',
    steps: [
      { icon: 'flag', label: 'Hired' },
      { icon: 'x', label: 'Rejected' },
      { icon: 'send', label: 'Posted' },
      { icon: 'check', label: 'Indeed', accent: true },
    ],
  },
  // Status sync (Naukri)
  'morph-transition': {
    layout: 'chat',
    alt: 'A recruiter shortlists, rejects or moves a candidate to interview and Naukri reflects the update within minutes.',
    messages: [
      { from: 'a', text: 'Move to interview' },
      { from: 'b', text: 'Naukri updated' },
    ],
  },
  // Private event sync
  'match-cut-transition': {
    layout: 'calendar',
    alt: 'Interviews are placed on the calendar and shared only with invited panellists, never showing candidate names.',
    days: ['Mon', 'Tue', 'Wed', 'Thu'],
    busy: [[0, 1], [2, 0]],
    pick: [1, 2],
    label: 'Private',
  },
  // Secure token auth
  'fade-transition': {
    layout: 'chain',
    alt: 'Zoho OAuth 2.0 grants read and write scopes you choose, and the access can be revoked at any time.',
    steps: [
      { icon: 'lock', label: 'OAuth 2.0' },
      { icon: 'sliders', label: 'Scopes' },
      { icon: 'shield', label: 'Revocable', accent: true },
    ],
  },
  // Multi-workspace (Slack)
  'diagonal-transition': {
    layout: 'fan-in',
    alt: 'Several Slack workspaces for subsidiaries or regional teams connect to one KareerGrowth account.',
    sources: [
      { icon: 'chat', label: 'Workspace 1' },
      { icon: 'chat', label: 'Workspace 2' },
      { icon: 'chat', label: 'Workspace 3' },
    ],
    result: { icon: 'plug', label: 'KareerGrowth', accent: true },
  },
  // Unified candidate view
  'curtain-transition': {
    layout: 'score',
    alt: 'A KareerGrowth assessment score appears as a custom field inside every Zoho Recruit candidate card.',
    input: { icon: 'user', label: 'Zoho card' },
    label: 'Assessment',
    score: 88,
    bars: [{ label: 'Skills', value: 90 }, { label: 'Aptitude', value: 84 }],
  },
  // Multi-account support
  'columns-transition': {
    layout: 'columns',
    alt: 'An agency connects each of its Zoho accounts to a separate KareerGrowth workspace.',
    columns: [{ label: 'Zoho A' }, { label: 'Zoho B' }, { label: 'Zoho C' }],
    card: 'Workspace',
  },
  // Real-time pipeline alerts
  'circle-transition': {
    layout: 'loop',
    alt: 'Each candidate milestone, apply, assess, shortlist and offer, triggers a Slack notification.',
    steps: [
      { icon: 'user', label: 'Apply' },
      { icon: 'target', label: 'Assess' },
      { icon: 'star', label: 'Shortlist' },
      { icon: 'bell', label: 'Slack alert', accent: true },
    ],
  },
}

export const redirects = {}

export default specs
