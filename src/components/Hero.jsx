import { profile } from '../data/portfolio'
import './Hero.css'

export default function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="hero-title" className="portfolio-hero">
      <div className="hero-copy">
        <p className="mb-4 text-xs font-bold tracking-widest text-rust uppercase">
          {profile.role}
        </p>
        <h1
          id="hero-title"
          className="max-w-[19ch] font-display text-[clamp(2rem,4vw,2.875rem)] leading-[1.12] font-semibold tracking-tight"
        >
          {profile.headline}
        </h1>
        <p className="mt-5 max-w-[55ch] text-base text-muted sm:text-lg">
          {profile.introduction}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="portfolio-button primary" href="#projects">View projects</a>
          <a className="portfolio-button secondary" href="#contact">Contact me</a>
        </div>
      </div>

      <div className="hero-portrait">
        <img src={profile.portrait} alt={profile.name} fetchPriority="high" />
      </div>
    </section>
  )
}
