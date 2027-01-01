import { useState } from 'react'
import { save } from '../lib/storage.js'

// index.html sets the first theme. This hook changes it.
export function useTheme() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    save('theme', next)
    setTheme(next)
  }

  return [theme, toggleTheme]
}
