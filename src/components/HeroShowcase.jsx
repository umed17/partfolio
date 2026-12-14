import site from '../data/site'
import { ArrowIcon } from './Icons'
import './HeroShowcase.css'

const showcaseProjects = [
  { folder: 'hero', file: '01-home.png', rotate: -12, offset: 0 },
  { folder: 'shohon', file: '01-home.png', rotate: -4, offset: 1 },
  { folder: 'lavash', file: '01-home.png', rotate: 8, offset: 2 },
]

function HeroShowcase({ worksLabel }) {
  return (
    <div className="hero-showcase">
      <div className="hero-phones" aria-hidden="true">
        {showcaseProjects.map((item) => {
          const src = `/images/${item.folder}/${item.file}`
          return (
            <div
              key={item.folder}
              className="hero-phone-mini"
              style={{
                '--rot': `${item.rotate}deg`,
                '--i': item.offset,
              }}
            >
              <img src={src} alt="" loading="lazy" />
            </div>
          )
        })}
      </div>
      <a className="hero-works-pill" href="#projects">
        <span>{worksLabel}</span>
        <strong>{site.projects.items.length}</strong>
        <ArrowIcon />
      </a>
    </div>
  )
}

export default HeroShowcase