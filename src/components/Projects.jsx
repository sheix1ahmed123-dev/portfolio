import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="page-section">
      <h2 id="projects-title" className="section-heading">Projects</h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-rule bg-card"
          >
            <img
              src={project.screenshot}
              alt={project.screenshotAlt}
              loading="lazy"
              className="aspect-[16/10] w-full border-b border-rule bg-rule object-contain"
            />

            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-xl font-semibold">{project.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
              <p className="mt-5 text-sm">{project.technologies.join(' · ')}</p>

              <div className="mt-auto flex gap-5 pt-3 text-sm font-semibold text-rust underline underline-offset-4">
                <a href={project.githubUrl} aria-label={`${project.name} on GitHub`}>
                  GitHub
                </a>
                <a href={project.liveUrl} aria-label={`${project.name} live demo`}>
                  Live demo
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

