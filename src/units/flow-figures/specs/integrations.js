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
  // WhatsApp Business API compliant
  // Profile auto-import (Shine)
  // Bi-directional sync (LinkedIn)
  // Passive talent import (LinkedIn)
  // Disposition sync (Indeed)
  // Status sync (Naukri)
  // Private event sync
  // Secure token auth (Zoho OAuth)
  // Multi-workspace (Slack)
  // Unified candidate view (Zoho custom field)
  // Multi-account support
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
