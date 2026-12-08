# Annnimate: private local replica

A local study replica of the public pages of https://annnimate.com/.

**Private use only. Do not publish or deploy this as is.** The brand, name, logo, copy, images and videos
belong to Annnimate (and third-party logos, screenshots and testimonials to their owners). The code here was
written for the replica; no gated component source is included.

## Run

```bash
cd clone
npm install          # only on a fresh copy
npm run dev          # http://127.0.0.1:4100
npm run build        # production build into dist/
npm run preview      # serve dist/ on 4100
PORT=4130 npm run dev   # if 4100 is taken (the port is strict)
```

`npm run assets` re-copies media from `_reference/` into `public/media/` and regenerates `ASSETS.md`,
`src/data/items.json`, `logos.json`, `content.json` and `changelog.txt`. It needs `_reference/`.
`public/media/` and `_reference/` are listed in `.gitignore`.

`npm run build` warns that some chunks exceed 500 kB (page copy data and three.js). `dist/` is large
(about 170 MB) because it includes all media.

## Structure

| Path | Content |
|---|---|
| `src/App.jsx`, `src/routes.jsx` | shell (header, footer, page transition) and route table |
| `src/pages/Home.jsx` | home sections in the original order |
| `src/units/<name>/` | one folder per section or page family |
| `src/components/` | shared buttons, reveals, controls, logo, forms |
| `src/lib/` | GSAP setup, Lenis smooth scroll, page transition, page-ready gate |
| `src/data/` | component list, pricing, FAQ, testimonials, page copy |
| `src/styles/index.css` | tokens, themes, type scale |
| `/__preview/<unit>` | a unit without header and footer |
| `SPEC.md`, `_reference/` | build rules, captures and analysis |

Stack: Vite, React 19, Tailwind v4, react-router 7, GSAP 3.15, Lenis, three, Phosphor icons.

Home order: hero wall, try-it demo, client-ready grid, agentic coding, just shipped, sites, testimonials,
pricing, free pack, FAQ, end CTA, footer.

## Substitutions

| Original | Here |
|---|---|
| Aktiv Grotesk (commercial) | Instrument Sans (OFL). Some lines wrap or measure slightly differently |
| Geist, Geist Mono, Geist Serif, Shadows Into Light, Switzer | same families, local files. Switzer is under the ITF Free Font License, which restricts redistributing the files |
| Live component sandboxes (try-it slider, kit demos) | own slider code and public preview videos |
| Try-it slider photos | crops of public library covers |
| Gated component source | not shown |
| Sign-in, checkout, newsletter and contact forms, downloads | inert; nothing is sent |
| Analytics, chat, affiliate, database services | removed |

## Asset sources

Every local media file and its source URL is listed in [ASSETS.md](ASSETS.md). Media came from public pages
and the site's public CDN. The app makes no request to another host at runtime (checked by blocking all other
hosts while visiting the routes).

## Known differences

- Pricing and the top banner show the India regional offer that was served at capture time. List prices were
  never seen. Studio prices for seat counts other than 2 are calculated, not captured.
- Dates, "new" badges, member counts and "1 week ago" are frozen at capture.
- Vue and HTML framework guide text (`/animations/<slug>/vue|html`) is written by analogy with the React
  page; those pages were never captured. The React text is one captured page with the title swapped.
- Slider physics, ease list, line-art hover motion, the shaders, number roller, iso figures and code
  highlighting are our own approximations. Timings come from reading public bundles and captures.
- Browser back and forward swap pages instantly and land at the top; scroll position is not restored.
- At 1024-1279 the "See all 186 components" button wraps instead of overflowing as the original does.
- Headings that were line-split fall back to natural wrapping after the window width changes.
- Small deliberate changes: mega menu also opens on keyboard focus, Escape closes the mobile menu, the menu
  closes at 1024 and up, the cookie dialog returns focus to its trigger. Mega menu links are not practically
  reachable with Tab.

## Not verified

- Safari, Firefox, real phones and touch gestures. All checks ran in headless Chromium.
- Frame-by-frame motion and easing feel against the live site.
- Most subpages were not compared one by one with the original; detail, lesson and article templates were
  captured from samples only.
