// rendered at /__preview/landings (?page=platform|nextjs|vue|nuxt|page-transitions|affiliate|students|pack|state)
import { AffiliatePage, FrameworkPage, PackPage, PageTransitionsPage, PlatformPage, StateOfWebPage, StudentsPage } from '.'

const PAGES = {
  platform: <PlatformPage />,
  nextjs: <FrameworkPage framework="nextjs" />,
  vue: <FrameworkPage framework="vue" />,
  nuxt: <FrameworkPage framework="nuxt" />,
  'page-transitions': <PageTransitionsPage />,
  affiliate: <AffiliatePage />,
  students: <StudentsPage />,
  pack: <PackPage />,
  state: <StateOfWebPage />,
}

export default function Preview() {
  return PAGES[new URLSearchParams(location.search).get('page')] ?? PAGES.platform
}
