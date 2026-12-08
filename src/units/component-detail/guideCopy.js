// Onboarding text per audience (keys keep the original route ids), with the feature title swapped in.
// `backticks` mark inline code.
export const GUIDES = {
  react: (t) => ({
    install: 'https://candidate.kareergrowth.com/login',
    intro: `${t} is part of KareerGrowth for candidates. All you need is an account and your \`Resume\`. Sign in at the candidate login, open your workspace, and pick the feature to start.`,
    where: [
      `${t} sits inside your candidate workspace, next to your profile, resume and tracker. Sign in, complete your profile, and open the feature from the dashboard.`,
      'Add your target role and a job description first. The more complete your profile is, the more relevant the suggestions and feedback you get back.',
      'If you came through your college, sign in with the account your placement team shared, so your progress stays linked to your campus drive.',
    ],
    gotchas: [
      ['Complete your profile first', 'Add your skills, education, experience and projects before you start, so `Resume` and job matching work from accurate information instead of an empty page.'],
      ['Tailor to one role at a time', 'Pick a single `Job description` and prepare against it. Focused practice gives clearer feedback than trying to cover every role at once.'],
      ['Keep your tracker up to date', 'Move each application to its current stage as soon as it changes, so reminders and follow-ups arrive at the right time.'],
    ],
    faq: [
      [`How do I start using ${t}?`, 'Sign in at the candidate login, open your workspace and select the feature. If you are new, create an account first.'],
      [`Is ${t} suitable for freshers?`, 'KareerGrowth is built for students, freshers and experienced professionals preparing for their next role.'],
      [`Can I use ${t} with my resume?`, 'Yes. Add or upload your resume in your profile and use it as the starting point.'],
      ['What does it cost?', 'Pricing to be confirmed. Contact the team at `support@kareergrowth.com` and we will help you choose the right option for your goals.'],
    ],
  }),
  vue: (t) => ({
    install: 'https://admin.kareergrowth.com/login',
    intro: `${t} is part of KareerGrowth for recruiters. Sign in at the admin login, open your hiring workspace, and pick the feature to start. A \`Job description\` is all you need.`,
    where: [
      `${t} sits inside your recruiter workspace, next to jobs, candidates and assessments. Sign in and open it from the dashboard.`,
      'Create or open a role first, so candidates, scores and notes stay attached to the right requisition.',
    ],
    gotchas: [
      ['Start from a clear job description', 'Add the role, skills and experience you need in the `Job description`, so screening and ranking have something concrete to compare.'],
      ['Invite your team early', 'Add the people who review candidates, so feedback is collected in one place instead of across chats.'],
      ['Connect your tools', 'Link the job boards, calendar and email you already use before opening a new role.'],
    ],
    faq: [
      [`Can my whole team use ${t}?`, 'Yes. Invite teammates to the same workspace and work on the same candidates.'],
      ['How do I see it in action?', 'Book a demo from the `/contact` page.'],
    ],
  }),
  html: (t) => ({
    install: 'https://admin.kareergrowth.com/login',
    intro: `${t} is part of KareerGrowth for colleges. Sign in at the institution login, open your placement workspace, and pick the feature to start. Begin with your \`Student list\`.`,
    where: [
      `Use ${t} from your placement workspace, alongside campus drives, student records and assessment results.`,
      'Add students and drive details first, so progress and reports are grouped by batch.',
    ],
    gotchas: [
      ['Prepare your student data', 'Have names, courses and contact details ready before you invite a batch.'],
      ['Schedule around exams', 'Pick assessment and interview dates that do not clash with the academic calendar.'],
      ['Review reports regularly', 'Check placement and readiness reports after each drive to plan the next one.'],
    ],
    faq: [
      [`Can students use ${t} too?`, 'Students access their own tools through the candidate login.'],
      ['How do we get set up?', 'Write to `hello@kareergrowth.co`.'],
    ],
  }),
}
