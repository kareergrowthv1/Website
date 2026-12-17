// Integrations (category slug "transition"). One figure per kept box; no duplicates removed (see integrations.removals.json).
const specs = {
  // Bidirectional ATS sync (Zoho Recruit <-> KareerGrowth)
  'card-transition': {
    layout: 'loop',
    alt: 'Candidate records, stages and notes sync both ways between Zoho Recruit and KareerGrowth in real time.',
    steps: [
      { icon: 'database', label: 'Zoho record' },
      { icon: 'list', label: 'Stage + notes' },
      { icon: 'plug', label: 'Live sync' },
      { icon: 'briefcase', label: 'KareerGrowth', accent: true },
    ],
  },
  // Bulk resume import (Naukri)
  'wipe-transition': {
    layout: 'chain',
    alt: 'Up to 500 Naukri profiles are imported in one batch, resumes are parsed, ATS-scored against the job and ranked in the pipeline.',
    steps: [
      { icon: 'download', label: 'Naukri', sub: 'up to 500' },
      { icon: 'document', label: 'Parse' },
      { icon: 'ai', label: 'ATS score' },
      { icon: 'list', label: 'Ranked', accent: true },
    ],
  },
  // Assessment trigger from Zoho
  'window-transition': {
    layout: 'chain',
    alt: 'From a Zoho Recruit candidate profile one click creates a private KareerGrowth test link with a 6-digit code and emails it to the candidate.',
    steps: [
      { icon: 'user', label: 'Zoho profile' },
      { icon: 'bolt', label: 'One click' },
      { icon: 'lock', label: 'Link + code', sub: '6-digit' },
      { icon: 'mail', label: 'Skill test', accent: true },
    ],
  },
  // WhatsApp Business API compliant
  'swing-transition': {
    layout: 'checklist',
    alt: 'Every WhatsApp message uses an approved Business API template, so it avoids spam flags and account suspension.',
    title: 'WhatsApp Business',
    items: [
      { label: 'Approved template' },
      { label: 'Number verified' },
      { label: 'No spam flag' },
      { label: 'Account safe' },
    ],
  },
  // Profile auto-import (Shine)
  'smoke-transition': {
    layout: 'columns',
    alt: 'Shine applicants arrive automatically and become KareerGrowth candidates with resume and contact details parsed.',
    columns: [{ label: 'Shine apply' }, { label: 'Parsed' }, { label: 'Candidate' }],
    card: 'Resume + phone',
  },
  // Bi-directional sync (LinkedIn)
  'slide-over-transition': {
    layout: 'chat',
    alt: 'A status change, note or rejection reason made in KareerGrowth shows on LinkedIn, and LinkedIn changes come back.',
    messages: [
      { from: 'a', text: 'LinkedIn: Rejected' },
      { from: 'b', text: 'Status + reason synced' },
      { from: 'a', text: 'KareerGrowth note added' },
      { from: 'b', text: 'Shown on LinkedIn' },
    ],
  },
  // Passive talent import (LinkedIn)
  'rows-transition': {
    layout: 'rank',
    alt: 'LinkedIn profiles are browsed, the best are shortlisted and added to the KareerGrowth pipeline with one click.',
    input: { icon: 'search', label: 'LinkedIn' },
    rows: [
      { label: 'Shortlisted', score: 92 },
      { label: 'Shortlisted', score: 85 },
      { label: 'Browsed', score: 64 },
    ],
  },
  // Disposition sync (Indeed)
  'reel-transition': {
    layout: 'fan-in',
    alt: 'Hired, rejected and withdrawn outcomes in KareerGrowth are posted back to Indeed automatically.',
    sources: [
      { icon: 'trophy', label: 'Hired' },
      { icon: 'x', label: 'Rejected' },
      { icon: 'flag', label: 'Withdrawn' },
    ],
    result: { icon: 'send', label: 'Indeed', sub: 'posted back', accent: true },
  },
  // Status sync (Naukri)
  'morph-transition': {
    layout: 'columns',
    alt: 'A candidate is shortlisted, rejected or moved to interview in KareerGrowth and the Naukri status updates within minutes.',
    columns: [{ label: 'Shortlisted' }, { label: 'Interview' }, { label: 'Naukri' }],
    card: 'Status update',
  },
  // Private event sync
  'match-cut-transition': {
    layout: 'calendar',
    alt: 'An interview is scheduled with a Meet link, shown only to invited panellists, never with the candidate name on public calendars.',
    days: ['Mon', 'Tue', 'Wed', 'Thu'],
    busy: [[0, 1], [2, 0]],
    pick: [1, 2],
    label: 'Panel only',
  },
  // Secure token auth (Zoho OAuth)
  'fade-transition': {
    layout: 'checklist',
    alt: 'Zoho OAuth 2.0 shows the read and write scopes, you grant them explicitly, and you can revoke access any time.',
    title: 'Zoho OAuth 2.0',
    items: [
      { label: 'Sign in to Zoho' },
      { label: 'Read scope: grant' },
      { label: 'Write scope: grant' },
    ],
    result: { label: 'Revoke anytime' },
  },
  // Multi-workspace (Slack)
  'diagonal-transition': {
    layout: 'fan-in',
    alt: 'Slack workspaces of subsidiaries and regional teams connect to one KareerGrowth account, each with its own bot.',
    sources: [
      { icon: 'building', label: 'Subsidiary' },
      { icon: 'globe', label: 'Region EU' },
      { icon: 'globe', label: 'Region APAC' },
    ],
    result: { icon: 'chat', label: 'Slack bots', sub: 'one account', accent: true },
  },
  // Unified candidate view (Zoho custom field)
  'curtain-transition': {
    layout: 'score',
    alt: 'The KareerGrowth assessment score is written into a custom field on every Zoho Recruit candidate card.',
    input: { icon: 'id', label: 'Zoho card' },
    label: 'Custom field',
    score: 78,
    bars: [{ label: 'Communication', value: 82 }, { label: 'Technical', value: 74 }],
  },
  // Multi-account support
  'columns-transition': {
    layout: 'chain',
    alt: 'An agency connects each of its Zoho accounts to its own separate KareerGrowth workspace.',
    steps: [
      { icon: 'building', label: 'Agency' },
      { icon: 'plug', label: 'Connect', sub: 'each Zoho account' },
      { icon: 'layers', label: 'Workspaces', sub: 'one per account', accent: true },
    ],
  },
  // Real-time pipeline alerts (Slack)
  'circle-transition': {
    layout: 'loop',
    alt: 'A candidate milestone in the pipeline fires a configurable Slack alert for the recruiter.',
    steps: [
      { icon: 'sliders', label: 'Pick events' },
      { icon: 'users', label: 'Milestone' },
      { icon: 'bell', label: 'Slack alert', accent: true },
    ],
  },
}

export const redirects = {}

export default specs
