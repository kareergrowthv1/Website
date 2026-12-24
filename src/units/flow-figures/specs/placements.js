// Placements (category slug "section"). One figure per kept box; see placements.removals.json for the merged duplicates.
const specs = {
  'word-stream': { layout: 'chain', alt: 'Students are added to a drive (a position with company and deadline), take the AI assessment and come out as Recommended.',
    steps: [{ icon: 'cap', label: 'Students', sub: 'dept, batch' }, { icon: 'briefcase', label: 'Drive', sub: 'position + deadline' }, { icon: 'ai', label: 'Assessment' }, { icon: 'trophy', label: 'Recommended', accent: true }] },
  'arc-carousel': { layout: 'columns', alt: 'Student cards move across Active, Invited, Assessment and Recommended columns for a drive.',
    columns: [{ label: 'Active' }, { label: 'Invited' }, { label: 'Assessment' }, { label: 'Recommended' }] },
  'score-columns': { layout: 'chain', alt: 'A job flow auto-invites candidates, runs the AI assessment, moves 70+ scores to Recommended and schedules the interview.',
    steps: [{ icon: 'mail', label: 'Auto invite' }, { icon: 'ai', label: 'Assessment' }, { icon: 'chart', label: 'Score 70+', sub: 'Recommended' }, { icon: 'calendar', label: 'Interview', accent: true }] },
  'rising-stats': { layout: 'checklist', alt: 'The four assessment rounds General, Position, Coding and Aptitude are ticked off to verify skills.',
    title: 'Assessment', items: [{ label: 'R1 General' }, { label: 'R2 Position' }, { label: 'R3 Coding' }, { label: 'R4 Aptitude' }], result: { label: 'Recommended 70+' } },
  'portrait-ring': { layout: 'chain', alt: 'When a candidate is shortlisted, a private assessment link with a 6-digit code is sent on WhatsApp.',
    steps: [{ icon: 'star', label: 'Shortlisted' }, { icon: 'lock', label: 'Private link', sub: '6-digit code' }, { icon: 'send', label: 'WhatsApp' }, { icon: 'play', label: 'Test starts', accent: true }] },
  'step-wipe': { layout: 'chain', alt: 'A rough story is refined by AI into Challenge, Action and Result and saved to the CAR inventory.',
    steps: [{ icon: 'edit', label: 'Rough story' }, { icon: 'ai', label: 'Refine with AI' }, { icon: 'list', label: 'C - A - R' }, { icon: 'bookmark', label: 'CAR inventory', accent: true }] },
}
export const redirects = { 'rising-cards': 'word-stream' }
export default specs
