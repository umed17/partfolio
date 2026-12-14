import { useDiscuss, useLanguage } from '../i18n/AppProviders'
import site from '../data/site'
import { ArrowIcon } from './Icons'
import HeroShowcase from './HeroShowcase'
import PhoneMockup from './PhoneMockup'
import Reveal from './Reveal'
import './Hero.css'

function Hero() {
  const { t } = useLanguage()
  const { openDiscuss } = useDiscuss()
  const hero = t.hero
  const { phoneScreenshots, phoneSlideIntervalMs } = site.hero

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <p className="section-kicker">{hero.eyebrow}</p>
          <h1 id="hero-title">{hero.title}</h1>
          <p className="hero-subtitle">{hero.subtitle}</p>

          <HeroShowcase worksLabel={hero.worksLink} />

          <div className="hero-profile">
            <img
              className="hero-profile__avatar"
              src="/images/about/portrait.jpg"
              alt=""
              width={48}
              height={48}
              loading="lazy"
            />
            <div>
              <p className="hero-profile__name">{t.about.caption}</p>
              <p className="hero-profile__meta">
                {t.header.availability} · {t.header.location}
              </p>
            </div>
          </div>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              {hero.primaryCta}
              <ArrowIcon />
            </a>
            <button type="button" className="btn btn-ghost" onClick={openDiscuss}>
              {hero.secondaryCta}
            </button>
          </div>
        </Reveal>

        <Reveal className="hero-panel" aria-hidden="true">
          <PhoneMockup
            shots={phoneScreenshots}
            folder="hero"
            intervalMs={phoneSlideIntervalMs}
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