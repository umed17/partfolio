import site from '../data/site'
import { useDiscuss, useLanguage } from '../i18n/AppProviders'
import { getProjectName } from '../i18n/translations'
import Reveal from './Reveal'
import './PortfolioNote.css'

function PortfolioNote() {
  const { locale, t } = useLanguage()
  const { openDiscuss } = useDiscuss()
  const note = t.portfolioNote
  const names = site.projects.items.map((p) => getProjectName(p.id, locale))

  return (
    <section
      className="section portfolio-note"
      aria-labelledby="portfolio-note-title"
    >
      <div className="container">
        <Reveal className="portfolio-note-card">
          <p className="section-kicker">{note.kicker}</p>
          <h2 id="portfolio-note-title" className="section-title">
            {note.title}
          </h2>
          <p className="portfolio-note-lead">{note.lead}</p>

          <ul className="portfolio-note-projects">
            {names.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>

          <div className="portfolio-note-copy">
            {note.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <button type="button" className="btn btn-primary portfolio-note-cta" onClick={openDiscuss}>
            {note.cta}
          </button>
        </Reveal>
      </div>
    </section>
  )
}

export default PortfolioNote