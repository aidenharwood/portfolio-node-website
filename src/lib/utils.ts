/** Format a timestamp from the API, which reads dates as UTC. Undated content has an epoch of 0. */
export function formatDate(epoch: number): string {
  if (!epoch) return ''
  return new Date(epoch).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

/** Estimated reading time in minutes, at 200 words a minute */
export function getReadTime(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
