// rendered at /__preview/home-agentic
import * as unit from '.'

export default function Preview() {
  return Object.entries(unit).map(([name, C]) => <C key={name} />)
}
