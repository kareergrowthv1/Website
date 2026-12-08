// 186 library components (public metadata, covers, preview videos). Badges are frozen at capture time.
import raw from './items.json'

export const CAPTURED_AT = raw.capturedAt
export const items = raw.items // server order = default "Recent" sort
export const categories = raw.categories
export const interactions = raw.interactions
const bySlug = new Map(items.map((i) => [i.slug, i]))
export const getItem = (slug) => bySlug.get(slug)
