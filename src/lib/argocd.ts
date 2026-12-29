import { getJson } from './api'

interface Badge {
  appName: string;
  appUrl: string;
  badgeUrl: string;
}

export interface AppStatus {
  name: string;
  url: string;
  /** Argo CD's words: Healthy, Progressing, Degraded, Suspended, Missing or Unknown */
  health: string;
  sync: string;
  revision: string;
}

/** Argo CD's API needs a login, but its public badges carry the same facts as SVG text. */
async function readBadge({ appName, appUrl, badgeUrl }: Badge): Promise<AppStatus> {
  const status: AppStatus = { name: appName, url: appUrl, health: 'Unknown', sync: 'Unknown', revision: '' }
  try {
    const res = await fetch(badgeUrl)
    if (!res.ok) return status
    const svg = new DOMParser().parseFromString(await res.text(), 'image/svg+xml')
    const text = (id: string) => svg.getElementById(id)?.textContent?.trim()
    return {
      ...status,
      health: text('leftText') || status.health,
      sync: text('rightText') || status.sync,
      revision: text('revisionText')?.replace(/[()]/g, '') ?? '',
    }
  } catch {
    return status
  }
}

export async function getAppStatuses(): Promise<AppStatus[]> {
  const badges = await getJson<Badge[]>('/api/argocd/badges')
  return Promise.all(badges.map(readBadge))
}
