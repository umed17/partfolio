import { useState } from 'react'
import { useDiscuss, useLanguage } from '../i18n/AppProviders'
import { ArrowIcon } from './Icons'
import Reveal from './Reveal'
import './Pricing.css'

function Pricing() {
  const { t } = useLanguage()
  const { openDiscuss } = useDiscuss()
  const [active, setActive] = useState(0)
  const tiers = t.pricingTiers

  return (
    <section id="pricing" className="section pricing" aria-labelledby="pricing-title">
      <div className="container">
        <Reveal className="pricing-card">
          <p className="section-kicker">{t.pricing.kicker}</p>
          <h2 id="pricing-title" className="section-title pricing-title">
            {t.pricing.title}
          </h2>
          <p className="pricing-hint">{t.pricing.hint}</p>

          <ul className="pricing-list">
            {tiers.map((tier, index) => {
              const isActive = active === index
              return (
                <li key={tier.id}>
                  <button
                    type="button"
                    className={`pricing-row ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActive(index)}
                    aria-expanded={isActive}
                  >
                    <span className="pricing-row__label">{tier.label}</span>
                    <span className="pricing-row__price">{tier.price}</span>
                  </button>
                  {isActive && tier.note ? (
                    <p className="pricing-note">{tier.note}</p>
                  ) : null}
                  {isActive ? (
                    <button
                      type="button"
                      className="btn btn-primary pricing-cta"
                      onClick={openDiscuss}
                    >
                      {tier.cta || t.pricingTiers[0].cta}
                      <ArrowIcon />
                    </button>
                  ) : null}
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default Pricing