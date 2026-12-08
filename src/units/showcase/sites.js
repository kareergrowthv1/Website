import { showcase } from '../../data/showcase'
import { details } from './details'

/** listing order (newest first), joined with the detail copy */
export const sites = showcase.map((s) => ({ ...s, ...details[s.slug], cover: `${s.image}_w1080.webp` }))
