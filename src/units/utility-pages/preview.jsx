// rendered at /__preview/utility-pages?p=free-pack|contact|changelog|404
import * as unit from '.'

const PAGES = { 'free-pack': 'FreePackPage', contact: 'ContactPage', changelog: 'ChangelogPage', 404: 'NotFoundPage' }

export default function Preview() {
  const page = new URLSearchParams(window.location.search).get('p')
  const C = unit[PAGES[page] ?? 'FreePackPage']
  return <C />
}
