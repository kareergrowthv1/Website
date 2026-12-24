// home FAQ. Answers use [label](/href) for links.
export const homeFaq = [
  ["How does the AI matching work?", "We analyse your resume, skills, and past applications to build a [profile](/nextjs), then score every job listing against that profile for relevance, fit, and growth potential."],
  ["Can I upload my existing resume?", "Yes. Upload any existing [resume](/nextjs) and our AI will instantly analyse it, score it against a role of your choice, and suggest targeted improvements."],
  ["Is my resume data private?", "Absolutely. Your [resume data](/privacy) is encrypted, never sold to recruiters without your permission, and can be [deleted from our servers](/privacy) at any time."],
  ["How does the offer verification work?", "You upload the offer letter and our AI checks: company registration status, HR email domain authenticity, salary reasonableness for the role, document metadata, and cross-references against our fraud database."],
  ["Does it work for both freshers and experienced professionals?", "Absolutely. We have separate filters and matching logic for entry-level, mid-career, and senior roles, as well as [internships and contract positions](/students)."],
].map(([q, a]) => ({ q, a }))
