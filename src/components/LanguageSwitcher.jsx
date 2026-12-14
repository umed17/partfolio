import { useEffect, useId, useRef, useState } from 'react'
import { LOCALE_LABELS, LOCALES } from '../i18n/translations'
import { useLanguage } from '../i18n/AppProviders'
import './LanguageSwitcher.css'

function LanguageSwitcher({ className = '' }) {
  const { locale, setLocale } = useLanguage()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const pick = (code) => {
    setLocale(code)
    setOpen(false)
  }

  return (
    <div
      ref={rootRef}
      className={`lang-dropdown ${className} ${open ? 'is-open' : ''}`}
    >
      <button
        type="button"
        className="lang-dropdown__trigger"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{LOCALE_LABELS[locale]}</span>
        <svg
          className="lang-dropdown__chevron"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          aria-hidden="true"
        >
          <path
            d="M2.5 4.5 6 8l3.5-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
      {open ? (
        <ul id={listId} className="lang-dropdown__menu" role="listbox">
          {LOCALES.map((code) => (
            <li key={code} role="option" aria-selected={locale === code}>
              <button
                type="button"
                className={locale === code ? 'is-active' : ''}
                onClick={() => pick(code)}
              >
                {LOCALE_LABELS[code]}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export default LanguageSwitcher