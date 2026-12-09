import { skills } from '../data/portfolio'

export default function Skills() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-title"
      className="page-section"
    >
      <h2 id="skills-title" className="section-heading">Skills</h2>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {skills.groups.map(({ title, items }) => (
          <div key={title} className="rounded-lg border border-rule bg-card p-5">
            <h3 className="font-display text-lg font-semibold">{title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {items.map((item) => (
                <li key={item} className="rounded bg-rule px-2.5 py-1 text-sm text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-4 text-sm text-muted">{skills.additional}</p>
    </section>
  )
}
