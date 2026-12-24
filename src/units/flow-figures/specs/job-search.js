// Job search (category slug "scroll"). One figure per kept box; removed duplicates are redirected.
export const specs = {
  // Indeed Jobs
  // Naukri Jobs
  // KareerGrowth Hunt
  'focus-text': {
    layout: 'fan-in',
    alt: 'After Activate workspace, the Hunt hub opens job boards, Connections, Application Tracker and Cover Letter from one place.',
    sources: [
      { icon: 'search', label: 'Job boards' },
      { icon: 'users', label: 'Connections' },
      { icon: 'list', label: 'Tracker' },
      { icon: 'mail', label: 'Cover Letter' },
      { icon: 'edit', label: 'Influencer' },
    ],
    result: { icon: 'briefcase', label: 'Hunt', sub: 'Activate workspace', accent: true },
  },
  // LinkedIn Connections & Jobs
  'project-wheel': {
    layout: 'loop',
    alt: 'Find people at target companies, send an AI-written note, move from invited to connected, within the daily invite cap.',
    steps: [
      { icon: 'search', label: 'Find leads' },
      { icon: 'ai', label: 'AI note' },
      { icon: 'send', label: 'Invited' },
      { icon: 'users', label: 'Connected', accent: true },
    ],
    center: '20 / day',
  },
  // LinkedIn Influencer Post
  'crossover-text': {
    layout: 'chat',
    alt: 'You pick a topic preset such as Career Milestone and the AI returns a caption with hashtags that you save.',
    messages: [
      { from: 'a', text: 'Topic: Career Milestone' },
      { from: 'b', text: 'Caption + #hashtags ready', icon: 'ai' },
      { from: 'a', text: 'Save post' },
    ],
  },
  // LinkedIn Jobs
  // Smart Job Posting Optimizer
  'word-roller': {
    layout: 'chain',
    alt: 'A job description is drafted, improved by AI and shared through a public registration link and vendors.',
    steps: [
      { icon: 'edit', label: 'Draft JD' },
      { icon: 'ai', label: 'AI improve' },
      { icon: 'link', label: 'Public link', sub: 'and vendors', accent: true },
    ],
  },
  // Auto Apply
  'zoom-through-text': {
    layout: 'loop',
    alt: 'Every 6 hours Auto Search looks for roles using your preferred role and location, saves matches to the tracker, and you review and apply.',
    steps: [
      { icon: 'clock', label: 'Every 6 hrs' },
      { icon: 'search', label: 'Search' },
      { icon: 'bookmark', label: 'Saved' },
      { icon: 'check', label: 'You apply', accent: true },
    ],
    center: 'Auto',
  },
  // Real-time job alerts
  'paragraph-indent': {
    layout: 'chain',
    alt: 'A new role is checked against your minimum match percentage and you are alerted so you can apply first.',
    steps: [
      { icon: 'briefcase', label: 'New role' },
      { icon: 'target', label: 'Match 70%+' },
      { icon: 'bell', label: 'Alert' },
      { icon: 'bolt', label: 'Apply first', accent: true },
    ],
  },
  // One-click job posting (LinkedIn)
  // AI Job Recommendations
  'scatter-cluster': {
    layout: 'rank',
    alt: 'Your primary resume skills are compared with jobs from the boards and the best keyword matches are ranked first.',
    input: { icon: 'document', label: 'Resume skills' },
    rows: [
      { label: 'React Dev', score: 92 },
      { label: 'Node Engineer', score: 81 },
      { label: 'Full Stack', score: 73 },
      { label: 'DevOps', score: 55 },
    ],
  },
  // One-click posting (Shine)
  // Auto job publishing (Indeed)
  // Real-time alerts (recruiter events)
  // Channel routing
  // Saved
  // Complete application history
  // Global reach
  // AI profile matching (Naukri)
  // Assessment auto-invite
  // Market intelligence feed
  // Auto-pipeline creation
  // Real-time delivery
  // My Profile
  // Preparation
  // AI career roadmap
  // Intelligent Talent CRM
  'hide-header': {
    layout: 'fan-in',
    alt: 'Past applied, unmapped CVs and uploaded resumes are collected into one searchable, skill-tagged talent pool.',
    sources: [
      { icon: 'users', label: 'Past applied' },
      { icon: 'pdf', label: 'Unmapped CVs' },
      { icon: 'upload', label: 'Resume upload' },
    ],
    result: { icon: 'database', label: 'Talent pool', sub: 'tagged skills', accent: true },
  },
  // Instant Cover Letter Writer
  // AI Skill Gap Analyzer
  // Profile Visibility Booster
  // Smart Follow-Up Assistant
  // Frictionless Speed
  // Resume auto-parse
  // Consent capture
}

export const redirects = {
  'rotating-words': 'paragraph-indent',
  'text-split-zoom': 'text-reveal',
  'popping-text': 'text-reveal',
  'process-rail': 'crossover-text',
  'inline-image-headline': 'scatter-cluster',
}

export default specs
