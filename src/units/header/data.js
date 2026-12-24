// Menu copy as captured. `cols` feed both the desktop panels and the mobile accordions.
const NEW = true
const latest = {
  href: '/products/dappled-light',
  video: '/media/previews/gooey-preloader.mp4',
  poster: '/media/covers/gooey-preloader.avif',
  eyebrow: 'Featured feature',
  title: 'Mock Interview',
}
const cat = (label, key) => [label, `/products?category=${key}`]

export const NAV = [
  {
    label: 'Product',
    href: '/products',
    title: 'One platform, three journeys.',
    text: 'AI-powered hiring, assessment, and career growth platform for recruiters, colleges, and candidates.',
    cta: ['Explore the product', '/products'],
    slots: [0, 3], // nav items the link columns line up under
    cols: [
      ['By category', [cat('Screening', 'button'), cat('AI calling', 'ai-calling'), cat('Job search', 'scroll'), cat('Candidate tools', 'ui-component'), cat('Interviews', 'experimental'), cat('Trust & safety', 'shader'), cat('Tracking', 'menu'), cat('Placements', 'section'), cat('Integrations', 'transition'), cat('Analytics', 'section-transition')]],
      ['Collections', [['All features', '/products'], ['Featured', '/products?sort=hot'], ['Stories', '/showcase']]],
    ],
    featured: latest,
  },
  {
    label: 'Teams',
    href: '/teams',
    badge: 'New',
    title: 'Built for your team.',
    text: 'Deploy screening agents, proctor coding sandboxes and rank resumes as a recruiter, or coordinate campus drives and track placement analytics as a college.',
    cta: ['See College Suite', '/teams#colleges'],
    slots: [0, 2],
    cols: [
      ['Platforms', [['Recruiters', '/teams#recruiters'], ['Colleges', '/teams#colleges', NEW]]],
      ['Research', [['How teams use it', '/teams']]],
    ],
    featured: { href: '/teams#colleges', image: '/media/img/kits_menu_menu-thumbnail.gif', still: '/media/img/kits_menu_menu-showreel_poster.jpg', title: 'The College Suite' },
  },
  {
    label: 'Research',
    href: '/learn',
    title: 'Prepare with insight.',
    text: 'Mock interviews, resume tools, skill gap analysis and curated practice sets that help candidates walk in prepared.',
    cta: ['Open resources', '/learn'],
    slots: [0, 3],
    cols: [
      ['Resources', [['AI Resumes', 'easing'], ['Mock Interview', 'scroll'], ['Practice Hub', 'timeline'], ['Tracker', 'text'], ['Career Platform', 'react'], ['Skill Gap', 'performance'], ['Offer Check', 'plugins']].map(([l, slug]) => [l, `/learn/${slug}`])],
      ['Explore', [['Use cases', '/patterns'], ['Tools', '/tools'], ['Integrations', '/integrations']]],
    ],
    featured: latest,
  },
  { label: 'Help', href: '/docs' },
  { label: 'Courses', href: '/courses' },
  { label: 'Contact', href: '/contact' },
]
