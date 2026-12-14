import { useEffect, useState } from 'react'
import site from '../data/site'
import { useDiscuss, useLanguage } from '../i18n/AppProviders'
import { CloseIcon, MenuIcon } from './Icons'
import LanguageSwitcher from './LanguageSwitcher'
import './Header.css'

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { t } = useLanguage()
  const { openDiscuss } = useDiscuss()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  const close = () => setOpen(false)

  const handleDiscuss = () => {
    close()
    openDiscuss()
  }

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <div className="header-brand">
          <a className="logo" href="#top" onClick={close}>
            {site.profile.logoText}
          </a>
          <LanguageSwitcher />
        </div>

        <div className="header-end">
          <button
            type="button"
            className="btn btn-discuss"
            onClick={handleDiscuss}
          >
            {t.header.discuss}
          </button>

          <nav className="desktop-nav" aria-label="Main">
            {t.nav.map((item) => (
              <a key={item.id} className="nav-link" href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <button
            className="icon-btn menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.header.menuClose : t.header.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`mobile-nav ${open ? 'is-open' : ''}`}
        hidden={!open}
      >
        <nav className="mobile-nav-links" aria-label="Mobile">
          {t.nav.map((item) => (
            <a
              key={item.id}
              className="mobile-link"
              href={`#${item.id}`}
              onClick={close}
            >
              {item.label}
            </a>
          ))}
          <button type="button" className="mobile-link mobile-discuss" onClick={handleDiscuss}>
            {t.header.discuss}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header