import site from '../data/site'
import Reveal from './Reveal'
import './About.css'

function About() {
  const { about } = site

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about-grid">
        <Reveal>
          <p className="section-kicker">Дар бораи ман</p>
          <h2 id="about-title" className="section-title">
            {about.title}
          </h2>
          <p className="about-text">{about.text}</p>
        </Reveal>

        <Reveal>
          <h3 className="skills-title">{about.skillsTitle}</h3>
          <ul className="skills">
            {about.skills.map((skill) => (
              <li key={skill} className="skill-chip">
                {skill}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default About
