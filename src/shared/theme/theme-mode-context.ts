import { createContext } from 'react'

export type ThemeMode = 'light' | 'dark'

export interface IThemeModeContext {
  mode: ThemeMode
  toggle: () => void
}

export const ThemeModeContext = createContext<IThemeModeContext>({
  mode: 'light',
  toggle: () => undefined,
})

// Must match the inline script in index.html that sets the theme before first paint
export const THEME_STORAGE_KEY = 'cv-theme'
