// WYRMSAGA — rate limit en memoria (doc 10 §4)
const buckets = new Map<string, { n: number; ts: number }>()

export function rateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now()
  const b = buckets.get(key)
  if (!b || now - b.ts > windowMs) {
    buckets.set(key, { n: 1, ts: now })
    return true
  }
  b.n++
  return b.n <= max
}

export function clientKey(req: Request, scope: string): string {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  return `${scope}:${ip}`
}
