import { useLanguage } from '../i18n/AppProviders'
import './Marquee.css'

function Marquee() {
  const { t } = useLanguage()
  const items = t.marquee ?? []
  if (items.length === 0) return null

  const line = items.join(' * ')

  return (
    <div className="site-marquee" aria-hidden="true">
      <div className="site-marquee__track">
        <span>{line} * </span>
        <span>{line} * </span>
      </div>
    </div>
  )
}

export default Marquee