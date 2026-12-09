import { profile } from '../data/portfolio'
import { useRef, useState } from 'react'

const links = [
  ['education', 'Education'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  function handleKeyDown(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current?.focus()
    }
  }

  return (
    <header className="portfolio-header">
      <nav
        className="portfolio-container portfolio-nav"
        aria-label="Main navigation"
        onKeyDown={handleKeyDown}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
        }}
      >
        <a className="nav-brand" href="#home" onClick={() => setOpen(false)}>
          {profile.name}
        </a>
        <button
          ref={toggle}
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="portfolio-links"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <ul id="portfolio-links" className="nav-links" data-open={open}>
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => {
                  setOpen(false)
                  document.getElementById(id)?.focus({ preventScroll: true })
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
