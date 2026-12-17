// Job search (category slug "scroll"). One figure per kept box; removed duplicates are redirected.
export const specs = {
  // Indeed Jobs
  'shape-reveal': {
    layout: 'checklist',
    alt: 'Job preferences (work mode, job type, post date, resume skills) are set, then Search Jobs returns Indeed listings with a match percentage.',
    title: 'Indeed search',
    items: [{ label: 'Work mode' }, { label: 'Job type' }, { label: 'Post date' }, { label: 'Resume skills' }],
    result: { label: 'Match %' },
  },
  // Naukri Jobs
  'morph-gap': {
    layout: 'fan-in',
    alt: 'Resume skills and job preferences drive a Naukri search that needs no Naukri account and returns public listings.',
    sources: [
      { icon: 'document', label: 'Resume skills' },
      { icon: 'sliders', label: 'Work mode' },
      { icon: 'calendar', label: 'Post date' },
    ],
    result: { icon: 'search', label: 'Naukri', sub: 'no account needed', accent: true },
  },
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
  'echo-headline': {
    layout: 'chain',
    alt: 'After syncing LinkedIn, a search uses your resume skills, you open job details, then save to the tracker or apply.',
    steps: [
      { icon: 'link', label: 'Sync' },
      { icon: 'search', label: 'Search' },
      { icon: 'eye', label: 'Details' },
      { icon: 'bookmark', label: 'Save / Apply', accent: true },
    ],
  },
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
  'scribble-highlighter': {
    layout: 'chain',
    alt: 'A role from KareerGrowth is published to the LinkedIn company page in one click, with no copy-paste.',
    steps: [
      { icon: 'briefcase', label: 'Role' },
      { icon: 'bolt', label: 'One click' },
      { icon: 'building', label: 'Company page', sub: 'on LinkedIn', accent: true },
    ],
  },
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
  'noise-image-reveal': {
    layout: 'checklist',
    alt: 'A requisition has its title, skills, experience and location mapped to Shine.com fields, then goes live.',
    title: 'Map to Shine',
    items: [{ label: 'Title' }, { label: 'Skills' }, { label: 'Experience' }, { label: 'Location' }],
    result: { label: 'Live on Shine' },
  },
  // Auto job publishing (Indeed)
  'text-on-path': {
    layout: 'chain',
    alt: 'Saving a role optionally pushes it to Indeed as a free or sponsored listing.',
    steps: [
      { icon: 'check', label: 'Save role' },
      { icon: 'plug', label: 'Push?' },
      { icon: 'dollar', label: 'Free / paid' },
      { icon: 'globe', label: 'Indeed', accent: true },
    ],
  },
  // Real-time alerts (recruiter events)
  'text-fill-wave': {
    layout: 'chat',
    alt: 'When a candidate applies, withdraws or is shortlisted, an alert appears instantly without refreshing the page.',
    messages: [
      { from: 'a', text: 'Candidate applies' },
      { from: 'b', text: 'Alert: new applicant', icon: 'bell' },
      { from: 'a', text: 'Moved to Shortlisted' },
      { from: 'b', text: 'Alert: shortlisted', icon: 'bell' },
    ],
  },
  // Channel routing
  'velocity-type': {
    layout: 'chain',
    alt: 'An interview is scheduled, the Slack bot sends a direct message to each panel member and posts to the chosen channel.',
    steps: [
      { icon: 'calendar', label: 'Interview' },
      { icon: 'chat', label: 'Slack bot' },
      { icon: 'users', label: 'Panel DMs' },
      { icon: 'building', label: 'Channel', accent: true },
    ],
  },
  // Saved
  'character-appear': {
    layout: 'fan-in',
    alt: 'A job from Hunt, a Save click in the extension or a manual entry all land in the Saved column.',
    sources: [
      { icon: 'search', label: 'Hunt job' },
      { icon: 'plug', label: 'Extension' },
      { icon: 'edit', label: 'Manual' },
    ],
    result: { icon: 'bookmark', label: 'Saved', sub: 'roles to pursue', accent: true },
  },
  // Complete application history
  'multi-flip': {
    layout: 'columns',
    alt: 'Each applied role is a card that moves across the tracker board from Saved to Applied, Active and Closed.',
    columns: [{ label: 'Saved' }, { label: 'Applied' }, { label: 'Active' }, { label: 'Closed' }],
  },
  // Global reach
  'velocity-clip': {
    layout: 'chain',
    alt: 'A location set in the job config is applied as a LinkedIn geo filter to find talent in that region.',
    steps: [
      { icon: 'settings', label: 'Job config' },
      { icon: 'globe', label: 'Location' },
      { icon: 'filter', label: 'Geo filter' },
      { icon: 'users', label: 'Talent', accent: true },
    ],
  },
  // AI profile matching (Naukri)
  'text-scramble': {
    layout: 'score',
    alt: 'An incoming resume gets an ATS score against the job description, and a score below the rejection cut-off becomes Resume Rejected.',
    input: { icon: 'pdf', label: 'Resume' },
    label: 'ATS score',
    score: 82,
    bars: [
      { label: 'Skills', value: 88 },
      { label: 'Experience', value: 76 },
    ],
    caption: 'Below 50 = Resume Rejected',
  },
  // Assessment auto-invite
  'text-reveal': {
    layout: 'chain',
    alt: 'A resume passes the ATS check, then a private assessment link and a 6-digit code are sent to the candidate by email.',
    steps: [
      { icon: 'send', label: 'Applies' },
      { icon: 'chart', label: 'ATS score' },
      { icon: 'mail', label: 'Link + code' },
      { icon: 'list', label: '4 rounds', accent: true },
    ],
  },
  // Market intelligence feed
  'svg-draw-path': {
    layout: 'chart',
    alt: 'Google Alerts mentions for target talent segments build up in the sourcing feed over time.',
    kind: 'line',
    values: [4, 7, 6, 12, 18, 26],
    title: 'Alert mentions',
    stat: 'Live',
  },
  // Auto-pipeline creation
  'rectangle-text-reveal': {
    layout: 'chain',
    alt: 'A relevant alert mention is turned into a candidate record in one click and enters the pipeline at Active.',
    steps: [
      { icon: 'bell', label: 'Mention' },
      { icon: 'plus', label: 'Add' },
      { icon: 'user', label: 'Candidate' },
      { icon: 'layers', label: 'Active', accent: true },
    ],
  },
  // Real-time delivery
  progress: {
    layout: 'calendar',
    alt: 'Each alert topic is set to arrive instantly or as a daily digest, shown on the week grid.',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    busy: [[0, 0], [1, 0], [2, 0]],
    pick: [4, 2],
    label: 'Daily digest',
  },
  // My Profile
  parallax: {
    layout: 'checklist',
    alt: 'My Profile in the Career Platform holds skills, work experience, education, certifications and career preferences.',
    title: 'My Profile',
    items: [{ label: 'Skills' }, { label: 'Experience' }, { label: 'Education' }, { label: 'Certifications' }, { label: 'Preferences' }],
  },
  // Preparation
  'mask-reveal': {
    layout: 'checklist',
    alt: 'In the Preparing column you tailor the resume, research the company and plan answers before the Active interview stage.',
    title: 'Preparing',
    items: [{ label: 'Tailor resume' }, { label: 'Research firm' }, { label: 'Plan answers' }],
    result: { label: 'Interviews' },
  },
  // AI career roadmap
  'infinite-draggable-grid': {
    layout: 'chain',
    alt: 'Your resume and a target role such as Java Developer give weighted course milestones and a job-ready date.',
    steps: [
      { icon: 'document', label: 'Resume' },
      { icon: 'target', label: 'Pick role' },
      { icon: 'list', label: 'Milestones' },
      { icon: 'flag', label: 'Job ready', sub: '12 weeks', accent: true },
    ],
  },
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
  'folding-text': {
    layout: 'chain',
    alt: 'Company, job title and tone plus your primary resume go to the AI, which writes a cover letter that is saved to your list.',
    steps: [
      { icon: 'building', label: 'Job + tone' },
      { icon: 'document', label: 'Resume' },
      { icon: 'ai', label: 'AI writes' },
      { icon: 'mail', label: 'Saved letter', accent: true },
    ],
  },
  // AI Skill Gap Analyzer
  'flip-zone': {
    layout: 'score',
    alt: 'Resume skills are compared with a job and the keyword match is shown with the skills that are missing.',
    input: { icon: 'document', label: 'Resume skills' },
    label: 'Keyword match',
    score: 68,
    bars: [
      { label: 'Matched', value: 68 },
      { label: 'Missing', value: 32 },
    ],
    caption: 'Missing: shown per job',
  },
  // Profile Visibility Booster
  'element-reveal': {
    layout: 'chart',
    alt: 'The Recruiter Visibility Score adds up weighted parts such as resume, ATS, LinkedIn, skills, projects, certifications and activity.',
    kind: 'bars',
    values: [20, 15, 15, 15, 15, 10, 10],
    labels: ['Resume', 'ATS', 'LinkedIn', 'Skills', 'Projects', 'Certs', 'Activity'],
    title: 'Visibility score',
    stat: '0-100',
    hot: 0,
  },
  // Smart Follow-Up Assistant
  counter: {
    layout: 'chain',
    alt: 'An applied job with no outcome after some days is marked follow up due, and you record the outcome in Feedback review.',
    steps: [
      { icon: 'send', label: 'Applied' },
      { icon: 'clock', label: 'No reply' },
      { icon: 'bell', label: 'Follow up' },
      { icon: 'check', label: 'Outcome', sub: 'No response, Offer', accent: true },
    ],
  },
  // Frictionless Speed
  'cinematic-text': {
    layout: 'columns',
    alt: 'A candidate card moves from Active through KareerGrowth Assessment and Recommended to Shortlisted in days.',
    columns: [{ label: 'Active' }, { label: 'Assessment' }, { label: 'Recommended' }, { label: 'Shortlisted' }],
  },
  // Resume auto-parse
  'background-color': {
    layout: 'chain',
    alt: 'An uploaded resume is parsed, the form autofills name, experience, CTC and skills, and a duplicate check runs.',
    steps: [
      { icon: 'pdf', label: 'Resume' },
      { icon: 'ai', label: 'Parse' },
      { icon: 'edit', label: 'Autofill' },
      { icon: 'shield', label: 'Duplicates', accent: true },
    ],
  },
  // Consent capture
  'animated-grid': {
    layout: 'checklist',
    alt: 'Before an assessment starts, the candidate ticks the consent checkbox for camera, microphone and screen data.',
    title: 'Assessment start',
    items: [{ label: 'Consent tick' }, { label: 'Terms, Privacy' }, { label: 'Camera + mic' }],
    result: { label: 'Test begins' },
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
