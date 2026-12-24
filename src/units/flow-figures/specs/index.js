// Registry: merges the per-category maps. One import line + one spread per category (see README.md).
// Plain JS (no JSX) so check.mjs can import it from Node.
import screening, { redirects as screeningRedirects } from './screening.js'
import jobSearch, { redirects as jobSearchRedirects } from './job-search.js'
import candidateTools, { redirects as candidateToolsRedirects } from './candidate-tools.js'
import interviews, { redirects as interviewsRedirects } from './interviews.js'
import trustSafety, { redirects as trustSafetyRedirects } from './trust-safety.js'
import tracking, { redirects as trackingRedirects } from './tracking.js'
import placements, { redirects as placementsRedirects } from './placements.js'
import integrations, { redirects as integrationsRedirects } from './integrations.js'
import analytics, { redirects as analyticsRedirects } from './analytics.js'
import aiCalling, { redirects as aiCallingRedirects } from './ai-calling.js'
import consolidated from './consolidated.js'

export const SPECS = {
  ...screening,
  // ...jobSearch,
  ...jobSearch,
  ...candidateTools,
  ...interviews,
  ...trustSafety,
  ...tracking,
  ...placements,
  ...integrations,
  ...analytics,
  ...aiCalling,
}

/** removed duplicate slug -> kept slug, served by ComponentPage / GuidePage as <Navigate replace> */
const EARLIER = {
  ...screeningRedirects,
  // ...jobSearchRedirects,
  ...jobSearchRedirects,
  ...candidateToolsRedirects,
  ...interviewsRedirects,
  ...trustSafetyRedirects,
  ...trackingRedirects,
  ...placementsRedirects,
  ...integrationsRedirects,
  ...analyticsRedirects,
  ...aiCallingRedirects,
}
// earlier redirects follow their target if it has since been merged
export const REDIRECTS = {
  ...Object.fromEntries(Object.entries(EARLIER).map(([from, to]) => [from, consolidated[to] ?? to])),
  ...consolidated,
}

export const getSpec = (slug) => SPECS[slug]
export const hasSpec = (slug) => slug in SPECS
