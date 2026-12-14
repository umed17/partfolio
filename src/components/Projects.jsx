import site, { screenshotSrc } from '../data/site'
import { getProjectName } from '../i18n/translations'
import { useLanguage } from '../i18n/AppProviders'
import { ExternalIcon, GithubIcon } from './Icons'
import PhoneMockup from './PhoneMockup'
import Reveal from './Reveal'
import './Projects.css'

function ProjectMedia({ project, index, placeholder }) {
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
        <img src={image} alt="" />
      ) : (
        <div className="project-placeholder">
          <span>0{index + 1}</span>
          <strong>{placeholder}</strong>
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project, index, copy }) {
  return (
    <Reveal as="article" className="project-card">
      <ProjectMedia
        project={project}
        index={index}
        placeholder={copy.screenshotPlaceholder}
      />

      <div className="project-body">
        <p className="project-category">{copy.category}</p>
        <h3>{copy.name}</h3>
        <p className="project-desc">{copy.description}</p>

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
  const { locale, t } = useLanguage()
  const { projects } = site
  const copy = t.projects

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <Reveal className="section-intro">
          <p className="section-kicker">{copy.kicker}</p>
          <h2 id="projects-title" className="section-title">
            {copy.title}
          </h2>
          <p className="section-subtitle">{copy.subtitle}</p>
        </Reveal>

        <div className="project-list">
          {projects.items.map((project, index) => {
            const localized = copy.items[project.id]
            return (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                copy={{
                  ...localized,
                  name: getProjectName(project.id, locale),
                  screenshotPlaceholder: copy.screenshotPlaceholder,
                }}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects