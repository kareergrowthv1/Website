# flow-figures

Animated line-art "how it works" figures for the library boxes (`/animations`, `/animations/:slug`, related cards), in the style of the
home feature boxes: dark background, grey line work, orange accent, small labels, dashed arrows, a dot travelling along them.
A figure is **data** (a spec), not hand-written GSAP. Slug without a spec = the old cover/preview video is shown (nothing breaks while rolling out).

```
flow-figures/
  FlowFigure.jsx   <FlowFigure slug="..." fill? />  (engine: DO NOT EDIT)
  layouts.jsx      the 10 layouts: Render + animate    (engine: DO NOT EDIT)
  primitives.jsx   Node, Link, Dot, Icon, Text         (engine: DO NOT EDIT)
  anim.js          GSAP timeline helpers               (engine: DO NOT EDIT)
  iconPaths.js     the icon set                        (engine: DO NOT EDIT; ask before adding icons)
  schema.js        validateSpec                        (engine: DO NOT EDIT)
  check.mjs        sanity script                       (one-line edit allowed: CATEGORIES)
  specs/index.js   registry                            (one import line + one spread per category)
  specs/<category>.js   YOUR file: slug -> spec, plus `redirects`
  REMOVED.md       log of removed duplicates           (append rows for your category)
```

Behaviour (all engine side): fixed 16:10 frame, starts when scrolled into view (IntersectionObserver), loops gently, pauses offscreen,
runs 2x while the card is hovered with a mouse, shows the finished picture with `prefers-reduced-motion`.

## Spec format

Every spec: `{ layout, alt, caption?, ...layout fields }`. `alt` is required (one sentence: what flows into what; it is the aria-label).
`caption` is an optional muted line at the bottom. Labels: keep them short, 11 characters per line (9 when a chain has 4 or 5 nodes);
a label longer than that with a space wraps to two lines. `accent: true` marks the orange "result" node (usually the last, one per figure).

| layout | fields | picture |
|---|---|---|
| `chain` | `steps: [{icon, label, sub?, accent?}]` 2 to 5 | boxes in a row, dashed arrows, dot travels left to right |
| `loop` | `steps: [{icon, label, accent?}]` 3 or 4, `center?: 'text'` | circles on a ring, last feeds the first |
| `fan-in` | `sources: [{icon, label}]` 2 to 5, `result: {icon, label, sub?, accent?}` | source chips converge into one result card |
| `columns` | `columns: [{label, cards?}]` 2 to 4, `card?: 'text'` | kanban columns, one orange card hops across (cards = grey placeholder cards, default 2) |
| `score` | `input: {icon, label}`, `score: 0..100`, `label?`, `bars?: [{label, value 0..100}]` 1 to 3 | input -> gauge fills and counts up, bars fill |
| `checklist` | `title?`, `items: [{label}]` 2 to 5 (max 4 with `result`), `result?: {label}` | card with rows ticking one by one, result pill |
| `chat` | `messages: [{from: 'a' or 'b', text, icon?}]` 2 to 4 | bubbles; `a` = person (grey, left), `b` = AI/system (orange, right). text up to about 30 characters |
| `calendar` | `days: ['Mon',...]` 3 to 5, `busy?: [[col,row]]`, `pick: [col,row]` (rows 0..2), `label?` | week grid (3 rows), a dot hops and lands on the picked slot |
| `chart` | `kind: 'bars' or 'line'`, `values` 3 to 7 numbers, `labels?`, `title?`, `stat?`, `hot?` (bar index, default last) | bars grow / line draws, big orange stat appears |
| `rank` | `input: {icon, label}`, `rows: [{label, score}]` 3 or 4, best first | rows start shuffled and sort themselves, top row orange |

Icons (`icon:`): document, pdf, upload, download, ai, shield, check, x, plus, bell, calendar, chat, mic, video, chart, trending, user, users,
briefcase, code, lock, link, mail, send, search, star, clock, edit, filter, list, layers, sliders, target, globe, warning, trophy, camera,
settings, bolt, bookmark, building, cap, plug, play, eye, id, flag, database, dollar. (`check.mjs` fails on any other name.)

### Example 1: chain (Upload -> AI check -> Warnings)

