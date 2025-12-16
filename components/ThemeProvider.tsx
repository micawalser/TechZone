'use client'

import { useEffect } from 'react'
import { useThemeStore } from '@/store/themeStore'

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useThemeStore()

  useEffect(() => {
    // Apply theme on mount and when it changes
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  useEffect(() => {
    // Apply initial theme on mount
    const storedTheme = localStorage.getItem('theme-storage')
    if (storedTheme) {
      try {
        const parsed = JSON.parse(storedTheme)
        if (parsed.state?.theme === 'dark') {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
      } catch (e) {
        // Default to light if error
        document.documentElement.classList.remove('dark')
      }
    }
  }, [])

  return <>{children}</>
}

