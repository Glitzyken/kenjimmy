export const SITE_URL = 'https://kenjimmy.xyz'

/**
 * Normalizes a page path or same-origin URL to a canonical https://kenjimmy.xyz/.../ URL
 * with a consistent trailing slash (matching live Netlify redirects) and no query/hash.
 */
export function toCanonicalUrl(pathOrUrl: string): string {
  const raw = pathOrUrl.trim()
  let pathname = raw

  if (/^https?:\/\//i.test(raw)) {
    const parsed = new URL(raw)
    const siteOrigin = new URL(SITE_URL).origin
    if (parsed.origin !== siteOrigin) {
      return parsed.toString()
    }
    pathname = parsed.pathname
  }
  else {
    const queryIndex = pathname.indexOf('?')
    if (queryIndex !== -1) pathname = pathname.slice(0, queryIndex)
    const hashIndex = pathname.indexOf('#')
    if (hashIndex !== -1) pathname = pathname.slice(0, hashIndex)
  }

  pathname = `/${pathname}`.replace(/\/+/g, '/')
  if (!pathname.endsWith('/')) {
    pathname = `${pathname}/`
  }

  return `${SITE_URL}${pathname}`
}

/**
 * Resolves a static asset or feed URL to an absolute URL without adding a trailing slash.
 */
export function toAssetUrl(pathOrUrl: string): string {
  const raw = pathOrUrl.trim()
  if (/^https?:\/\//i.test(raw)) {
    return raw
  }
  const normalizedPath = `/${raw}`.replace(/\/+/g, '/')
  return `${SITE_URL}${normalizedPath}`
}
