import portrait from '../assets/ahmed-atiq.png'
import './Hero.css'

export default function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="hero-title" className="portfolio-hero">
      <div className="hero-copy">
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
      </div>

      <div className="hero-portrait">
        <img src={portrait} alt="Ahmed Atiq" fetchPriority="high" />
      </div>
    </section>
  )
}
