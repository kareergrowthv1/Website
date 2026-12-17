// Job search (category slug "scroll"). One figure per kept box; removed duplicates are redirected.
export const specs = {
  // Indeed Jobs
  'shape-reveal': {
    layout: 'chain',
    alt: 'Indeed listings are searched and filtered inside Hunt, then applied to from the same screen.',
    steps: [
      { icon: 'search', label: 'Search' },
      { icon: 'filter', label: 'Filter' },
      { icon: 'send', label: 'Apply', accent: true },
    ],
  },
  // Naukri Jobs
  'morph-gap': {
    layout: 'fan-in',
    alt: 'Naukri, LinkedIn and Indeed listings appear together in one unified view on the dashboard.',
    sources: [
      { icon: 'globe', label: 'Naukri' },
      { icon: 'globe', label: 'LinkedIn' },
      { icon: 'globe', label: 'Indeed' },
    ],
    result: { icon: 'list', label: 'One view', sub: 'all listings' },
  },
  // KareerGrowth Hunt
  'focus-text': {
    layout: 'fan-in',
    alt: 'LinkedIn, Indeed and Naukri jobs are pulled into one smart job-hunt dashboard.',
    sources: [
      { icon: 'globe', label: 'LinkedIn' },
      { icon: 'globe', label: 'Indeed' },
      { icon: 'globe', label: 'Naukri' },
    ],
    result: { icon: 'briefcase', label: 'Hunt', sub: 'one dashboard', accent: true },
  },
  // LinkedIn Connections & Jobs
  'project-wheel': {
    layout: 'loop',
    alt: 'Search LinkedIn jobs, apply with your profile, connect with recruiters and keep growing the network.',
    steps: [
      { icon: 'search', label: 'Find jobs' },
      { icon: 'send', label: 'Apply' },
      { icon: 'users', label: 'Connect' },
      { icon: 'link', label: 'Network', accent: true },
    ],
  },
  // LinkedIn Influencer Post
  'crossover-text': {
    layout: 'chain',
    alt: 'Your industry and goals feed an AI that drafts a LinkedIn post, which is published to raise recruiter visibility.',
    steps: [
      { icon: 'target', label: 'Your goals' },
      { icon: 'ai', label: 'AI drafts' },
      { icon: 'edit', label: 'Post' },
      { icon: 'eye', label: 'Visibility', accent: true },
    ],
  },
  // LinkedIn Jobs
  'echo-headline': {
    layout: 'chat',
    alt: 'You find a LinkedIn job and apply instantly because your KareerGrowth profile fills in the details.',
    messages: [
      { from: 'a', text: 'Apply to this role' },
      { from: 'b', text: 'Profile filled in. Sent!' },
    ],
  },
  // Smart Job Posting Optimizer
  'word-roller': {
    layout: 'chain',
    alt: 'A job description is optimized by AI and syndicated to job boards and networks in one click.',
    steps: [
      { icon: 'edit', label: 'Draft JD' },
      { icon: 'ai', label: 'AI optimize' },
      { icon: 'globe', label: 'Boards', accent: true },
    ],
  },
  // Auto Apply
  'zoom-through-text': {
    layout: 'loop',
    alt: 'Matched roles are found, applications are submitted from your saved profile and resume, then new matches are checked.',
    steps: [
      { icon: 'target', label: 'Match' },
      { icon: 'document', label: 'Resume' },
      { icon: 'send', label: 'Apply' },
    ],
    center: 'Auto',
  },
  // Real-time job alerts
  'paragraph-indent': {
    layout: 'chain',
    alt: 'A new role matching your profile goes live and you are notified before hundreds of others apply.',
    steps: [
      { icon: 'briefcase', label: 'New role' },
      { icon: 'bell', label: 'Alert' },
      { icon: 'bolt', label: 'Apply first', accent: true },
    ],
  },
  // One-click job posting (LinkedIn)
  'scribble-highlighter': {
    layout: 'chain',
    alt: 'A role is published from KareerGrowth straight to the LinkedIn company page in one click.',
    steps: [
      { icon: 'briefcase', label: 'Role' },
      { icon: 'bolt', label: 'One click' },
      { icon: 'building', label: 'LinkedIn', accent: true },
    ],
  },
  // AI Job Recommendations
  'scatter-cluster': {
    layout: 'rank',
    alt: 'Your verified skills and goals go in and daily job matches come out ranked by relevance.',
    input: { icon: 'user', label: 'Your profile' },
    rows: [
      { label: 'Product Lead', score: 95 },
      { label: 'Data Analyst', score: 88 },
      { label: 'Ops Manager', score: 74 },
    ],
  },
  // One-click posting (Shine)
  'noise-image-reveal': {
    layout: 'chain',
    alt: 'A requisition is mapped to Shine.com job fields and published instantly.',
    steps: [
      { icon: 'document', label: 'Requisition' },
      { icon: 'layers', label: 'Auto-map' },
      { icon: 'upload', label: 'Shine.com', accent: true },
    ],
  },
  // Auto job publishing (Indeed)
  'text-on-path': {
    layout: 'chain',
    alt: 'Saving a role in KareerGrowth optionally pushes it to Indeed as a free or sponsored listing.',
    steps: [
      { icon: 'check', label: 'Save role' },
      { icon: 'plug', label: 'Auto push' },
      { icon: 'dollar', label: 'Free / paid' },
      { icon: 'globe', label: 'Indeed', accent: true },
    ],
  },
  // Real-time alerts (recruiter events)
  'text-fill-wave': {
    layout: 'fan-in',
    alt: 'Candidate applies, withdraws and shortlist events all become instant notifications without refreshing.',
    sources: [
      { icon: 'send', label: 'Applied' },
      { icon: 'x', label: 'Withdrew' },
      { icon: 'star', label: 'Shortlisted' },
    ],
    result: { icon: 'bell', label: 'Live alert', sub: 'no refresh', accent: true },
  },
  // Channel routing
  'velocity-type': {
    layout: 'fan-in',
    alt: 'Alerts for different job functions are routed to different Slack channels.',
    sources: [
      { icon: 'code', label: 'Engineering' },
      { icon: 'dollar', label: 'Sales' },
      { icon: 'users', label: 'HR' },
    ],
    result: { icon: 'chat', label: 'Slack', sub: 'per channel' },
  },
  // Saved
  'character-appear': {
    layout: 'columns',
    alt: 'A job from Hunt or added manually is bookmarked and moves into the Saved list.',
    columns: [{ label: 'Hunt' }, { label: 'Saved' }],
  },
  // Complete application history
  'multi-flip': {
    layout: 'columns',
    alt: 'Every application is logged and moves across one board from applied to interview to offer.',
    columns: [{ label: 'Applied' }, { label: 'Interview' }, { label: 'Offer' }],
  },
  // Global reach
  'velocity-clip': {
    layout: 'chain',
    alt: 'A geo-location filter on the job config targets talent in any region on LinkedIn.',
    steps: [
      { icon: 'globe', label: 'Pick region' },
      { icon: 'filter', label: 'Geo filter' },
      { icon: 'users', label: 'Talent', accent: true },
    ],
  },
  // AI profile matching (Naukri)
  'text-scramble': {
    layout: 'score',
    alt: 'An incoming Naukri profile is scored by AI against the job description before it reaches the inbox.',
    input: { icon: 'user', label: 'Profile' },
    label: 'Match',
    score: 88,
    bars: [
      { label: 'Skills', value: 91 },
      { label: 'Experience', value: 84 },
    ],
  },
  // Assessment auto-invite
  'text-reveal': {
    layout: 'chain',
    alt: 'A candidate applies on Indeed, Naukri or Shine and an assessment invite is sent within minutes.',
    steps: [
      { icon: 'send', label: 'Applies' },
      { icon: 'bolt', label: 'Auto invite' },
      { icon: 'mail', label: 'Assessment', accent: true },
    ],
  },
  // Market intelligence feed
  'svg-draw-path': {
    layout: 'chart',
    alt: 'Google Alerts for target talent segments stream into the sourcing dashboard as a rising feed.',
    kind: 'line',
    values: [12, 20, 18, 32, 44, 58],
    title: 'Alerts feed',
    stat: 'Live',
  },
  // Auto-pipeline creation
  'rectangle-text-reveal': {
    layout: 'chain',
    alt: 'A relevant Google Alert mention is converted into a candidate pipeline entry in one click.',
    steps: [
      { icon: 'bell', label: 'Alert' },
      { icon: 'plus', label: 'One click' },
      { icon: 'users', label: 'Pipeline', accent: true },
    ],
  },
  // Real-time delivery
  progress: {
    layout: 'calendar',
    alt: 'Alerts arrive instantly or in a daily digest, chosen per alert topic.',
    days: ['Mon', 'Tue', 'Wed', 'Thu'],
    busy: [[0, 1], [2, 0]],
    pick: [3, 1],
    label: 'Daily digest',
  },
  // My Profile
  parallax: {
    layout: 'checklist',
    alt: 'A complete profile covers skills, experience, education and certifications in one place.',
    title: 'My profile',
    items: [{ label: 'Skills' }, { label: 'Experience' }, { label: 'Education' }, { label: 'Certifications' }],
  },
  // Preparation
  'mask-reveal': {
    layout: 'checklist',
    alt: 'The Preparation stage covers tailoring the resume, researching the company and planning answers.',
    title: 'Preparation',
    items: [{ label: 'Tailor resume' }, { label: 'Research company' }, { label: 'Plan answers' }],
    result: { label: 'Ready' },
  },
  // AI career roadmap
  'infinite-draggable-grid': {
    layout: 'chain',
    alt: 'Current skills and a target role produce a step-by-step career path that updates with the market.',
    steps: [
      { icon: 'user', label: 'Skills' },
      { icon: 'target', label: 'Target role' },
      { icon: 'trending', label: 'Roadmap', accent: true },
    ],
  },
  // Intelligent Talent CRM
  'hide-header': {
    layout: 'columns',
    alt: 'Past applicants are tagged and sorted into a searchable talent pool, with passive candidates flagged.',
    columns: [{ label: 'Past' }, { label: 'Tagged' }, { label: 'Passive' }],
  },
  // Instant Cover Letter Writer
  'folding-text': {
    layout: 'chain',
    alt: 'A job description and your strengths go in and a tailored cover letter is generated in seconds.',
    steps: [
      { icon: 'document', label: 'Job + you' },
      { icon: 'ai', label: 'AI writes' },
      { icon: 'mail', label: 'Cover letter', accent: true },
    ],
  },
  // AI Skill Gap Analyzer
  'flip-zone': {
    layout: 'score',
    alt: 'Your profile is compared with market requirements to show a skill match and the missing skills.',
    input: { icon: 'user', label: 'Profile' },
    label: 'Skill fit',
    score: 68,
    bars: [
      { label: 'Skills', value: 72 },
      { label: 'Courses', value: 55 },
      { label: 'Certs', value: 40 },
    ],
  },
  // Profile Visibility Booster
  'element-reveal': {
    layout: 'chart',
    alt: 'Smart profile suggestions are applied and visibility to recruiters grows.',
    kind: 'bars',
    values: [20, 28, 40, 55, 78],
    title: 'Visibility',
    stat: '+3x',
  },
  // Smart Follow-Up Assistant
  counter: {
    layout: 'calendar',
    alt: 'A follow-up reminder is scheduled after an interview and a drafted email is sent on the picked day.',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    busy: [[0, 0], [1, 2]],
    pick: [3, 1],
    label: 'Follow-up',
  },
  // Frictionless Speed
  'cinematic-text': {
    layout: 'chain',
    alt: 'A job description becomes an active shortlist of top talent in days, not months.',
    steps: [
      { icon: 'edit', label: 'Job desc' },
      { icon: 'clock', label: 'Days' },
      { icon: 'star', label: 'Shortlist', accent: true },
    ],
  },
  // Resume auto-parse
  'background-color': {
    layout: 'chain',
    alt: 'An Indeed applicant resume is parsed and enriched with AI-extracted skills, titles and seniority.',
    steps: [
      { icon: 'pdf', label: 'Resume' },
      { icon: 'ai', label: 'Parse' },
      { icon: 'layers', label: 'Skills, level', accent: true },
    ],
  },
  // Consent capture
  'animated-grid': {
    layout: 'checklist',
    alt: 'Candidate consent is captured at the Indeed application stage before any data is stored.',
    title: 'Indeed apply',
    items: [{ label: 'Candidate applies' }, { label: 'Consent given' }],
    result: { label: 'Data stored' },
  },
}

export const redirects = {
  'rotating-words': 'paragraph-indent',
  'text-split-zoom': 'text-reveal',
  'popping-text': 'text-reveal',
  'process-rail': 'crossover-text',
  'inline-image-headline': 'scatter-cluster',
}

export default specs
