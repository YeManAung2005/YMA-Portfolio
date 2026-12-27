import { useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

function linkFieldError(input, isInvalid) {
  const errorId = input.dataset.error
  if (!errorId) return
  const ids = (input.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId)
  if (isInvalid) ids.push(errorId)
  if (ids.length) {
    input.setAttribute('aria-describedby', ids.join(' '))
  } else {
    input.removeAttribute('aria-describedby')
  }
}

export function Contact({ profile }) {
  const { ref: sectionRef, isVisible } = useReveal()
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [feedback, setFeedback] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: '',
  })

  const updateFieldValidity = (input) => {
    if (!input || !input.checkValidity) return
    const valid = input.validity.valid
    input.classList.toggle('user-invalid-fallback', !valid)
    input.classList.toggle('user-valid-fallback', valid)
    input.setAttribute('aria-invalid', valid ? 'false' : 'true')
    linkFieldError(input, !valid)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (
      event.target.classList.contains('user-invalid-fallback') ||
      event.target.classList.contains('user-valid-fallback')
    ) {
      updateFieldValidity(event.target)
    }
  }

  const handleBlur = (event) => {
    if (event.target.value.trim().length > 0 || event.target.dataset.touched === 'true') {
      event.target.dataset.touched = 'true'
      updateFieldValidity(event.target)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = formRef.current
    if (!form) return

    // Honeypot check: silently succeed for bots without sending anything
    if (formData.botcheck) {
      setStatus('success')
      setFeedback('Thanks! Your message has been received.')
      return
    }

    // Validate all required controls and sync ARIA state after submit attempt
    const controls = Array.from(form.querySelectorAll('input[required], textarea[required]'))
    let firstInvalid = null
    for (const control of controls) {
      control.dataset.touched = 'true'
      updateFieldValidity(control)
      if (!control.validity.valid && !firstInvalid) {
        firstInvalid = control
      }
    }

    if (firstInvalid) {
      firstInvalid.focus()
      return
    }

    // If no Web3Forms key is configured yet, guide user cleanly to mailto fallback
    if (!WEB3FORMS_KEY) {
      setStatus('error')
      setFeedback(
        `Form endpoint isn't configured yet. Add VITE_WEB3FORMS_KEY to .env.local or email directly at ${profile.email}.`
      )
      return
    }

    setStatus('submitting')
    setFeedback('')

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          subject: `Portfolio Inquiry from ${formData.name.trim()}`,
          from_name: `${profile.monogram} Portfolio`,
        }),
      })

      const result = await response.json()
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send message right now.')
      }

      setStatus('success')
      setFeedback("Message sent! Thanks for reaching out — I'll get back to you soon.")
      setFormData({ name: '', email: '', message: '', botcheck: '' })

      for (const control of controls) {
        control.classList.remove('user-invalid-fallback', 'user-valid-fallback')
        control.setAttribute('aria-invalid', 'false')
        control.dataset.touched = ''
        linkFieldError(control, false)
      }
    } catch {
      setStatus('error')
      setFeedback(
        `Something went wrong sending your message. Please try again or email ${profile.email} directly.`
      )
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className={`reveal mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-16 sm:px-6 sm:py-24 lg:px-8 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            04 / Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl"
          >
            Let&apos;s build something together.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Have a project idea, collaboration, or role in mind? Send a message using the form or reach out directly.
          </p>

          <div className="mt-6 space-y-3 text-sm">
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2.5 font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                  <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                </span>
                {profile.email}
              </a>
            )}
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                  <Github className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                </span>
                github.com/YeManAung2005
              </a>
            )}
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                  <Linkedin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                </span>
                linkedin.com/in/yemanaung
              </a>
            )}
          </div>
        </div>

        <form
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-3"
        >
          {/* Honeypot anti-spam field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="botcheck">Do not fill this out</label>
            <input
              id="botcheck"
              type="text"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              value={formData.botcheck}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-[var(--text)]"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                data-error="name-error"
                aria-invalid="false"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className="mt-1.5 block w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]"
              />
              <p id="name-error" className="field-error">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Please enter your name (at least 2 characters).</span>
              </p>
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-[var(--text)]"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                data-error="email-error"
                aria-invalid="false"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className="mt-1.5 block w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]"
              />
              <p id="email-error" className="field-error">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Enter a valid email address (e.g. you@example.com).</span>
              </p>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[var(--text)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={10}
                data-error="message-error"
                aria-invalid="false"
                placeholder="Tell me a little about your project or question..."
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                className="mt-1.5 block w-full resize-y rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]"
              />
              <p id="message-error" className="field-error">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Please enter a message of at least 10 characters.</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              <p className="text-xs text-[var(--text-muted)]">
                Protected by honeypot spam filtering.
              </p>
            </div>

            <div aria-live="polite" className="min-h-[1.5rem]">
              {status === 'success' && (
                <p
                  className="flex items-start gap-2 rounded-lg border border-emerald-500/30 p-3 text-sm"
                  style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success)' }}
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}

              {status === 'error' && (
                <p
                  className="flex items-start gap-2 rounded-lg border border-red-500/30 p-3 text-sm"
                  style={{ backgroundColor: 'var(--danger-bg)', color: 'var(--danger)' }}
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
