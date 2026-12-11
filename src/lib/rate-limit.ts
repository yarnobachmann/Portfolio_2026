/** Fixed-window limiter held in memory. Fits one server instance; use a shared store for more. */
const windows = new Map<string, { count: number; resetAt: number }>()

/**
 * The visitor's address. Cloudflare sets cf-connecting-ip itself; behind it the right-most
 * forwarded address is only a proxy, which many visitors share.
 */
export const clientKey = (req: Request) =>
  req.headers.get('cf-connecting-ip')?.trim() ||
  req.headers.get('x-forwarded-for')?.split(',').pop()?.trim() ||
  req.headers.get('x-real-ip') ||
  'unknown'

export function isRateLimited(key: string, max: number, windowMs: number, now = Date.now()) {
  if (windows.size > 5000) {
    for (const [k, v] of windows) if (v.resetAt <= now) windows.delete(k)
    if (windows.size > 5000) windows.clear()
  }
  const current = windows.get(key)
  if (!current || current.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + windowMs })
    return false
  }
  current.count += 1
  return current.count > max
}
