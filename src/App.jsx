import Contact from './components/Contact'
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

        <Contact />
      </main>

      <Footer />
    </>
  )
}
