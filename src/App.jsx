import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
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

        <Education />

        <Skills />

        <Projects />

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
