// Candidate tools (category slug "ui-component"). One figure per kept box; see candidate-tools.removals.json for the merged duplicates.
const specs = {
  // Portfolio & profile builder
  'bubble-tabs': {
    layout: 'chain',
    alt: 'Projects, skills and achievements are added to a portfolio that is shared with a recruiter through one link.',
    steps: [
      { icon: 'briefcase', label: 'Projects' },
      { icon: 'star', label: 'Skills' },
      { icon: 'link', label: 'One link', sub: 'Share', accent: true },
    ],
  },
  // Career Platform
  'bend-slider': {
    layout: 'fan-in',
    alt: 'An AI roadmap, a portfolio builder and growth planning come together in one career platform.',
    sources: [
      { icon: 'target', label: 'Roadmap' },
      { icon: 'user', label: 'Portfolio' },
      { icon: 'trending', label: 'Growth plan' },
    ],
    result: { icon: 'layers', label: 'Career', sub: 'one place', accent: true },
  },
  // Cover Letter
  'mask-slider': {
    layout: 'chain',
    alt: 'A job description and your profile are read by AI, which writes a tailored cover letter.',
    steps: [
      { icon: 'document', label: 'Job + profile' },
      { icon: 'ai', label: 'AI writes' },
      { icon: 'mail', label: 'Cover letter', accent: true },
    ],
  },
  // Roadmap
  'depth-stack': {
    layout: 'chain',
    alt: 'Your current role and target role produce a roadmap of milestones, skills and timeframes.',
    steps: [
      { icon: 'user', label: 'Current role' },
      { icon: 'flag', label: 'Milestones' },
      { icon: 'clock', label: 'Timeline' },
      { icon: 'target', label: 'Target', accent: true },
    ],
  },
  // Export in any format
  'linked-panels': {
    layout: 'fan-in',
    alt: 'One resume is exported as a PDF, a DOCX file or a shareable web link.',
    sources: [
      { icon: 'pdf', label: 'PDF' },
      { icon: 'document', label: 'DOCX' },
      { icon: 'link', label: 'Web link' },
    ],
    result: { icon: 'download', label: 'Resume', sub: 'one click', accent: true },
  },
  // Follow-up assistant
  'morphing-list': {
    layout: 'loop',
    alt: 'A reminder prompts you, a template is personalised, the email is sent and the next follow-up is scheduled.',
    steps: [
      { icon: 'bell', label: 'Reminder' },
      { icon: 'edit', label: 'Template' },
      { icon: 'send', label: 'Send', accent: true },
    ],
  },
  // Personal Career Dashboard
  'magnetic-tag-cloud': {
    layout: 'chart',
    kind: 'bars',
    alt: 'The application funnel shrinks from applications to interviews, showing response rates.',
    title: 'Application funnel',
    values: [100, 62, 35, 18],
    labels: ['Applied', 'Seen', 'Replied', 'Interview'],
    stat: 'Response rate',
  },
  // HR / Management
  'video-player': {
    layout: 'score',
    alt: 'An HR round answer is scored for culture fit and career alignment.',
    input: { icon: 'users', label: 'HR round' },
    label: 'Culture fit',
    score: 88,
    bars: [
      { label: 'Alignment', value: 90 },
      { label: 'Values', value: 84 },
    ],
  },
  // In-app email composer
  'gooey-toast': {
    layout: 'chain',
    alt: 'A candidate profile is opened, an email is written and sent through Gmail without leaving the page.',
    steps: [
      { icon: 'user', label: 'Profile' },
      { icon: 'edit', label: 'Compose' },
      { icon: 'send', label: 'Gmail', accent: true },
    ],
  },
  // Automated sequences
  'pill-stepper': {
    layout: 'chain',
    alt: 'A trigger starts an email sequence of reminder, follow-up and offer letter that runs automatically.',
    steps: [
      { icon: 'bolt', label: 'Trigger' },
      { icon: 'bell', label: 'Reminder' },
      { icon: 'mail', label: 'Follow-up' },
      { icon: 'send', label: 'Offer', accent: true },
    ],
  },
  // Open rate tracking
  'split-flap-board': {
    layout: 'rank',
    alt: 'Emails sent to candidates are ranked by who opened them, so you follow up with the engaged ones first.',
    input: { icon: 'mail', label: 'Emails sent' },
    rows: [
      { label: 'Opened 3x', score: 96 },
      { label: 'Opened', score: 80 },
      { label: 'Delivered', score: 40 },
    ],
  },
  // Overview
  'bento-focus': {
    layout: 'columns',
    alt: 'Goals, milestones and deadlines sit on one dashboard, and a goal moves toward done.',
    columns: [{ label: 'Goals' }, { label: 'In progress' }, { label: 'Done' }],
  },
  // Knowledge Base
  'morphing-tooltip': {
    layout: 'chain',
    alt: 'A search over the library of programming concepts, data structures and algorithms returns the right article.',
    steps: [
      { icon: 'search', label: 'Search' },
      { icon: 'database', label: 'Library' },
      { icon: 'document', label: 'Concept', accent: true },
    ],
  },
  // Tell us about you
  'gooey-filter-chips': {
    layout: 'checklist',
    alt: 'You share your name, contact and career stage in a short profile form.',
    title: 'Your profile',
    items: [{ label: 'Name' }, { label: 'Contact' }, { label: 'Career stage' }],
    result: { label: 'Profile ready' },
  },
  // Start your prep
  'morphing-island': {
    layout: 'fan-in',
    alt: 'Mock interviews, resume tools and placement support are combined into one prep plan.',
    sources: [
      { icon: 'video', label: 'Mock interview' },
      { icon: 'document', label: 'Resume tools' },
      { icon: 'cap', label: 'Placement' },
    ],
    result: { icon: 'target', label: 'Your prep', accent: true },
  },
  // Communication
  'photo-stack-gallery': {
    layout: 'chat',
    alt: 'A situational question is answered and the reply is judged for soft skills.',
    messages: [
      { from: 'b', text: 'A teammate misses a deadline?' },
      { from: 'a', text: 'I ask what blocked them.' },
      { from: 'b', text: 'Soft skills: strong' },
    ],
  },
  // Technical
  'spiral-gallery': {
    layout: 'chain',
    alt: 'A technical problem is solved in code and the depth of your problem-solving is scored.',
    steps: [
      { icon: 'list', label: 'Problem' },
      { icon: 'code', label: 'Solve' },
      { icon: 'trophy', label: 'Depth score', accent: true },
    ],
  },
  // Aptitude
  'lens-rail': {
    layout: 'checklist',
    alt: 'Logical reasoning and numerical puzzles are answered one by one.',
    title: 'Aptitude round',
    items: [{ label: 'Logic puzzle' }, { label: 'Number series' }, { label: 'Data question' }],
    result: { label: 'Scored' },
  },
  // Instant AI feedback
  'feature-dialog': {
    layout: 'score',
    alt: 'You finish a round and are scored on answers, tone, vocabulary and confidence right away.',
    input: { icon: 'mic', label: 'Your answer' },
    label: 'Feedback',
    score: 85,
    bars: [
      { label: 'Tone', value: 82 },
      { label: 'Vocabulary', value: 88 },
      { label: 'Confidence', value: 79 },
    ],
  },
  // Speech & performance analysis
  'multi-step-form': {
    layout: 'chart',
    kind: 'line',
    alt: 'Pace, filler words and eye contact are analysed in real time and your delivery improves.',
    title: 'Delivery',
    values: [40, 48, 55, 63, 74, 86],
    stat: 'Filler words down',
  },
  // Slash commands
  'curtain-slider': {
    layout: 'chat',
    alt: 'A slash command typed in Slack shortlists a candidate in the pipeline.',
    messages: [
      { from: 'a', text: '/kg-shortlist Priya' },
      { from: 'b', text: 'Priya shortlisted' },
    ],
  },
  // Permission-aware
  'morphing-tabs': {
    layout: 'checklist',
    alt: 'Slack actions are checked for KareerGrowth access and every change is logged with the acting user.',
    title: 'Slack action',
    items: [{ label: 'User verified' }, { label: 'Access allowed' }, { label: 'Change made' }],
    result: { label: 'Logged' },
  },
  // Availability view
  'morphing-accordion': {
    layout: 'calendar',
    alt: 'Free and busy slots for all interviewers are shown in one grid before a slot is picked.',
    days: ['Mon', 'Tue', 'Wed', 'Thu'],
    busy: [[0, 0], [1, 1], [2, 0], [3, 2], [0, 2]],
    pick: [2, 1],
    label: 'Free for all',
  },
  // One-click scheduling
  'scale-slider': {
    layout: 'chain',
    alt: 'A slot and panellists are picked, a Google Calendar event is created and invites are sent.',
    steps: [
      { icon: 'calendar', label: 'Pick slot' },
      { icon: 'users', label: 'Panel' },
      { icon: 'send', label: 'Invites', accent: true },
    ],
  },
  // Conflict detection
  'morphing-select': {
    layout: 'fan-in',
    alt: 'Calendars from several Google accounts are checked so a double booking is blocked.',
    sources: [
      { icon: 'calendar', label: 'Account 1' },
      { icon: 'calendar', label: 'Account 2' },
      { icon: 'calendar', label: 'Account 3' },
    ],
    result: { icon: 'warning', label: 'No clash', sub: 'checked live', accent: true },
  },
  // Timezone auto-convert
  'expanding-strip': {
    layout: 'chain',
    alt: 'One calendar invite is converted automatically to each recipient local timezone.',
    steps: [
      { icon: 'calendar', label: 'Invite' },
      { icon: 'globe', label: 'Timezones' },
      { icon: 'clock', label: 'Local time', accent: true },
    ],
  },
  // Auto Meet link generation
  'index-wipe': {
    layout: 'chain',
    alt: 'An interview is scheduled and a unique expiring Google Meet link is created for it.',
    steps: [
      { icon: 'calendar', label: 'Schedule' },
      { icon: 'link', label: 'Meet link' },
      { icon: 'video', label: 'Interview', accent: true },
    ],
  },
  // Salary Negotiator
  'card-fan': {
    layout: 'chart',
    kind: 'bars',
    alt: 'Salary benchmarks for your role and location show the number to ask for.',
    title: 'Salary benchmark',
    values: [60, 72, 85, 100],
    labels: ['Low', 'Median', 'Good', 'Target'],
    stat: 'Your ask',
  },
  // Connections
  'radial-gallery': {
    layout: 'loop',
    alt: 'You build a network, connect with people and unlock referrals that grow your network further.',
    steps: [
      { icon: 'users', label: 'Network' },
      { icon: 'link', label: 'Connect' },
      { icon: 'star', label: 'Referral', accent: true },
    ],
  },
  // CAR Tool
  'detail-drawer': {
    layout: 'chat',
    alt: 'A rough interview answer is structured by AI into Context, Action and Result.',
    messages: [
      { from: 'a', text: 'I fixed a slow report' },
      { from: 'b', text: 'Context, Action, Result' },
      { from: 'a', text: 'Cut load time by 60%' },
    ],
  },
  // Unlimited attempts
  'dual-scramble': {
    layout: 'chart',
    kind: 'line',
    alt: 'Each new practice attempt scores higher than the last.',
    title: 'Attempts',
    values: [35, 45, 52, 66, 78, 90],
    labels: ['1', '2', '3', '4', '5', '6'],
    stat: 'Every session tracked',
  },
  // Courses
  'circular-slider': {
    layout: 'chain',
    alt: 'A programming course is split into modules that you practise in the coding environment.',
    steps: [
      { icon: 'cap', label: 'Course' },
      { icon: 'layers', label: 'Modules' },
      { icon: 'code', label: 'Practice', accent: true },
    ],
  },
  // Easy & Hard levels
  tooltip: {
    layout: 'columns',
    alt: 'Each problem set has an Easy and a Hard tier, and you move from Easy to Hard.',
    columns: [{ label: 'Easy' }, { label: 'Hard' }],
  },
  // Category drill-down
  'text-morph': {
    layout: 'chain',
    alt: 'You drill down from a category to a topic and then to individual questions.',
    steps: [
      { icon: 'layers', label: 'Category' },
      { icon: 'list', label: 'Topic' },
      { icon: 'chat', label: 'Question', accent: true },
    ],
  },
  // In-browser IDE
  'morphing-dialog': {
    layout: 'chain',
    alt: 'Code is written, run and debugged directly in the browser with no setup.',
    steps: [
      { icon: 'code', label: 'Write' },
      { icon: 'play', label: 'Run' },
      { icon: 'check', label: 'Output', accent: true },
    ],
  },
  // Full application history
  'infinite-parallax-slider': {
    layout: 'columns',
    alt: 'Every role is logged and cards move across a pipeline board from Saved to Offer.',
    columns: [{ label: 'Saved' }, { label: 'Applied' }, { label: 'Interview' }, { label: 'Offer' }],
  },
  // Interview scheduling
  'image-follow-list': {
    layout: 'calendar',
    alt: 'An interview date is added to the calendar and a reminder with prep links is set before the round.',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    busy: [[0, 1], [3, 0]],
    pick: [2, 2],
    label: 'Interview + reminder',
  },
  // Applied
  'hoverable-list': {
    layout: 'checklist',
    alt: 'After you submit, the card moves to Applied with the date, channel and reference contacts recorded.',
    title: 'Applied card',
    items: [{ label: 'Date applied' }, { label: 'Channel used' }, { label: 'Reference contact' }],
    result: { label: 'Waiting to hear' },
  },
  // Skill Gap Analysis
  accordion: {
    layout: 'rank',
    alt: 'Skills for your target role are compared with yours, and the biggest gaps are listed first for prep.',
    input: { icon: 'target', label: 'Target role' },
    rows: [
      { label: 'System design', score: 90 },
      { label: 'SQL', score: 65 },
      { label: 'Python', score: 30 },
    ],
  },
}

export const redirects = {
  'match-cut-slider': 'bubble-tabs',
  typewriter: 'multi-step-form',
}

export default specs
