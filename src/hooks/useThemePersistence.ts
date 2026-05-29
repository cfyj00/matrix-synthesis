'use client'
import { useEffect } from 'react'
import { useMatrixStore } from '@/store/useMatrixStore'

const STORAGE_KEY = 'ms-theme'

export function useThemePersistence() {
  const { theme, setTheme } = useMatrixStore()

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setTheme(JSON.parse(stored))
    } catch {}
  }, [])

  // Persist on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(theme))
    } catch {}
  }, [theme])
}
