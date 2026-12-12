import { useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'emiflow-theme'

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  const hasManualTheme = useRef(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0c1422' : '#2457a3')
  }, [theme])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)')
    const followSystem = event => {
      if (hasManualTheme.current) return
      try { if (localStorage.getItem(STORAGE_KEY)) return } catch { /* Follow the system when storage is unavailable. */ }
      setTheme(event.matches ? 'dark' : 'light')
    }
    preference.addEventListener('change', followSystem)
    return () => preference.removeEventListener('change', followSystem)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    hasManualTheme.current = true
    setTheme(next)
    try { localStorage.setItem(STORAGE_KEY, next) } catch { /* The theme still works for this visit. */ }
  }

  return { theme, toggleTheme }
}
