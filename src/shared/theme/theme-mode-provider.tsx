import { PropsWithChildren, useCallback, useEffect, useMemo, useState } from 'react'

import { THEME_STORAGE_KEY, ThemeMode, ThemeModeContext } from './theme-mode-context'

const DARK_QUERY = '(prefers-color-scheme: dark)'

function readStoredMode(): ThemeMode | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)

    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function systemPrefersDark() {
  return typeof window !== 'undefined' && window.matchMedia(DARK_QUERY).matches
}

/**
 * Theme follows the OS setting until the visitor picks one with the toggle;
 * the explicit choice is remembered in localStorage.
 */
export function ThemeModeProvider({ children }: PropsWithChildren) {
  const [storedMode, setStoredMode] = useState<ThemeMode | null>(readStoredMode)
  const [prefersDark, setPrefersDark] = useState(systemPrefersDark)

  useEffect(() => {
    const query = window.matchMedia(DARK_QUERY)
    const onChange = (event: MediaQueryListEvent) => setPrefersDark(event.matches)

    query.addEventListener('change', onChange)

    return () => query.removeEventListener('change', onChange)
  }, [])

  const mode: ThemeMode = storedMode ?? (prefersDark ? 'dark' : 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = mode
  }, [mode])

  const toggle = useCallback(() => {
    const next: ThemeMode = mode === 'dark' ? 'light' : 'dark'

    setStoredMode(next)

    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts for this visit only
    }
  }, [mode])

  const value = useMemo(() => ({ mode, toggle }), [mode, toggle])

  return <ThemeModeContext.Provider value={value}>{children}</ThemeModeContext.Provider>
}
