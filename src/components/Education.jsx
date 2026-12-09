import { education } from '../data/portfolio'

export default function Education() {
  return (
    <section
      id="education"
      tabIndex={-1}
      aria-labelledby="education-title"
      className="page-section"
    >
      <h2 id="education-title" className="section-heading">Education</h2>

      <ul className="mt-6 divide-y divide-rule border-y border-rule">
        {education.map(({ years, qualification, institution, status }) => (
          <li
            key={qualification}
            className="grid gap-1 py-4 sm:grid-cols-[minmax(8rem,18%)_1fr] sm:gap-5 sm:py-5"
          >
            <p className="text-sm text-muted tabular-nums">{years}</p>
            <div>
              <h3 className="font-sans text-base font-semibold text-ink">
                {qualification}
                {status && <span className="ml-2 text-sm font-normal text-muted">({status})</span>}
              </h3>
              <p className="mt-0.5 text-sm text-muted sm:text-base">{institution}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
