import site from '../data/site'
import { MailIcon, WhatsAppIcon } from './Icons'
import { useLanguage } from '../i18n/AppProviders'
import Reveal from './Reveal'
import './Contact.css'

function Contact() {
  const { t } = useLanguage()
  const { contact } = site
  const copy = t.contact

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact-card">
          <p className="section-kicker">{copy.kicker}</p>
          <h2 id="contact-title">{copy.title}</h2>
          <p>{copy.text}</p>

          <div className="contact-actions">
            {contact.whatsapp?.url ? (
              <a
                className="btn btn-primary"
                href={contact.whatsapp.url}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon />
                {copy.whatsapp}
              </a>
            ) : null}

            {contact.email ? (
              <a className="btn btn-ghost" href={`mailto:${contact.email}`}>
                <MailIcon />
                {contact.email}
              </a>
            ) : null}

            {contact.telegram ? (
              <a
                className="btn btn-ghost"
                href={contact.telegram}
                target="_blank"
                rel="noreferrer"
              >
                Telegram
              </a>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact