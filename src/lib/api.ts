export async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url} responded with ${res.status}`)
  return res.json()
}

/** Like getJson, but a missing item is null rather than an error. */
export async function findJson<T>(url: string): Promise<T | null> {
  const res = await fetch(url)
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`${url} responded with ${res.status}`)
  return res.json()
}

/** Share one request between every caller. A failed request is forgotten, so the next caller retries. */
export function once<T>(load: () => Promise<T>): () => Promise<T> {
  let pending: Promise<T> | null = null
  return () => {
    pending ??= load().catch((error) => {
      pending = null
      throw error
    })
    return pending
  }
}
