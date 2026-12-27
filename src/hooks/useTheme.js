import { useEffect, useState } from 'react'

const STORAGE_KEY = 'color-scheme'

function getSystemScheme() {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getStoredOverride() {
  try {
    const val = localStorage.getItem(STORAGE_KEY)
    return val === 'light' || val === 'dark' ? val : null
  } catch {
    return null
  }
}

function applyMetaScheme(override) {
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.content = override ?? 'light dark'
  }
}

/**
 * Two-state theme toggle following Modern Web Guidance:
 * - No stored override => follows OS preference (`light dark`).
 * - Clicking toggles to the opposite of the currently rendered scheme.
 * - If the target matches the current OS preference, removes the stored override
 *   so automatic OS day/night switching resumes.
 */
export function useTheme() {
  const [override, setOverride] = useState(() => getStoredOverride())
  const [systemScheme, setSystemScheme] = useState(() => getSystemScheme())

  const resolvedTheme = override ?? systemScheme

  useEffect(() => {
    applyMetaScheme(override)
  }, [override])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onSystemChange = (event) => setSystemScheme(event.matches ? 'dark' : 'light')
    mq.addEventListener('change', onSystemChange)

    const onStorage = (event) => {
      if (event.key === STORAGE_KEY) {
        const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null
        setOverride(next)
        applyMetaScheme(next)
      }
    }
    window.addEventListener('storage', onStorage)

    return () => {
      mq.removeEventListener('change', onSystemChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const toggleTheme = () => {
    const current = override ?? getSystemScheme()
    const target = current === 'dark' ? 'light' : 'dark'
    const osScheme = getSystemScheme()

    if (target === osScheme) {
      setOverride(null)
      try {
        localStorage.removeItem(STORAGE_KEY)
      } catch {
        // Ignore storage errors (private browsing / blocked storage).
      }
      applyMetaScheme(null)
    } else {
      setOverride(target)
      try {
        localStorage.setItem(STORAGE_KEY, target)
      } catch {
        // Still applied via meta tag even if storage is unavailable.
      }
      applyMetaScheme(target)
    }
  }

  return { resolvedTheme, toggleTheme }
}
