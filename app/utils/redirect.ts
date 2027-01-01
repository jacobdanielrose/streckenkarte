export function isSafeLocalRedirect(value: unknown): value is string {
  if (
    typeof value !== 'string'
    || !value.startsWith('/')
    || value.startsWith('//')
    || value.includes('\\')
    || (() => {
      for (let i = 0; i < value.length; i++) {
        const code = value.charCodeAt(i)
        if (code <= 0x1f || code === 0x7f) {
          return true
        }
      }
      return false
    })()
  ) {
    return false
  }

  try {
    const origin = 'https://app.invalid'
    const parsed = new URL(value, origin)
    if (parsed.origin !== origin || parsed.pathname.startsWith('//')) {
      return false
    }

    // Normalize encoded path separators only for validation.
    const normalizedPath = parsed.pathname.replace(/%(?:2f|5c)/gi, '/')
    const normalized = new URL(normalizedPath, origin)
    return normalized.origin === origin
      && !normalized.pathname.startsWith('//')
  }
  catch {
    return false
  }
}

export function getSafeRedirect(redirect: unknown, fallback = '/'): string {
  return isSafeLocalRedirect(redirect)
    ? redirect
    : fallback
}