```js
'some-slug': {
  layout: 'chain',
  alt: 'An offer letter is uploaded, checked by AI and any scam warnings are shown.',
  steps: [
    { icon: 'upload', label: 'Upload' },
    { icon: 'ai', label: 'AI check' },
    { icon: 'shield', label: 'Warnings', accent: true },
  ],
},
```

### Example 2: fan-in (job boards -> one list)

```js
'other-slug': {
  layout: 'fan-in',
  alt: 'Jobs from LinkedIn, Indeed, Naukri, Monster and Google are collected into one list.',
  sources: [
    { icon: 'globe', label: 'LinkedIn' }, { icon: 'globe', label: 'Indeed' }, { icon: 'globe', label: 'Naukri' },
    { icon: 'globe', label: 'Monster' }, { icon: 'search', label: 'Google' },
  ],
  result: { icon: 'briefcase', label: 'All jobs', sub: 'one list' },
},
```

## Adding a category (what each agent does)

Category slugs in `items.json` are the old library names: Screening = `button`, Job search = `scroll`, Candidate tools = `ui-component`,
Interviews = `experimental`, Trust & safety = `shader`, Tracking = `menu`, Placements = `section`, Integrations = `transition`,
Analytics = `section-transition`.

1. **Decide the distinct features.** `node -e` over `src/data/items.json` to list your category's items (slug, title, description), read each page's text in `src/data/content.json` (`"animations/<slug>"`).
   Boxes that are the same feature under another title are duplicates; keep the best-titled one. Boxes that differ (different audience, different step, different output) stay. When unsure, keep both.
2. **Write `specs/<category>.js`** (kebab-case file name, e.g. `job-search.js`): `export default { '<slug>': spec, ... }` and `export const redirects = { '<removed-slug>': '<kept-slug>' }` (`{}` if nothing removed).
   One **distinct** figure per kept box, built from what THAT box does (a different layout or different steps from its neighbours; do not reuse the same figure twice).
3. **Remove duplicates** (checklist below), only items of your own category.
4. **Register**: in `specs/index.js` add one import line and one `...` line in `SPECS` and in `REDIRECTS`.
5. **Check**: add your items.json category slug to `CATEGORIES` in `check.mjs`, then run
   `node src/units/flow-figures/check.mjs` and `npx vite build --outDir <temp dir> --emptyOutDir` (never `npm run build`, it writes `dist/`).
6. Append your rows to `REMOVED.md`.

### Removal checklist (per removed slug)

1. Back up first: copy `src/data/items.json` and `src/data/content.json` to the backup dir (same relative paths) before the first edit.
2. `src/data/items.json`: delete the item from `items`; set that category's `count` in `categories` to its new number; if removed items had `"hover"` in `interaction`, lower `interactions[hover].count` accordingly (same for `click`, `drag`, `scroll`, `ambient`). The file is minified on one line: edit with a node script (`JSON.parse` then `JSON.stringify(d)`, no indentation).
3. `src/data/content.json`: `delete c['animations/<slug>']` (same script). Other pages that list the removed title as "related" drop it automatically (they are matched by title against items).
4. Nothing else needs editing for routes: `seo/postbuild.mjs` builds the sitemap/prerender list from `items.json`, and `ComponentPage`/`GuidePage` redirect old slugs through `redirects`. Do NOT touch `routes.jsx`, `vercel.json`, `seo/`.
5. `grep -rn "<slug>" src` for hard-coded references (a few article JSON files link `/animations/<slug>`; those links hit the redirect, leave them). Keep slugs that other code lists by name (e.g. `EndCta.jsx` `PAGE_SLUGS`); if you removed such a slug, replace it there by a kept slug.
6. Do not rewrite page copy, do not delete media files in `public/media`.

## Off limits

Engine files (everything marked above), `routes.jsx`, `seo/`, `vercel.json`, MediaCard / PreviewFrame / GuidePage / ComponentPage, other categories' spec files, other folders (Website, Admin*, ...).
Missing icon or layout need? Report it instead of editing the engine.

## Known limits

- The list view's cursor-following preview (`library/ListView.jsx`) still shows the old cover image.
- Strips of covers elsewhere (`component-detail/parts.jsx`, home arc slider, EndCta rings) still use cover images; they are not feature boxes.
- The header "featured" tile is unchanged (still video + poster).
