import { useRef, useState } from 'react'

const fieldStyle =
  'mt-1.5 block w-full rounded-md border border-rule bg-white px-3 py-2 text-base text-ink'

const localPreview =
  import.meta.env.DEV ||
  ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)

export default function ContactForm() {
  const pending = useRef(false)
  const [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    if (pending.current) return

    const form = event.currentTarget
    const fields = form.elements
    const data = new FormData(form)

    for (const key of ['name', 'email', 'message']) {
      const value = String(data.get(key) ?? '').trim()
      if (!value) {
        fields.namedItem(key).setCustomValidity('Please complete this field.')
        fields.namedItem(key).reportValidity()
        return
      }
      data.set(key, value)
    }

    if (localPreview) {
      setFeedback('Local check passed. Your message was not sent.')
      return
    }

    pending.current = true
    setBusy(true)
    setFeedback('Sending your message…')

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      })

      if (!response.ok) throw new Error('Submission failed')

      form.reset()
      setFeedback('Thank you. Your message was submitted.')
    } catch {
      setFeedback('Could not send your message. Please check your connection and try again.')
    } finally {
      pending.current = false
      setBusy(false)
    }
  }

  function handleInput(event) {
    event.target.setCustomValidity('')
    setFeedback('')
  }

  return (
    <form
      name="contact"
      method="POST"
      aria-label="Contact Ahmed Atiq"
      aria-busy={busy}
      className="rounded-lg border border-rule bg-card p-5 sm:p-6"
      onSubmit={handleSubmit}
      onInput={handleInput}
    >
      <input type="hidden" name="form-name" value="contact" />
      <div hidden>
        <label>
          Leave this field empty
          <input name="bot-field" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset disabled={busy} className="min-w-0 space-y-4">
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
          className="min-h-11 cursor-pointer rounded-full bg-rust px-5 py-2 text-sm font-semibold text-white disabled:cursor-wait disabled:opacity-70"
        >
          {busy ? 'Sending…' : 'Send message'}
        </button>
      </fieldset>

      <p role="status" aria-live="polite" className={feedback ? 'mt-3 text-sm text-muted' : ''}>
        {feedback}
      </p>
    </form>
  )
}
