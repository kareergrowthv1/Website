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
  'bend-slider': {
    layout: 'fan-in',
    alt: 'The Roadmap, Jobs, Resume, Portfolio and My Profile tabs all feed one Career Platform dashboard with a Career Score.',
    sources: [
      { icon: 'target', label: 'Roadmap' },
      { icon: 'briefcase', label: 'Jobs' },
      { icon: 'document', label: 'Resume' },
      { icon: 'user', label: 'Portfolio' },
      { icon: 'id', label: 'My Profile' },
    ],
    result: { icon: 'trending', label: 'Career Score', sub: 'one dashboard', accent: true },
  },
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
  'linked-panels': {
    layout: 'checklist',
    alt: 'A finished resume is exported as a PDF, as a DOCX file and as a web link that is shared with hiring managers.',
    title: 'Export resume',
    items: [{ label: 'PDF file' }, { label: 'DOCX file' }, { label: 'Web link' }],
    result: { label: 'Sent to recruiter' },
  },
  // Follow-up assistant
  'morphing-list': {
    layout: 'loop',
    alt: 'An applied job with no outcome gets a follow-up due prompt, you send the email, then record what happened.',
    steps: [
      { icon: 'send', label: 'Applied' },
      { icon: 'bell', label: 'Follow up due' },
      { icon: 'mail', label: 'Send email' },
      { icon: 'check', label: 'Outcome', accent: true },
    ],
  },
  // Personal Career Dashboard
  'magnetic-tag-cloud': {
    layout: 'chart',
    kind: 'bars',
    alt: 'The tracker funnel shrinks from Saved jobs to Applied, Active interviews and Offers.',
    title: 'Application funnel',
    values: [100, 70, 38, 12],
    labels: ['Saved', 'Applied', 'Active', 'Offer'],
    stat: 'Offer rate',
  },
  // HR / Management
  'video-player': {
    layout: 'score',
    alt: 'Answers in the HR and management round are scored for culture fit, with alignment to your career goals.',
    input: { icon: 'users', label: 'HR round' },
    label: 'Culture fit',
    score: 88,
    bars: [
      { label: 'Career goals', value: 90 },
      { label: 'Values', value: 84 },
    ],
  },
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
  'pill-stepper': {
    layout: 'columns',
    alt: 'As a candidate moves from Invited to the assessment and on to the offer, each stage change triggers its email automatically.',
    columns: [{ label: 'Invited' }, { label: 'Assessment' }, { label: 'Offer letter' }],
  },
  // Open rate tracking
  'split-flap-board': {
    layout: 'rank',
    alt: 'Emails sent in bulk are ranked by candidate engagement so you follow up with the ones who opened first.',
    input: { icon: 'mail', label: 'Bulk email' },
    rows: [
      { label: 'Opened + clicked', score: 96 },
      { label: 'Opened', score: 78 },
      { label: 'Not opened', score: 30 },
    ],
  },
  // Overview
  'bento-focus': {
    layout: 'score',
    alt: 'Your activity feeds a Career Score ring, with Recruiter Visibility and Roadmap Progress rings beside it.',
    input: { icon: 'user', label: 'Your activity' },
    label: 'Career Score',
    score: 74,
    bars: [
      { label: 'Visibility', value: 62 },
      { label: 'Roadmap', value: 40 },
      { label: 'Daily plan', value: 80 },
    ],
  },
  // Knowledge Base
  'morphing-tooltip': {
    layout: 'fan-in',
    alt: 'Interview theory articles from SQL, Java, React and Python topics are collected in one searchable Knowledge Base.',
    sources: [
      { icon: 'database', label: 'SQL' },
      { icon: 'code', label: 'Java' },
      { icon: 'code', label: 'React' },
      { icon: 'code', label: 'Python' },
    ],
    result: { icon: 'search', label: 'Knowledge Base', sub: 'searchable', accent: true },
  },
  // Tell us about you
  'gooey-filter-chips': {
    layout: 'checklist',
    alt: 'You share your name, contact details and career stage in a short profile form.',
    title: 'Tell us about you',
    items: [{ label: 'Full name' }, { label: 'Email, phone' }, { label: 'Career stage' }],
    result: { label: 'Profile ready' },
  },
  // Start your prep
  'morphing-island': {
    layout: 'chain',
    alt: 'You set a role and job description, take a mock interview, fix the resume with the tools, and get a report to guide placement prep.',
    steps: [
      { icon: 'target', label: 'Role + JD' },
      { icon: 'video', label: 'Mock', sub: '30 or 45 min' },
      { icon: 'document', label: 'Resume', sub: 'ATS, tailor' },
      { icon: 'cap', label: 'Placement', sub: 'report', accent: true },
    ],
  },
  // Communication
  'photo-stack-gallery': {
    layout: 'score',
    alt: 'A spoken answer to a situational question is scored for soft skills such as clarity and grammar.',
    input: { icon: 'mic', label: 'Round 1 voice' },
    label: 'Soft skills',
    score: 82,
    bars: [
      { label: 'Clarity', value: 85 },
      { label: 'Grammar', value: 78 },
    ],
  },
  // Technical
  'spiral-gallery': {
    layout: 'chain',
    alt: 'A technical question is read aloud, you get ten seconds to think, answer by voice, and the answer is scored for technical depth.',
    steps: [
      { icon: 'ai', label: 'Question', sub: 'read aloud' },
      { icon: 'clock', label: 'Think', sub: '10 s prep' },
      { icon: 'mic', label: 'Answer', sub: 'voice' },
      { icon: 'trophy', label: 'Tech score', sub: 'depth', accent: true },
    ],
  },
  // Aptitude
  'lens-rail': {
    layout: 'chart',
    kind: 'bars',
    alt: 'Ten aptitude MCQs on logic, numbers and data are answered and the accuracy per topic is shown.',
    title: 'Aptitude, 10 MCQs',
    values: [80, 60, 70, 90],
    labels: ['Logic', 'Numbers', 'Data', 'Overall'],
    stat: 'MCQ accuracy',
  },
  // Instant AI feedback
  'feature-dialog': {
    layout: 'rank',
    alt: 'The moment a mock interview ends, a report ranks your Communication, Coding and Aptitude scores with strengths and improvements.',
    input: { icon: 'ai', label: 'Mock report' },
    rows: [
      { label: 'Communication', score: 86 },
      { label: 'Coding', score: 72 },
      { label: 'Aptitude', score: 55 },
    ],
  },
  // Speech & performance analysis
  'multi-step-form': {
    layout: 'chart',
    kind: 'line',
    alt: 'Each answer is analysed for technical accuracy and grammar, and the per-question line climbs as you improve.',
    title: 'Grammar % per answer',
    values: [52, 58, 66, 71, 80, 88],
    labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6'],
    stat: 'Grammar up',
  },
  // Slash commands
  'curtain-slider': {
    layout: 'chat',
    alt: 'Typing a slash command in Slack shortlists or rejects a candidate in the pipeline without opening the app.',
    messages: [
      { from: 'a', text: '/kg-shortlist Priya' },
      { from: 'b', text: 'Priya shortlisted' },
      { from: 'a', text: '/kg-reject Arjun' },
      { from: 'b', text: 'Arjun rejected' },
    ],
  },
  // Permission-aware
  'morphing-tabs': {
    layout: 'checklist',
    alt: 'A Slack action is matched to a KareerGrowth user, access is checked, the change is made and logged against that user.',
    title: 'Slack action',
    items: [{ label: 'Email matched' }, { label: 'Has access' }, { label: 'Change applied' }],
    result: { label: 'Audit logged' },
  },
  // Availability view
  'morphing-accordion': {
    layout: 'calendar',
    alt: 'A week grid shows free and busy slots for every panel member, and a free slot is picked before booking.',
    days: ['Mon', 'Tue', 'Wed', 'Thu'],
    busy: [[0, 0], [1, 1], [2, 0], [3, 2], [0, 2]],
    pick: [2, 1],
    label: 'Panel free',
  },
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
  'morphing-select': {
    layout: 'chat',
    alt: 'Booking a slot that overlaps another Google calendar is flagged as a clash, and a free slot is booked instead.',
    messages: [
      { from: 'a', text: 'Book Tue 10:00' },
      { from: 'b', text: 'Clash: panel busy' },
      { from: 'a', text: 'Book Tue 11:00' },
      { from: 'b', text: 'Free, booked' },
    ],
  },
  // Timezone auto-convert
  'expanding-strip': {
    layout: 'chain',
    alt: 'One calendar invite at 10:00 IST is converted to the local time of each recipient.',
    steps: [
      { icon: 'calendar', label: 'Invite', sub: '10:00 IST' },
      { icon: 'globe', label: 'Convert', sub: 'each timezone' },
      { icon: 'clock', label: 'Local time', sub: 'per recipient', accent: true },
    ],
  },
  // Auto Meet link generation
  'index-wipe': {
    layout: 'checklist',
    alt: 'Choosing Auto Google Meet when scheduling creates a unique link, adds it to the event and emails it to the candidate and panel.',
    title: 'Schedule with Google Meet',
    items: [{ label: 'Auto Google Meet' }, { label: 'Link added to event' }, { label: 'Panel emailed' }],
    result: { label: 'Meet link live' },
  },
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
  'radial-gallery': {
    layout: 'loop',
    alt: 'You search people at target companies, an AI note is written, the invite is sent within your daily limit, and accepted people become connections.',
    steps: [
      { icon: 'search', label: 'Find people' },
      { icon: 'ai', label: 'AI note' },
      { icon: 'send', label: 'Invited' },
      { icon: 'users', label: 'Connected', accent: true },
    ],
  },
  // CAR Tool
  'detail-drawer': {
    layout: 'chat',
    alt: 'A rough story is refined by AI into a Challenge, Action and Result answer that is saved to your CAR inventory.',
    messages: [
      { from: 'a', text: 'Our report was too slow' },
      { from: 'b', text: 'Challenge, Action, Result' },
      { from: 'a', text: 'Load time cut by 60%' },
      { from: 'b', text: 'Saved to CAR inventory' },
    ],
  },
  // Unlimited attempts
  'dual-scramble': {
    layout: 'chart',
    kind: 'line',
    alt: 'Each new mock interview attempt is saved and scores higher than the last.',
    title: 'Mock attempts',
    values: [35, 45, 52, 66, 78, 90],
    labels: ['1', '2', '3', '4', '5', '6'],
    stat: 'Every attempt kept',
  },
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
  tooltip: {
    layout: 'columns',
    alt: 'Questions are split into Easy and Hard tiers and you move up from Easy to Hard.',
    columns: [{ label: 'Easy' }, { label: 'Hard' }],
  },
  // Category drill-down
  'text-morph': {
    layout: 'chain',
    alt: 'You open a category such as Arrays, pick a topic, and reach the list of questions and a single problem.',
    steps: [
      { icon: 'layers', label: 'Category' },
      { icon: 'list', label: 'Topic' },
      { icon: 'chat', label: 'Questions', sub: 'Easy, Hard' },
      { icon: 'code', label: 'Problem', accent: true },
    ],
  },
  // In-browser IDE
  'morphing-dialog': {
    layout: 'checklist',
    alt: 'Code written in JavaScript, Python or Java is run in the browser against test cases until every one shows All Correct.',
    title: 'Run: test cases',
    items: [{ label: 'Test case 1' }, { label: 'Test case 2' }, { label: 'Test case 3' }],
    result: { label: 'All Correct' },
  },
  // Full application history
  'infinite-parallax-slider': {
    layout: 'columns',
    alt: 'Every job is logged on a board and cards are dragged through Saved, Applied, Preparing, Active and Closed.',
    columns: [{ label: 'Saved' }, { label: 'Applied' }, { label: 'Active' }, { label: 'Closed' }],
  },
  // Interview scheduling
  'image-follow-list': {
    layout: 'calendar',
    alt: 'An interview date is added to the calendar and a reminder with prep links is set before the round.',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    busy: [[0, 1], [3, 0]],
    pick: [2, 2],
    label: 'Round + reminder',
  },
  // Applied
  'hoverable-list': {
    layout: 'columns',
    alt: 'After you submit an application, the card moves from Saved to Applied and waits to hear back before moving to Preparing.',
    columns: [{ label: 'Saved' }, { label: 'Applied' }, { label: 'Preparing' }],
  },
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
