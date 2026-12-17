# Removed duplicate boxes

One row per removed item. The old URL keeps working: `ComponentPage` / `GuidePage` look the slug up in
`REDIRECTS` (built from each `specs/<category>.js` `redirects` export) and `<Navigate replace>` to the kept box.
Originals of the edited data files were copied to `/private/tmp/claude-502/s/832676890888/scratchpad/clone-backup/` (same relative paths).

| Category | Removed slug | Removed title | Kept slug | Kept title | Why |
|---|---|---|---|---|---|
| Screening (`button`) | `icon-button` | Intelligent Resume Studio | `text-underline` | Resume Studio | Same feature: ATS resume templates plus real-time AI copy-editing |
| Screening (`button`) | `curve-fill-button` | Smart Resume Builder | `text-underline` | Resume Studio | Same feature: ATS resume builder with AI suggestions and keywords |
| Screening (`button`) | `circle-fill-button` | Resume | `text-underline` | Resume Studio | Same feature: resume tailoring with AI keywords and ATS score (the ATS score has its own box, `rainbow-button`) |
| Job search (`scroll`) | `rotating-words` | Instant job alerts | `paragraph-indent` | Real-time job alerts | Identical text to Real-time job alerts |
| Job search (`scroll`) | `text-split-zoom` | Assessment trigger | `text-reveal` | Assessment auto-invite | Same auto-invite-after-applying feature as Assessment auto-invite (only the job board differs) |
| Job search (`scroll`) | `popping-text` | Assessment auto-trigger | `text-reveal` | Assessment auto-invite | Same auto-invite-after-applying feature as Assessment auto-invite (only the job board differs) |
| Job search (`scroll`) | `process-rail` | LinkedIn Influencer | `crossover-text` | LinkedIn Influencer Post | Same LinkedIn Influencer post-crafting feature as LinkedIn Influencer Post |
| Job search (`scroll`) | `inline-image-headline` | Jobs | `scatter-cluster` | AI Job Recommendations | Role recommendations matched to profile, same as AI Job Recommendations |
| Candidate tools (`ui-component`) | `match-cut-slider` | Portfolio | `bubble-tabs` | Portfolio & profile builder | Same portfolio builder with a shareable link as 'Portfolio & profile builder'; near-identical text |
| Candidate tools (`ui-component`) | `typewriter` | Speech analysis | `multi-step-form` | Speech & performance analysis | Subset of 'Speech & performance analysis' (pace, filler words, presentation) |
| Interviews (`experimental`) | `gooey-preloader` | Mock Interview | `dappled-light` | AI Mock Interview | Same 4-round (Communication, Technical, HR, Aptitude) AI mock interview with feedback as AI Mock Interview |
| Interviews (`experimental`) | `elastic-divider` | AI Mock Interviews | `dappled-light` | AI Mock Interview | Same AI mock interview rounds with instant feedback |
| Interviews (`experimental`) | `3d-card-flip` | AI-Powered Mock Interviews | `dappled-light` | AI Mock Interview | Same AI mock interview simulations with instant evaluation (student wording) |
| Interviews (`experimental`) | `image-vignette` | Coding Practice | `text-shimmer-wave` | DSA & coding practice | Same DSA coding practice by topic and difficulty as DSA & coding practice |
| Trust & safety (`shader`) | `edge-carousel` | Instant offer verification | `focus-tiles` | Fake Offer Detection | Same feature as Fake Offer Detection: verify an offer and flag fraud |
| Trust & safety (`shader`) | `fog-reveal` | Real-time fraud alerts | `focus-tiles` | Fake Offer Detection | Same feature as Fake Offer Detection: fraud alerts on postings/offers |
| Trust & safety (`shader`) | `ink-bloom` | DPDP compliant | `torn-paper-transition` | Indian data compliance | Same DPDP Act 2023 compliance claim as Indian data compliance |
| Tracking (`menu`) | `floating-navbar` | Job Tracker | `preview-menu` | Application Tracker | Same central application/interview/follow-up tracker under another name |
| Tracking (`menu`) | `morphing-pill-menu` | Tracker | `preview-menu` | Application Tracker | Same tracker; text is a subset of Application Tracker |
| Tracking (`menu`) | `mega-menu` | Dynamic Application Tracker | `preview-menu` | Application Tracker | Same tracker hub (applications, interviews, offers, follow-ups) |
| Placements (`section`) | `rising-cards` | Colleges & TPO teams | `word-stream` | Colleges & Institutes | Same feature as Colleges & Institutes (bulk student access, analytics, drives for colleges). |

Kept in Screening because they are genuinely different features: `rainbow-button` (ATS score in real time, the candidate's
score gauge), `magnetic-button` (AI Candidate Screening, recruiter parses and shortlists applicants), `jiggly-button`
(Smart Resume Match & Ranking, a ranked list scored against the job), `background-fill-button` (Recruiters Platform, the whole
post > screen > interview > offer pipeline).

Integrations (`transition`): nothing removed, every box is a distinct feature.

Analytics (`section-transition`): nothing removed, every box is a distinct feature.
