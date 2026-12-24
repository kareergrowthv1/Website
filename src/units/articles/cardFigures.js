// One topic figure per article card, keyed by card title, drawn by the flow-figures engine.
// A card title without an entry here keeps the generic line-art box.
const n = (s) => { const [icon, label] = s.split(':'); return { icon, label } }
const accent = (list) => list.map((x, i) => (i === list.length - 1 ? { ...n(x), accent: true } : n(x)))
const chain = (...s) => ({ layout: 'chain', steps: accent(s) })
const loop = (...s) => ({ layout: 'loop', steps: accent(s) })
const fan = (result, ...s) => ({ layout: 'fan-in', sources: s.map(n), result: { ...n(result), accent: true } })
const cols = (...c) => ({ layout: 'columns', columns: c.map((label) => ({ label })) })
const score = (input, value, label, ...bars) => ({ layout: 'score', input: n(input), score: value, label, bars: bars.map((b, i) => ({ label: b, value: [85, 70, 90][i] })) })
const list = (title, result, ...items) => ({ layout: 'checklist', title, items: items.map((label) => ({ label })), ...(result && { result: { label: result } }) })
const chat = (...m) => ({ layout: 'chat', messages: m.map((text, i) => ({ from: i % 2 ? 'b' : 'a', text })) })
const days = (label, col, row, ...busy) => ({ layout: 'calendar', label, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], pick: [col, row], busy })
const bars = (title, ...values) => ({ layout: 'chart', kind: 'bars', title, values })
const line = (title, ...values) => ({ layout: 'chart', kind: 'line', title, values })
const rank = (input, ...rows) => ({ layout: 'rank', input: n(input), rows: rows.map((label, i) => ({ label, score: [94, 86, 71, 58][i] })) })

