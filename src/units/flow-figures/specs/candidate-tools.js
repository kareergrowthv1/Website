// Candidate tools (category slug "ui-component"). One figure per kept box; see candidate-tools.removals.json for the merged duplicates.
const specs = {
  // Portfolio & profile builder
  'bubble-tabs': {
    layout: 'chain',
    alt: 'A resume feeds the portfolio, you pick a theme such as Aurora and a unique slug, and the public profile page is live to share.',
    steps: [
      { icon: 'document', label: 'Resume', sub: 'primary' },
      { icon: 'layers', label: 'Theme', sub: 'Aurora, Studio' },
      { icon: 'link', label: 'Slug', sub: '/profile/you' },
      { icon: 'globe', label: 'Public page', sub: 'resume download', accent: true },
    ],
  },
  // Career Platform
  // Cover Letter
  'mask-slider': {
    layout: 'chain',
    alt: 'You enter company, job title and tone, AI reads your primary resume and the job description, writes the letter and it is saved to your list.',
    steps: [
      { icon: 'edit', label: 'Form', sub: 'company, tone' },
      { icon: 'document', label: 'Resume', sub: 'primary' },
      { icon: 'ai', label: 'AI writes' },
      { icon: 'mail', label: 'Saved', sub: 'cover letter', accent: true },
    ],
  },
  // Roadmap
  'depth-stack': {
    layout: 'chain',
    alt: 'You pick a target role such as Java Developer, weighted milestones are built, progress is computed from courses and practice, and a job-ready date is estimated.',
    steps: [
      { icon: 'target', label: 'Pick role', sub: 'Java, 12 weeks' },
      { icon: 'flag', label: 'Milestones', sub: 'weighted' },
      { icon: 'trending', label: 'Progress', sub: 'skills left' },
      { icon: 'calendar', label: 'Job-ready', sub: 'est. date', accent: true },
    ],
  },
  // Export in any format
  // Follow-up assistant
  // Personal Career Dashboard
  // HR / Management
  // In-app email composer
  'gooey-toast': {
    layout: 'chat',
    alt: 'From a candidate profile you open the email composer, a template fills in the name and position, and the mail is sent through Gmail.',
    messages: [
      { from: 'a', text: 'Email Priya from profile' },
      { from: 'b', text: 'Hi {candidate_name}, ...' },
      { from: 'a', text: 'Looks good, send' },
      { from: 'b', text: 'Sent via Gmail' },
    ],
  },
  // Automated sequences
  // Open rate tracking
  // Overview
  // Knowledge Base
  // Tell us about you
  // Start your prep
  // Communication
  // Technical
  // Aptitude
  // Instant AI feedback
  // Speech & performance analysis
  // Slash commands
  // Permission-aware
  // Availability view
  // One-click scheduling
  'scale-slider': {
    layout: 'chain',
    alt: 'You pick a date and time, add panel members, and one click creates the Google Calendar event and emails the invites.',
    steps: [
      { icon: 'calendar', label: 'Date, time', sub: '10:00 - 11:00' },
      { icon: 'users', label: 'Panel', sub: 'search email' },
      { icon: 'bolt', label: 'Book', sub: 'one click' },
      { icon: 'send', label: 'Invites', sub: 'candidate + panel', accent: true },
    ],
  },
  // Conflict detection
  // Timezone auto-convert
  // Auto Meet link generation
  // Salary Negotiator
  'card-fan': {
    layout: 'fan-in',
    alt: 'Your expected package, current CTC, minimum acceptable and any competing offer are combined into a company-specific negotiation playbook.',
    sources: [
      { icon: 'dollar', label: 'Expected' },
      { icon: 'briefcase', label: 'Current CTC' },
      { icon: 'flag', label: 'Walk away' },
      { icon: 'building', label: 'Competing' },
    ],
    result: { icon: 'target', label: 'Playbook', sub: 'ask, tactics', accent: true },
  },
  // Connections
  // CAR Tool
  // Unlimited attempts
  // Courses
  'circular-slider': {
    layout: 'loop',
    alt: 'You start a programming course, finish a lesson, complete the module and move to the next module while progress is tracked.',
    steps: [
      { icon: 'cap', label: 'Start course' },
      { icon: 'play', label: 'Lesson' },
      { icon: 'check', label: 'Module done', accent: true },
    ],
  },
  // Easy & Hard levels
  // Category drill-down
  // In-browser IDE
  // Full application history
  // Interview scheduling
  // Applied
  // Skill Gap Analysis
  accordion: {
    layout: 'fan-in',
    alt: 'The skills on your resume are compared with the skills of your target role, and the missing ones become a focused prep plan.',
    sources: [
      { icon: 'user', label: 'Your skills' },
      { icon: 'target', label: 'Target role' },
    ],
    result: { icon: 'warning', label: 'Missing skills', sub: 'prep plan', accent: true },
  },
}

export const redirects = {
  'match-cut-slider': 'bubble-tabs',
  typewriter: 'multi-step-form',
}

export default specs
