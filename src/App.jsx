import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './layout.css'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#home">Skip to content</a>
      <Navbar />

      <main className="portfolio-container">
        <section id="home" tabIndex={-1} aria-labelledby="hero-title" className="py-12 sm:py-20">
          <p className="mb-4 text-xs font-bold tracking-widest text-rust uppercase">
            Full Stack Web Developer
          </p>
          <h1
            id="hero-title"
            className="max-w-[19ch] font-display text-[clamp(2rem,4vw,2.875rem)] leading-[1.12] font-semibold tracking-tight"
          >
            Hi, I’m Ahmed Atiq. I build web apps from the interface to the database.
          </h1>
          <p className="mt-5 max-w-[55ch] text-base text-muted sm:text-lg">
            I’m a Software Engineering student at International Islamic University
            Islamabad. I work with Python, FastAPI and SQL or NoSQL databases.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="portfolio-button primary" href="#projects">View projects</a>
            <a className="portfolio-button secondary" href="#contact">Contact me</a>
          </div>
        </section>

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
