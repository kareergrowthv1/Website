// FAQ copy from Website/src/pages/IntegrationDetail.jsx.
export const kitsFaq = [
  {
    "q": "Which Zoho Recruit plans are supported?",
    "a": "All Zoho Recruit plans including Free, Standard, Enterprise, and the Staffing Agency edition are supported."
  },
  {
    "q": "Will existing Zoho candidates be imported?",
    "a": "Yes. On initial setup you can do a one-time bulk import of existing Zoho candidates into KareerGrowth with a field-mapping wizard."
  },
  {
    "q": "What happens if a field doesn't exist in the other system?",
    "a": "You can configure custom field mappings during setup. Unmapped fields are stored as metadata and ignored in the other system."
  },
  {
    "q": "Will candidates see that I'm using KareerGrowth?",
    "a": "No. Emails are sent from your Gmail address. KareerGrowth is invisible to the recipient."
  },
  {
    "q": "Are sent emails stored in my Gmail Sent folder?",
    "a": "Yes. All emails sent via KareerGrowth appear in your Gmail Sent folder just like any email you'd send directly."
  }
]

export const menuFaq = [
  {
    "q": "Do I need a paid Slack plan?",
    "a": "No. Slack's free plan supports incoming webhooks. Slash command features require Slack Pro or higher."
  },
  {
    "q": "Can I mute certain notification types?",
    "a": "Yes. In KareerGrowth settings, you can toggle individual event types — assessments, stage changes, offer letters — independently."
  },
  {
    "q": "Is the Slack bot visible to all workspace members?",
    "a": "The bot only posts to channels it's explicitly added to. You control which channels receive notifications."
  },
  {
    "q": "Do I need a WhatsApp Business API account?",
    "a": "Yes. You'll need a verified WhatsApp Business API account from Meta. KareerGrowth guides you through setup during onboarding."
  },
  {
    "q": "Can candidates reply to messages?",
    "a": "Yes. Two-way messaging is supported. Replies appear in KareerGrowth's candidate conversation feed."
  },
  {
    "q": "Are template messages free?",
    "a": "Meta charges per conversation (24-hour window). KareerGrowth does not add additional fees on top of Meta's pricing."
  },
  {
    "q": "Does this work with Google Workspace and personal Gmail?",
    "a": "Yes. Both Google Workspace (GSuite) and personal Gmail accounts can be connected. Workspace accounts benefit from shared calendar access across the team."
  },
  {
    "q": "Can candidates reschedule via the calendar invite?",
    "a": "Yes. Candidates can use the rescheduling link in their invite to pick a new slot without contacting the recruiter."
  },
  {
    "q": "What happens if an interviewer cancels?",
    "a": "KareerGrowth detects the cancellation via webhook and notifies you to reschedule. The candidate is not automatically notified until you confirm."
  },
  {
    "q": "Do candidates need a Google account?",
    "a": "No. Candidates can join as guests from any browser without a Google account, as long as the host admits them."
  },
  {
    "q": "Are meeting recordings saved automatically?",
    "a": "Recording requires a Google Workspace account with recording enabled by the admin. KareerGrowth will store the recording link when available."
  }
]

export const revealFaq = [
  {
    "q": "Do I need a LinkedIn Recruiter seat?",
    "a": "No. Basic job posting and applicant sync works with any LinkedIn Company Page. LinkedIn Recruiter unlocks passive talent browsing."
  },
  {
    "q": "How often does the sync run?",
    "a": "Status updates sync within 30 seconds of any change in either system via webhook. Bulk imports run on a 15-minute schedule."
  },
  {
    "q": "Can I post multiple roles at once?",
    "a": "Yes. You can bulk-select open requisitions in KareerGrowth and push them all to LinkedIn in a single action."
  },
  {
    "q": "Do I need an Indeed employer account?",
    "a": "Yes. You'll connect your existing Indeed Employer account via OAuth in KareerGrowth settings. Free accounts are supported."
  },
  {
    "q": "Can I control which roles go to Indeed?",
    "a": "Yes. Each job requisition has a toggle to include or exclude it from Indeed publishing."
  },
  {
    "q": "Is there a cost per application?",
    "a": "Indeed's pay-per-click and free posting models apply. KareerGrowth does not charge additionally for the integration."
  },
  {
    "q": "Do I need a paid Naukri account?",
    "a": "A Naukri Recruiter subscription is required for database access. Free employer accounts can still receive applications from posted jobs."
  },
  {
    "q": "Which cities and roles are supported?",
    "a": "All cities and all role types on Naukri are supported. You can apply geo and function filters inside KareerGrowth."
  },
  {
    "q": "How quickly are profiles imported?",
    "a": "Bulk imports complete within 2-5 minutes depending on volume. Real-time applications arrive within 60 seconds of submission."
  }
]
