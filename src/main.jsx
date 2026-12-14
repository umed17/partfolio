import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import site from './data/site'
import { translations } from './i18n/translations'
import App from './App.jsx'
import './index.css'

function readLocale() {
  try {
    const saved = localStorage.getItem('portfolio-locale')
    if (saved && translations[saved]) return saved
  } catch {
    /* ignore */
  }
  return site.meta.defaultLocale ?? 'tg'
}

function setMeta(attr, name, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

const initial = translations[readLocale()]

document.documentElement.lang = readLocale() === 'en' ? 'en' : readLocale()
document.title = initial.meta.title

setMeta('name', 'description', initial.meta.description)
setMeta('name', 'theme-color', '#f2eee9')
setMeta('property', 'og:title', initial.meta.title)
setMeta('property', 'og:description', initial.meta.description)
setMeta('property', 'og:type', 'website')
setMeta('name', 'twitter:card', 'summary_large_image')

if (site.meta.ogImage) {
  const image = site.meta.siteUrl
    ? `${site.meta.siteUrl.replace(/\/$/, '')}${site.meta.ogImage}`
    : site.meta.ogImage
  setMeta('property', 'og:image', image)
  setMeta('name', 'twitter:image', image)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)