const img = (n) => `/media/img/Showcase_${n}`
const site = (slug, title, studio, industry, file) => ({ slug, title, studio, industry, href: `/showcase/${slug}`, image: img(file), thumb: img(`${file}_w640.webp`) })

/** in listing order (newest first) */
export const showcase = [
  site('joe-ben-taylor-1Dh-2n', 'AI resume screening', 'Customer name', 'Candidates', 'story1-1792601690_sc_story1.jpg'),
  site('anthracite-studio-Mnvsmj', 'Campus placement drive', 'Customer name', 'Colleges', 'Sk7TxM9G2O_1792587181892_affiche_composee_1600x1200__variante_.jpg'),
  site('pash-portfolio-HyYjWp', 'Mock interview practice', 'Customer name', 'Candidates', 'f_JiTpMmQ5_1790755305717_1__hero_2x.jpg'),
  site('bodyarmor-cyddo', 'Recruiter pipeline', 'Customer name', 'Recruiters', 'story4-1790099101_1790099102130_sc_story4.jpg'),
  site('good-fella-ITAcZ7', 'Skill assessment', 'Customer name', 'Assessments', 'story5-1790089649_1790089650440_sc_story5.jpg'),
  site('powerade-house-of-legends-AU4_AQ', 'Proctored coding round', 'Customer name', 'Recruiters', 'story6-1790089647_1790089648781_sc_story6.jpg'),
  site('forge-automotive-pHzD2B', 'Offer verification', 'Customer name', 'Candidates', 'story7-1790089650_1790089651595_sc_story7.jpg'),
  site('crystal-peak-security-u3rVED', 'Career roadmap', 'Customer name', 'Candidates', 'story8-1790089652_1790089653017_sc_story8.jpg'),
]
