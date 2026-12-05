import site from '../data/site'
import './Marquee.css'

function Marquee() {
  const items = site.marquee?.items ?? []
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