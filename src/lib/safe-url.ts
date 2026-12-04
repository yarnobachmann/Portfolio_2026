/** Returns the link only when it is a same-site path or an http(s)/mailto URL. */
export function safeUrl(value?: string | null): string | undefined {
  const url = value?.trim()
  if (!url) return undefined
  // "//host" and "/\host" are protocol-relative in browsers, so they are not same-site paths.
  if (url.startsWith('/')) return /^\/[\/\\]/.test(url) ? undefined : url
  return /^(https?:\/\/|mailto:)/i.test(url) ? url : undefined
}
