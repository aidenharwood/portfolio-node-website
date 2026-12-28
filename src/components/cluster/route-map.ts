/**
 * The route map on the How it works page: how requests, releases and posts travel
 * through the setup. Each stop has a place on the wide map and on the tall one that
 * small screens get.
 */
export type Line = 'request' | 'release' | 'content'

export interface Stop {
  id: string
  name: string
  /** The lines that call here. Two or more make it an interchange. */
  lines: Line[]
  wide: { x: number; y: number; label: 'above' | 'above-right' | 'below' | 'right' }
  tall: { x: number; y: number }
  text: string
  link?: { to: string; label: string }
}

const STACK_POST = '/blog/running-a-website-on-kubernetes-at-home'

export const lines: Record<Line, { name: string; wide: string; tall: string; train: number }> = {
  content: { name: 'Posts', wide: 'M740 350H990L1130 210', tall: 'M276 382V454L150 580', train: 9 },
  release: { name: 'Releases', wide: 'M60 60H730L880 210', tall: 'M24 30V306L150 432', train: 11 },
  request: { name: 'Requests', wide: 'M-200 210H1130', tall: 'M150 -90V580', train: 8 },
}

/** In travelling order: along the request line, then releases, then posts. */
export const stops: Stop[] = [
  {
    id: 'you',
    name: 'You',
    lines: ['request'],
    wide: { x: 60, y: 210, label: 'above' },
    tall: { x: 150, y: 30 },
    text: 'Your browser asks for aidenharwood.uk. The request travels along the blue line until it reaches the page and its content.',
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    lines: ['request'],
    wide: { x: 250, y: 210, label: 'above' },
    tall: { x: 150, y: 112 },
    text: 'Cloudflare answers the door, then passes the request on to my house.',
  },
  {
    id: 'haproxy',
    name: 'HAProxy',
    lines: ['request'],
    wide: { x: 440, y: 210, label: 'above' },
    tall: { x: 150, y: 194 },
    text: 'HAProxy runs on the server itself and carries traffic into the virtual machines that make up the cluster.',
    link: { to: '/blog/homelab-upgrades-new-hardware', label: 'Read about the hardware' },
  },
  {
    id: 'traefik',
    name: 'Traefik',
    lines: ['request'],
    wide: { x: 630, y: 210, label: 'above' },
    tall: { x: 150, y: 276 },
    text: 'Traefik reads the address and picks a service: the API for anything under /api, this page for the rest. One domain, so there’s no CORS to manage.',
  },
  {
    id: 'page',
    name: 'This page',
    lines: ['request', 'release'],
    wide: { x: 880, y: 210, label: 'above-right' },
    tall: { x: 150, y: 432 },
    text: 'A Vue 3 app in a container, and the page you’re reading. Requests arrive on the blue line; new versions arrive on the red one.',
    link: { to: '/projects/portfolio-website', label: 'See the project' },
  },
  {
    id: 'api',
    name: 'API',
    lines: ['request', 'content'],
    wide: { x: 1130, y: 210, label: 'above' },
    tall: { x: 150, y: 580 },
    text: 'A Node and Express service. It reads posts and projects from a mounted volume and serves them to the page.',
    link: { to: STACK_POST, label: 'Read about the stack' },
  },
  {
    id: 'push',
    name: 'git push',
    lines: ['release'],
    wide: { x: 60, y: 60, label: 'above' },
    tall: { x: 24, y: 30 },
    text: 'Every change to the site starts as a commit on GitHub.',
  },
  {
    id: 'actions',
    name: 'Actions',
    lines: ['release'],
    wide: { x: 250, y: 60, label: 'above' },
    tall: { x: 24, y: 98 },
    text: 'A push to main sets off GitHub Actions, which builds a fresh Docker image.',
    link: { to: STACK_POST, label: 'Read about the pipeline' },
  },
  {
    id: 'registry',
    name: 'Registry',
    lines: ['release'],
    wide: { x: 440, y: 60, label: 'above' },
    tall: { x: 24, y: 166 },
    text: 'The image goes to GitHub’s container registry, tagged with the run that built it.',
  },
  {
    id: 'helm',
    name: 'Helm chart',
    lines: ['release'],
    wide: { x: 630, y: 60, label: 'above' },
    tall: { x: 24, y: 234 },
    text: 'A second job writes the new image tag into the Helm chart, so Git always says what should be running.',
  },
  {
    id: 'argocd',
    name: 'Argo CD',
    lines: ['release'],
    wide: { x: 805, y: 135, label: 'right' },
    tall: { x: 24, y: 302 },
    text: 'Argo CD sees that the chart has changed and rolls the new version out to the cluster.',
    link: { to: '/projects/argocd-gitops-implementation', label: 'See the project' },
  },
  {
    id: 'markdown',
    name: 'Markdown',
    lines: ['content'],
    wide: { x: 740, y: 350, label: 'below' },
    tall: { x: 276, y: 382 },
    text: 'Posts and projects are plain Markdown files, kept in Git repositories of their own.',
  },
  {
    id: 'git-sync',
    name: 'git-sync',
    lines: ['content'],
    wide: { x: 930, y: 350, label: 'below' },
    tall: { x: 276, y: 440 },
    text: 'git-sync checks those repositories every minute and copies in anything new, so publishing a post never needs a rebuild.',
    link: { to: STACK_POST, label: 'Read about the blog system' },
  },
]
