import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material'
import { PropsWithChildren } from 'react'

import { ThemeModeProvider } from '@shared/theme'

// Colors live in CSS variables (app/styles/global.css); MUI only inherits the font
const muiTheme = createTheme({
  typography: {
    fontFamily: 'inherit',
  },
})

export function ThemeProvider({ children }: PropsWithChildren) {
  return (
    <ThemeModeProvider>
      <MuiThemeProvider theme={muiTheme}>{children}</MuiThemeProvider>
    </ThemeModeProvider>
  )
}
