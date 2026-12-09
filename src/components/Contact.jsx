import ContactForm from './ContactForm'
import { contact } from '../data/portfolio'


export default function Contact() {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="page-section">
      <div className="grid items-start gap-7 md:grid-cols-2 md:gap-12">
        <div>
          <h2 id="contact-title" className="section-heading">Contact</h2>
          <p className="mt-4 max-w-sm text-muted">{contact.introduction}</p>
          <a
            href={contact.githubUrl}
            className="mt-5 inline-block font-semibold text-rust underline underline-offset-4"
          >
            GitHub
          </a>
        </div>

        <ContactForm />
      </div>
    </section>
  )
}
