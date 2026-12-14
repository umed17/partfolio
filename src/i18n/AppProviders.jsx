import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import site from '../data/site'
import {
  LOCALE_HTML,
  LOCALES,
  translations,
} from './translations'

const STORAGE_KEY = 'portfolio-locale'

const LanguageContext = createContext(null)
const DiscussContext = createContext(null)

function readStoredLocale() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && LOCALES.includes(saved)) return saved
  } catch {
    /* ignore */
  }
  return site.meta.defaultLocale ?? 'tg'
}

export function AppProviders({ children }) {
  const [locale, setLocaleState] = useState(readStoredLocale)
  const [discussOpen, setDiscussOpen] = useState(false)

  const setLocale = useCallback((next) => {
    if (!LOCALES.includes(next)) return
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  const t = translations[locale]

  useEffect(() => {
    document.documentElement.lang = LOCALE_HTML[locale]
    document.title = t.meta.title
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', t.meta.description)
  }, [locale, t.meta.description, t.meta.title])

  const langValue = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  )

  const openDiscuss = useCallback(() => setDiscussOpen(true), [])
  const closeDiscuss = useCallback(() => setDiscussOpen(false), [])

  const discussValue = useMemo(
    () => ({ open: discussOpen, openDiscuss, closeDiscuss }),
    [discussOpen, openDiscuss, closeDiscuss],
  )

  return (
    <LanguageContext.Provider value={langValue}>
      <DiscussContext.Provider value={discussValue}>
        {children}
      </DiscussContext.Provider>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within AppProviders')
  return ctx
}

export function useDiscuss() {
  const ctx = useContext(DiscussContext)
  if (!ctx) throw new Error('useDiscuss must be used within AppProviders')
  return ctx
}