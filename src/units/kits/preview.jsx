// rendered at /__preview/kits
import * as unit from '.'

export default function Preview() {
  return Object.entries(unit).map(([name, C]) => <C key={name} />)
}
