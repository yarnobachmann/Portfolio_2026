/** Fixed-window limiter held in memory. Fits one server instance; use a shared store for more. */
const windows = new Map<string, { count: number; resetAt: number }>()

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
