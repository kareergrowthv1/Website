// Kit contents (names and public preview media only; no component source).
const slugify = (s) => s.toLowerCase().replace(/ /g, '-')

// each entry is [media file name, visible label]
const items = (kit, names) =>
  names.map(([media, name]) => {
    const slug = slugify(media)
    const base = `kits_${kit}_${slug}_${slug}`
    return { name, slug, video: `/media/video/${base}.mp4`, cover: `/media/img/${base}_cover.avif_width_960_format_auto.webp` }
  })

export const MENU_GROUPS = [
  { label: 'Run the season', line: 'Registrations, drives, assessments and practice in one placement workspace.', figure: 'tile', items: items('menu', [['Accordion', 'Placement Center'], ['Preview Index', 'Campus Hiring'], ['Curtain', 'Skill Benchmarks'], ['Tile Grid', 'Placement Stats'], ['Split Screen', 'Mock Interviews']]) },
  { label: 'Ready students', line: 'ATS-ready resumes and readiness scores show who needs more support early.', figure: 'box', items: items('menu', [['Context Shift', 'Resume Studio'], ['Push-Down', 'Readiness Scores']]) },
  { label: 'Link industry', line: 'Align courses with hiring demand and work with corporate partners on drives.', figure: 'cube', items: items('menu', [['Island', 'Curriculum Planner'], ['Pillar', 'Corporate Portal']]) },
  { label: 'Report on it', line: 'Audit-ready reports on placement ratios, recruiter feedback and skill levels for accreditation.', figure: 'slabs', items: items('menu', [['Stacked Drawer', 'Placement Audits']]) },
]

export const PRELOADERS = items('reveal', [['Logo Draw Split', 'Candidate Screening'], ['Counter Columns', 'Resume Ranking'], ['Mosaic Dissolve', 'Skills Assessment'], ['Logo Fill Cover', 'Interview Scheduler'], ['Image Cycle Zoom', 'Video Evaluation'], ['Image Trail Loader', 'Hiring Analytics'], ['Grid Flash Cover', 'Job Post Optimizer']])
export const HEROES = items('reveal', [['Composing Grid', 'Talent CRM'], ['Hero Marquee', 'Recruiter Outreach'], ['Flow Field', 'Workflow Automation'], ['Fractal Glass Hero', 'AI Proctoring'], ['Tile Orb', 'Competency Reports'], ['Depth Parallax Hero', 'Assessment Hub']])

export const REVEAL_GROUPS = [
  { label: 'Screening', line: 'Parse, rank, assess and shortlist applicants against the role.', figure: 'tile', items: PRELOADERS },
  { label: 'Hiring tools', line: 'Keep talent engaged, proctor tests and report on competencies.', figure: 'cube', items: HEROES },
]

export const MENU_ITEMS = MENU_GROUPS.flatMap((g) => g.items)
export const SHOWREEL = '/media/video/kits_menu_menu-showreel.mp4'
export const SHOWREEL_POSTER = '/media/img/kits_menu_menu-showreel_poster.jpg'

