import { useLanguage } from '../i18n/AppProviders'
import Reveal from './Reveal'
import './About.css'

function About() {
  const { t } = useLanguage()
  const { about } = t

  return (
      <section id="about" className="section about" aria-labelledby="about-title">
        <div className="container about-stack">
          <Reveal className="about-photo about-photo--top">
            <img
              src="/images/about/workspace.jpg"
              alt=""
              width={600}
              height={720}
              loading="lazy"
            />
          </Reveal>

          <Reveal className="about-copy">
            <p className="section-kicker">{about.kicker}</p>
            <p className="about-caption">{about.caption}</p>
            <h2 id="about-title" className="about-headline">
              {about.text}
            </h2>
            <p className="about-tagline">{about.title}</p>

            <h3 className="skills-title">{about.skillsTitle}</h3>
            <ul className="skills">
              {about.skills.map((skill) => (
                <li key={skill} className="skill-chip">
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="about-photo about-photo--bottom">
            <img
              src="/images/about/portrait.jpg"
              alt=""
              width={400}
              height={480}
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>
  )
}

export default About