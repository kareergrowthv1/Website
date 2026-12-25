// Search and share metadata, plus the plain description of the product. Read by the app (src/lib/seo.js,
// the home page's About section) and by the build (seo-plugin.js), so this file imports nothing.
// Keep it to what the site and the privacy policy already say: no ratings, counts or quotes.

export const ORIGIN = 'https://kareergrowth.com'
export const OG_IMAGE = `${ORIGIN}/media/img/icon.png`

// company profiles, shown in the footer and the About section (index.html repeats them in sameAs)
export const SOCIAL = {
  LinkedIn: 'https://www.linkedin.com/company/kareergrowth/',
  Instagram: 'https://www.instagram.com/kareergrowth/',
}

export const ABOUT = {
  title: 'What is KareerGrowth?',
  intro: 'KareerGrowth is an AI-powered hiring, assessment and career growth platform by SystemMindz, for recruiters, colleges and candidates.',
  audiences: [
    ['Recruiters', '/vue', 'Screen and rank applicants, test skills with proctored assessments, run AI interviews and schedule interviews.'],
    ['Colleges', '/nuxt', 'Run campus drives and placements, from student registrations to placement reports.'],
    ['Candidates', '/nextjs', 'Build and score resumes, practise mock interviews, search for jobs and plan a career roadmap.'],
  ],
  google: 'Connecting a Google account is optional. With Google Calendar connected, KareerGrowth uses it to create interview events with Google Meet links, invite panel members and show your calendar events.',
  links: [['Privacy Policy', '/privacy'], ['Terms of Service', '/terms'], ['Contact', '/contact']],
}

const page = (title, description) => ({ title, description })

export const HOME = page(
  'KareerGrowth - AI Hiring, Assessment and Career Growth Platform',
  'KareerGrowth is an AI-powered platform by SystemMindz for hiring, assessments and career growth, used by recruiters, colleges and candidates.',
)

// Pages written in JSX. Article pages (/privacy, /terms, /docs...) take theirs from their own data.
export const PAGES = {
  '/': HOME,
  '/platform': page('Platform | KareerGrowth', 'Screening, assessments, interviews and hiring tools on the KareerGrowth platform.'),
  '/teams': page('Teams | KareerGrowth', 'KareerGrowth for recruiters and colleges: screening, assessments, campus drives and placements.'),
  '/vue': page('For Recruiters | KareerGrowth', ABOUT.audiences[0][2]),
  '/nuxt': page('For Colleges | KareerGrowth', ABOUT.audiences[1][2]),
  '/nextjs': page('For Candidates | KareerGrowth', ABOUT.audiences[2][2]),
  '/students': page('For Students | KareerGrowth', 'KareerGrowth for students: resume, interview practice and job readiness.'),
  '/products': page('Features | KareerGrowth', 'Browse the features of the KareerGrowth hiring and career platform.'),
  '/faq': page('FAQ | KareerGrowth', 'Questions and answers about KareerGrowth for candidates, recruiters and colleges.'),
  '/contact': page('Book a Demo and Contact | KareerGrowth', 'Book a KareerGrowth demo or write to the team in Bangalore, India.'),
  '/courses': page('Courses | KareerGrowth', 'Courses on KareerGrowth.'),
  '/tools': page('Tools | KareerGrowth', 'KareerGrowth tools for hiring and careers.'),
  '/changelog': page('Updates | KareerGrowth', 'Updates to KareerGrowth.'),
}
