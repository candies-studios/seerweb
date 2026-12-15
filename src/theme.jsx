import { createContext, useCallback, useContext, useEffect, useState } from 'react'

// Light is the default; a visitor's choice is remembered in this browser.
const KEY = 'seerweb-theme'
const ThemeContext = createContext({ theme: 'light', toggle: () => {} })

const readSaved = () => {
  try { return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light' } catch { return 'light' }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readSaved)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#070615' : '#ffffff')
    try { localStorage.setItem(KEY, theme) } catch { /* storage unavailable: theme still applies for this visit */ }
  }, [theme])

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
