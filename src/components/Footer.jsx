import site from '../data/site'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import './Footer.css'

function Footer() {
  const { profile, contact } = site

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {profile.displayName}
          <span> · {profile.role}</span>
        </p>
        <div className="footer-links">
          {contact.whatsapp?.url ? (
            <a
              href={contact.whatsapp.url}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          ) : null}
          {contact.instagram?.url ? (
            <a
              href={contact.instagram.url}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              <InstagramIcon />
              {contact.instagram.handle}
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  )
}

export default Footer