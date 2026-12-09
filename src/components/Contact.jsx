import { contact } from '../data/portfolio'

const fieldStyle =
  'mt-1.5 block w-full rounded-md border border-rule bg-white px-3 py-2 text-base text-ink'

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

        <form
          aria-label="Contact Ahmed Atiq"
          aria-describedby="contact-preview-note"
          className="space-y-4 rounded-lg border border-rule bg-card p-5 sm:p-6"
          onSubmit={(event) => event.preventDefault()}
        >
          <div>
            <label htmlFor="contact-name" className="text-sm font-semibold">Name</label>
            <input id="contact-name" name="name" autoComplete="name" required className={fieldStyle} />
          </div>
          <div>
            <label htmlFor="contact-email" className="text-sm font-semibold">Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required className={fieldStyle} />
          </div>
          <div>
            <label htmlFor="contact-message" className="text-sm font-semibold">Message</label>
            <textarea id="contact-message" name="message" rows={4} required className={`${fieldStyle} resize-y`} />
          </div>
          <button
            type="submit"
            disabled
            className="min-h-11 cursor-not-allowed rounded-full bg-rust px-5 py-2 text-sm font-semibold text-white"
          >
            Send message
          </button>
          <p id="contact-preview-note" className="text-sm text-muted">
            Form preview only. Message delivery is not connected yet.
          </p>
        </form>
      </div>
    </section>
  )
}
