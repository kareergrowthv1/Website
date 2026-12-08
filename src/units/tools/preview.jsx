// rendered at /__preview/tools[?p=hub|ease|stagger|scroll]
import { EaseVisualizerPage, ScrollTriggerBuilderPage, StaggerPlaygroundPage, ToolsPage } from '.'

const PAGES = { hub: ToolsPage, ease: EaseVisualizerPage, stagger: StaggerPlaygroundPage, scroll: ScrollTriggerBuilderPage }

export default function Preview() {
  const C = PAGES[new URLSearchParams(window.location.search).get('p')] ?? ToolsPage
  return <C />
}
