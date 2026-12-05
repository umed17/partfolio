import { useEffect, useState } from 'react'
import site from '../data/site'
import { CloseIcon, MenuIcon } from './Icons'
import './Header.css'

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { header, contact } = site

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

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a className="logo" href="#top" onClick={close}>
          {site.profile.logoText}
        </a>

        <div className="header-end">
          <div className="header-meta">
            {header?.location ? (
              <span className="header-meta__line">{header.location}</span>
            ) : null}
            {header?.availability ? (
              <span className="header-meta__line header-meta__status">
                <span className="status-dot" aria-hidden="true" />
                {header.availability}
              </span>
            ) : null}
            {contact.whatsapp?.url ? (
              <a className="header-meta__link" href={contact.whatsapp.url}>
                WhatsApp
              </a>
            ) : null}
          </div>

          <nav className="desktop-nav" aria-label="Асосии сайт">
            {site.nav.map((item) => (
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
            aria-label={open ? 'Пӯшидани меню' : 'Кушодани меню'}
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
        <nav className="mobile-nav-links" aria-label="Менюи мобилӣ">
          {site.nav.map((item) => (
            <a
              key={item.id}
              className="mobile-link"
              href={`#${item.id}`}
              onClick={close}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header