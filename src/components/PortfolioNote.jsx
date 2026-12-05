import site from '../data/site'
import Reveal from './Reveal'
import './PortfolioNote.css'

function PortfolioNote() {
  const note = site.portfolioNote
  if (!note) return null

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
            {note.projectNames.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>

          <div className="portfolio-note-copy">
            {note.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {note.cta?.href ? (
            <a className="btn btn-primary portfolio-note-cta" href={note.cta.href}>
              {note.cta.label}
            </a>
          ) : null}
        </Reveal>
      </div>
    </section>
  )
}

export default PortfolioNote