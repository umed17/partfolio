import site, { screenshotSrc } from '../data/site'
import { ExternalIcon, GithubIcon } from './Icons'
import PhoneMockup from './PhoneMockup'
import Reveal from './Reveal'
import './Projects.css'

function ProjectMedia({ project, index }) {
  if (project.screenshots?.length) {
    return (
      <div className="project-media project-media--phone">
        <PhoneMockup
          shots={project.screenshots}
          folder={project.screenshotFolder ?? 'hero'}
          intervalMs={project.slideIntervalMs ?? 4500}
          size="card"
          shotFit={project.shotFit ?? 'contain'}
          screenTone={project.screenTone ?? 'cream'}
        />
      </div>
    )
  }

  const image = screenshotSrc(project.screenshot)

  return (
    <div className="project-media">
      {image ? (
        <img src={image} alt={`Скриншоти ${project.name}`} />
      ) : (
        <div className="project-placeholder">
          <span>0{index + 1}</span>
          <strong>{site.projects.screenshotPlaceholder}</strong>
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project, index }) {
  return (
    <Reveal as="article" className="project-card">
      <ProjectMedia project={project} index={index} />

      <div className="project-body">
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="project-desc">{project.description}</p>

        <ul className="tag-list">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {project.technologies?.length ? (
          <p className="project-tech">{project.technologies.join(' · ')}</p>
        ) : null}

        {(project.liveDemo || project.github) && (
          <div className="project-links">
            {project.liveDemo ? (
              <a
                className="btn btn-ghost"
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
                <ExternalIcon />
              </a>
            ) : null}
            {project.github ? (
              <a
                className="btn btn-ghost"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
                <GithubIcon />
              </a>
            ) : null}
          </div>
        )}
      </div>
    </Reveal>
  )
}

function Projects() {
  const { projects } = site

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <Reveal className="section-intro">
          <p className="section-kicker">Портфолио</p>
          <h2 id="projects-title" className="section-title">
            {projects.title}
          </h2>
          <p className="section-subtitle">{projects.subtitle}</p>
        </Reveal>

        <div className="project-list">
          {projects.items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects