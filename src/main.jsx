import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import site from './data/site'
import App from './App.jsx'
import './index.css'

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

document.documentElement.lang = site.meta.lang
document.title = site.meta.title

setMeta('name', 'description', site.meta.description)
setMeta('name', 'theme-color', '#f2eee9')
setMeta('property', 'og:title', site.meta.title)
setMeta('property', 'og:description', site.meta.description)
setMeta('property', 'og:type', 'website')
setMeta('property', 'og:locale', 'tg_TJ')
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