export const CARD_FIGURES = {
  // research hub
  'Candidates Workspace': fan('user:Workspace', 'document:Resume', 'mic:Mocks', 'target:Skill gaps', 'briefcase:Placements'),
  'Recruiters Platform': chain('list:Screen', 'code:Proctor', 'trending:Rank', 'briefcase:Hire'),
  'Colleges & Institutes': chain('cap:Students', 'calendar:Drives', 'building:Companies', 'chart:Analytics'),
  'Resume builder & ATS score': score('document:Resume', 92, 'ATS score', 'Keywords', 'Format', 'Impact'),
  'Cover letters': chain('briefcase:Job', 'user:Profile', 'ai:AI writes', 'mail:Letter'),
  'Portfolio & profile builder': fan('globe:Portfolio', 'layers:Projects', 'star:Skills', 'trophy:Awards'),
  'Skill gap & career roadmap': chain('user:You now', 'search:Gaps', 'list:Steps', 'target:Dream role'),
  'Job matches & alerts': rank('search:Jobs', 'Frontend dev', 'Full stack', 'QA engineer'),
  'Application tracker': cols('Applied', 'Interview', 'Offer'),
  'Reminders & follow-ups': loop('calendar:Interview', 'bell:Reminder', 'mail:Follow up'),
  'AI mock interviews': chat('Tell me about yourself', 'Good. Slow your pace', 'Why this role?', 'Clear answer, 8/10'),
  'Practice Hub': list('Practice rounds', 'Round ready', 'DSA problems', 'Aptitude test', 'Company track', 'HR round'),
  'Job posting': fan('send:Published', 'edit:AI draft', 'link:LinkedIn', 'briefcase:Indeed'),
  'Talent sourcing': fan('users:Pipeline', 'link:LinkedIn', 'database:Naukri', 'globe:Locations'),
  'AI screening & ranking': rank('document:Resumes', 'Candidate A', 'Candidate B', 'Candidate C', 'Candidate D'),
  'Skill assessments': chain('user:Applies', 'mail:Invite', 'code:Test', 'shield:Proctored'),
  'Interviews & scheduling': days('Video interview', 2, 1, [0, 0], [1, 2], [3, 0]),
  'Status sync': loop('user:KareerGrowth', 'link:LinkedIn', 'briefcase:Indeed', 'database:Naukri'),
  'Outreach & workflow automation': chain('bolt:Trigger', 'mail:Email', 'chat:SMS', 'check:Checks'),
  'Hiring analytics': bars('Time to hire', 62, 55, 48, 40, 34, 27),
  'Placement command center': fan('building:Command', 'users:Students', 'calendar:Drives', 'briefcase:Recruiters'),
  'Placement analytics & reports': line('Placements', 30, 42, 40, 58, 66, 82),
  'Student readiness & curriculum': score('cap:Cohort', 74, 'Readiness', 'Coding', 'Aptitude', 'Soft skills'),
  'Offer verification & fraud alerts': chain('upload:Offer', 'search:Checks', 'warning:Risk', 'bell:Alert'),
  'Data privacy & consent': chain('user:Candidate', 'check:Consent', 'lock:OAuth', 'shield:Stored'),

  // track, docs and related cards
  'Automated Recruiter Outreach': chain('users:Talent', 'mail:Email', 'chat:SMS', 'check:Replied'),
  'Hiring Workflow Automation': loop('filter:Screen', 'check:Checks', 'mail:Notify'),
  'AI Campus Recruitment Platform': chain('cap:Campus', 'ai:AI match', 'briefcase:Recruiters'),
  'AI-Powered Mock Interviews': chat('Start my mock round', 'Question 1: your project?', 'I built a tracker', 'Nice. Add the impact'),
  'Smart Placement Command Center': list('Placement cell', 'Drive live', 'Registrations', 'Company slots', 'Shortlists'),
  'Employability Skill Benchmarking': bars('Cohort benchmark', 45, 60, 52, 70, 80),
  'Predictive Placement Analytics': line('Placement forecast', 35, 38, 50, 55, 68, 78, 86),
  'Smart Job Posting Optimizer': chain('edit:Draft', 'ai:Optimise', 'send:Publish'),
  'AI career roadmap': chain('user:Skills', 'target:Role', 'list:Plan', 'flag:Goal'),
  'Follow-up assistant': chain('clock:Wait', 'bell:Prompt', 'edit:Template', 'send:Sent'),
  'Resume auto-parse': chain('upload:Resume', 'ai:Parse', 'id:Profile'),
  'One-click job posting': chain('briefcase:Role', 'bolt:One click', 'link:LinkedIn'),
  'Export in any format': fan('download:Export', 'document:PDF', 'edit:DOCX', 'link:Web link'),
  'Smart role matching': rank('user:Profile', 'Best fit', 'Good fit', 'Stretch'),
  'Real-time job alerts': chain('briefcase:Job live', 'ai:Match', 'bell:Alert you'),
  'DSA & coding practice': list('Arrays set', 'Solved', 'Read problem', 'Write code', 'Run tests', 'Complexity'),
  'Aptitude & reasoning': score('clock:Timed test', 78, 'Score', 'Quant', 'Logic', 'Verbal'),
  'Company-specific tracks': fan('list:Tracks', 'building:TCS', 'building:Infosys', 'building:Amazon', 'building:Google'),
  'Complete application history': list('My applications', null, 'Company', 'Role and date', 'Salary', 'Source', 'Contact'),
  'Interview schedule & reminders': days('Round 1', 3, 0, [0, 1], [2, 2]),
  'Growth analytics': line('Profile growth', 12, 20, 26, 40, 52, 64),
  'Instant offer verification': score('upload:Offer PDF', 18, 'Risk', 'Company', 'Salary', 'Terms'),
  'Real-time fraud alerts': chain('search:Posting', 'warning:Pattern', 'bell:Alert'),
  'Dynamic Curriculum Optimizer': loop('trending:Demand', 'edit:Courses', 'cap:Upskill'),
  'ATS score in real time': score('edit:Typing', 88, 'ATS score', 'Keywords', 'Sections'),
  'Smart Resume Builder': chain('user:Details', 'ai:AI bullets', 'document:ATS resume'),
  Aptitude: list('Aptitude round', null, 'Logical reasoning', 'Number puzzles', 'Timed set'),
  'Interactive Interview Coach': chat('Role: data analyst', 'Ready. Question one', 'My answer is...', 'Add a real example'),
  'Consent capture': list('Before data enters', 'Consent saved', 'Notice shown', 'Candidate agrees'),
  'Document Export Hub': fan('download:Export hub', 'document:Resume', 'mail:Letter', 'chart:Reports'),
  'Predictive Hiring Analytics': line('Hiring forecast', 50, 46, 58, 62, 74, 80),
  'Instant Cover Letter Writer': chat('Cover letter for this job', 'Reading the role...', 'Make it shorter', 'Done in seconds'),
  'Automated Interview Scheduler': days('Slot booked', 1, 2, [0, 0], [3, 1], [4, 2]),
  'Cognitive Video Evaluation': chain('video:Video', 'mic:Transcript', 'ai:Evaluate', 'star:Score'),
  'Smart Follow-Up Assistant': days('Follow up', 4, 0, [1, 0], [2, 1]),
  'Passive talent import': chain('search:Browse', 'plus:Add', 'users:Pipeline'),
  'AI Job Recommendations': rank('ai:Today', 'React role', 'Node role', 'Data role'),
  'India-wide reach': fan('search:Filtered', 'globe:City', 'star:Skills', 'clock:Experience'),
  'Data-Driven Shortlists': rank('chart:Reports', 'Candidate 1', 'Candidate 2', 'Candidate 3'),
  'Unified Ecosystem': loop('user:Candidates', 'cap:Colleges', 'briefcase:Recruiters'),
  'Source analytics': bars('Hires by source', 80, 55, 38, 24),
  'Automated Placement Audits': chain('database:Records', 'list:Audit', 'document:Report'),
  'AI Skill Gap Analyzer': score('user:Profile', 64, 'Match', 'Skills', 'Tools', 'Projects'),
  'Dynamic Application Tracker': cols('Saved', 'Applied', 'Interview', 'Offer'),
  'Profile Visibility Booster': bars('Profile views', 20, 28, 35, 52, 68, 90),
  'Personal Career Dashboard': fan('chart:Dashboard', 'send:Applied', 'mail:Replies', 'target:Industries'),
  'Auto job publishing': chain('plus:New role', 'bolt:Auto', 'briefcase:Indeed'),
  'Disposition sync': fan('briefcase:Indeed', 'check:Hired', 'x:Rejected', 'flag:Withdrawn'),
  Technical: chat('Reverse a linked list', 'Running your tests...', 'Submitted', 'All cases passed'),
  'AI Industry Readiness Tracking': rank('trending:Forecast', 'Ready', 'Almost', 'Needs help'),
  'Instant AI feedback': score('mic:Answer', 81, 'Feedback', 'Tone', 'Words', 'Delivery'),
  'Assessment auto-invite': chain('user:Applies', 'bolt:Instant', 'link:Test link'),
  'AI Candidate Screening': chain('document:Resume', 'ai:Analyse', 'filter:Screen', 'users:Shortlist'),
  'Global reach': fan('globe:Anywhere', 'target:Geo filter', 'link:LinkedIn'),
  'Smart Resume Match & Ranking': rank('document:Job match', 'Applicant A', 'Applicant B', 'Applicant C'),
  Communication: chat('A client is upset. You?', 'Weighing your judgement', 'I listen, then fix', 'Soft skills scored'),
  'HR / Management': list('Culture fit', 'Aligned', 'Values', 'Career goals', 'Team style'),
  'Speech & performance analysis': bars('Pace and filler words', 70, 40, 62, 30, 55, 25, 48),
  'AI profile matching': score('id:Profile', 90, 'Fit', 'Skills', 'Experience'),
  'Assessment trigger': chain('send:Applied', 'bolt:Trigger', 'code:Assessment'),
  'Bi-directional sync': loop('user:KareerGrowth', 'edit:Notes', 'link:LinkedIn'),
  'Compliance-safe data handling': list('Data handling', 'Compliant', 'OAuth 2.0', 'GDPR', 'CCPA'),
  'KareerGrowth Hunt': fan('search:Hunt', 'link:LinkedIn', 'briefcase:Indeed', 'database:Naukri'),
  Tracker: cols('To apply', 'In review', 'Result'),
  'Fake Offer Detection': chain('mail:Offer', 'search:Verify', 'shield:Verdict'),
  'Career Platform': loop('search:Explore', 'code:Practise', 'briefcase:Apply', 'trending:Grow'),
  'Gaze Tracking': chain('video:Camera', 'eye:Gaze', 'warning:Flag'),
}

for (const [title, spec] of Object.entries(CARD_FIGURES)) spec.alt = `${title}: animated flow diagram.`
