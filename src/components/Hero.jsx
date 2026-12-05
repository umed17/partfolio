import site from '../data/site'
import { ArrowIcon } from './Icons'
import PhoneMockup from './PhoneMockup'
import Reveal from './Reveal'
import './Hero.css'

function Hero() {
  const { hero } = site

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <p className="section-kicker">{hero.eyebrow}</p>
          <h1 id="hero-title">{hero.title}</h1>
          <p className="hero-subtitle">{hero.subtitle}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <ArrowIcon />
            </a>
            <a className="btn btn-ghost" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </a>
          </div>
        </Reveal>

        <Reveal className="hero-panel" aria-hidden="true">
          <PhoneMockup
            shots={hero.phoneScreenshots}
            folder="hero"
            intervalMs={hero.phoneSlideIntervalMs}
            size="hero"
            shotFit="contain"
            screenTone="cream"
          />
        </Reveal>
      </div>
    </section>
  )
}

export default Hero