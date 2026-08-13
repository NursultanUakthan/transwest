import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { LANGS } from './content'

const STORAGE_KEY = 'tw-lang'
const LanguageContext = createContext(null)

function detect() {
  if (typeof window === 'undefined') return 'mn'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored && LANGS.some((l) => l.code === stored)) return stored
  } catch {
    /* storage may be unavailable */
  }
  const nav = (window.navigator.language || '').toLowerCase()
  return nav.startsWith('en') ? 'en' : 'mn'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detect)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  /** Resolve a { mn, en } object (or plain value) for the active language. */
  const t = useCallback(
    (value) => {
      if (value == null) return ''
      if (typeof value === 'string' || typeof value === 'number') return value
      if (Array.isArray(value)) return value
      return value[lang] ?? value.en ?? value.mn ?? ''
    },
    [lang]
  )

  const value = useMemo(() => ({ lang, setLang, t, langs: LANGS }), [lang, t])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}
