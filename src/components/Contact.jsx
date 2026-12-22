import { useState } from 'react'
import { Mail, Send } from 'lucide-react'
import Reveal from './Reveal'
import Magnetic from './Magnetic'
import Socials from './Socials'
import { container, section, grad, badge, btnPrimary, btnGhost, btnRow } from '../lib/ui'

const fields = [
  ['name', 'Full Name', 'text'],
  ['email', 'Email Address', 'email'],
  ['subject', 'Subject', 'text']
]

const empty = {
  name: '',
  email: '',
  subject: '',
  message: ''
}

const EMAIL = 'mengchantrakboth@gmail.com'

const field =
  'w-full resize-y rounded-[14px] border border-line bg-input px-4 py-[13px] font-body text-base transition-[border-color,box-shadow,background] duration-200 placeholder:text-placeholder focus:border-accent focus:bg-input-focus focus:shadow-[0_0_0_3px_rgba(139,147,255,0.18)] focus:outline-none aria-[invalid=true]:border-red-400'

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const change = (e) => {
    setSent(false)
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const submit = (e) => {
    e.preventDefault()

    const err = {}

    if (!form.name.trim()) {
      err.name = 'Please enter your name.'
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      err.email = 'Please enter a valid email address.'
    }

    if (!form.subject.trim()) {
      err.subject = 'Please enter a subject.'
    }

    if (form.message.trim().length < 10) {
      err.message = 'Message must contain at least 10 characters.'
    }

    setErrors(err)

    if (Object.keys(err).length) return

    // Frontend demo: opens the visitor's default email application.
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`

    window.location.href = mailto

    setSent(true)
    setForm(empty)
  }

  return (
    <section
      id="contact"
      className={`${section} relative overflow-hidden bg-[linear-gradient(to_bottom,transparent,var(--contact-wash)_140px,var(--contact-wash)_calc(100%-100px),transparent)]`}
    >
      <span className="pointer-events-none absolute right-[-70px] top-[60px] h-[280px] w-[280px] animate-[floatDiagonal_11s_ease-in-out_infinite] rounded-full bg-[rgba(139,147,255,0.1)] blur-[30px]" />
      <span className="pointer-events-none absolute bottom-20 left-[4%] h-[120px] w-[120px] animate-[floatDiagonal_13s_ease-in-out_-5s_infinite] rounded-full border-2 border-[rgba(94,234,212,0.28)]" />

      <div className={`${container} relative grid items-center gap-14 max-[960px]:grid-cols-1 max-[960px]:gap-12 max-[760px]:gap-9 min-[961px]:grid-cols-[1.05fr_0.95fr]`}>
        {/* Contact information */}
        <Reveal>
          <span className={badge}>GET IN TOUCH</span>

          <h2 className="mb-0 mt-[18px] font-heading text-[clamp(1.7rem,3.6vw,2.4rem)] font-bold leading-[1.2] tracking-[-0.035em] max-[760px]:text-[clamp(1.6rem,6.5vw,2.1rem)]">
            HAVE A PROJECT IN MIND?
            <span className={`${grad} block`}>
              LET'S BUILD SOMETHING GREAT TOGETHER.
            </span>
          </h2>

          <p className="mb-6 mt-3.5 max-w-[560px] font-body text-[1.02rem] leading-[1.85] text-muted max-[760px]:text-[0.95rem]">
            I'm always interested in connecting with developers,
            collaborating on projects, and exploring new opportunities
            to grow as a web developer.
          </p>

          <a
            className="mt-[18px] inline-flex items-center gap-3 font-mono text-[0.95rem] font-medium text-accent transition-colors duration-200 hover:text-accent-2 max-[760px]:text-[0.82rem]"
            href={`mailto:${EMAIL}`}
          >
            <Mail size={18} className="shrink-0" />
            {EMAIL}
          </a>

          <Socials />

          <div className={btnRow}>
            <Magnetic>
              <a href={`mailto:${EMAIL}`} className={btnPrimary}>
                CONTACT ME
              </a>
            </Magnetic>

            <Magnetic>
              <a href="#portfolio" className={btnGhost}>
                VIEW MY WORK
              </a>
            </Magnetic>
          </div>
        </Reveal>

        {/* Contact form */}
        <Reveal delay={0.15}>
          <form
            className="grid gap-[18px] rounded-card border border-line bg-glass p-8 text-inherit shadow-soft backdrop-blur-[18px] max-[760px]:p-[22px] max-[400px]:p-[18px]"
            onSubmit={submit}
            noValidate
          >
            {fields.map(([name, label, type]) => (
              <label key={name} className="grid gap-2 font-mono text-[0.8rem] font-medium tracking-[0.05em] text-muted">
                {label}

                <input
                  name={name}
                  type={type}
                  value={form[name]}
                  onChange={change}
                  placeholder={`Enter your ${label.toLowerCase()}`}
                  aria-invalid={!!errors[name]}
                  className={field}
                />

                {errors[name] && (
                  <small className="text-[0.8rem] text-red-400" role="alert">{errors[name]}</small>
                )}
              </label>
            ))}

            <label className="grid gap-2 font-mono text-[0.8rem] font-medium tracking-[0.05em] text-muted">
              Message

              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={change}
                placeholder="Tell me about your project or opportunity..."
                aria-invalid={!!errors.message}
                className={field}
              />

              {errors.message && (
                <small className="text-[0.8rem] text-red-400" role="alert">{errors.message}</small>
              )}
            </label>

            <button className={`${btnPrimary} justify-center`} type="submit">
              <Send size={16} />
              SEND MESSAGE
            </button>

            {sent && (
              <p className="font-body text-base text-accent-2" role="status">
                Your email application should open with your message prepared.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
