import { getJson } from './api'

interface ApiConfig {
  terminal: { maxSessionTime: number }
  k9s: { enabled: boolean }
}

export interface TerminalInfo {
  enabled: boolean
  /** How long a session lasts, in minutes */
  minutes: number
}

export async function getTerminalInfo(): Promise<TerminalInfo> {
  const { terminal, k9s } = await getJson<ApiConfig>('/api/config')
  return { enabled: k9s.enabled, minutes: Math.round(terminal.maxSessionTime / 60_000) }
}
