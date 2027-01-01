import { useLayoutEffect, useState } from 'react'
import { load, save } from '../lib/storage.js'

function firstLanguage() {
  return load('language') ?? (navigator.language.startsWith('ar') ? 'ar' : 'en')
}

export function useLanguage() {
  const [language, setLanguage] = useState(firstLanguage)

  // Setting dir on <html> flips the whole layout for Arabic.
  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  function toggleLanguage() {
    const next = language === 'ar' ? 'en' : 'ar'
    save('language', next)
    setLanguage(next)
  }

  return [language, toggleLanguage]
}
