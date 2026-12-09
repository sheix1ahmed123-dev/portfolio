import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './layout.css'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#home">Skip to content</a>
      <Navbar />

      <main className="portfolio-container">
        <Hero />

        <section id="education" tabIndex={-1} aria-labelledby="education-title" className="page-section">
          <h2 id="education-title" className="section-heading">Education</h2>
          <p className="mt-4 text-muted">
            BS Software Engineering · International Islamic University Islamabad · 2023–2027 (ongoing)
          </p>
        </section>

        <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="page-section">
          <h2 id="skills-title" className="section-heading">Skills</h2>
          <p className="mt-4 text-muted">Python, FastAPI, PostgreSQL, MongoDB and MySQL.</p>
        </section>

        <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="page-section">
          <h2 id="projects-title" className="section-heading">Projects</h2>
          <article className="mt-5 max-w-md rounded-lg border border-rule bg-card p-5">
            <h3 className="font-display text-xl font-semibold">ResumeMatch AI</h3>
            <p className="mt-2 text-muted">
              Compare a PDF resume with a job description to see matched skills,
              missing skills and an explainable score.
            </p>
            <div className="mt-3 flex gap-4 font-semibold text-rust underline underline-offset-4">
              <a href="https://github.com/sheix1ahmed123-dev/resumematch-ai">GitHub</a>
              <a href="https://resumematch-ai-production-2bf211d4.up.railway.app/">Live demo</a>
            </div>
          </article>
        </section>

        <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="page-section">
          <h2 id="contact-title" className="section-heading">Contact</h2>
          <a className="mt-4 inline-block text-rust underline underline-offset-4"
             href="https://github.com/sheix1ahmed123-dev">
            GitHub profile
          </a>
        </section>
      </main>

      <Footer />
    </>
  )
}
