import { useEffect, useState } from 'react'
import site from '../data/site'
import { useDiscuss, useLanguage } from '../i18n/AppProviders'
import { CloseIcon } from './Icons'
import './DiscussModal.css'

const TOTAL = 5

function labelForOption(step, value, form) {
  if (step.type === 'single') {
    return step.options.find((o) => o.value === value)?.label ?? value
  }
  if (step.type === 'contact') {
    return step.channels.find((c) => c.value === form.channel)?.label ?? form.channel
  }
  return value
}

function buildWhatsAppMessage(form, steps, locale) {
  const lines = ['📩 Заявка с портфолио umed.aripovv', `Язык: ${locale.toUpperCase()}`]
  steps.forEach((step) => {
    if (step.type === 'textarea') {
      if (form.details?.trim()) lines.push(`${step.label}: ${form.details.trim()}`)
      return
    }
    if (step.type === 'single') {
      const val = form[step.field]
      if (val) lines.push(`${step.title}: ${labelForOption(step, val, form)}`)
      return
    }
    if (step.type === 'contact') {
      if (form.name?.trim()) lines.push(`Имя: ${form.name.trim()}`)
      if (form.channel) {
        lines.push(`Канал: ${labelForOption(step, form.channel, form)}`)
      }
      if (form.contactHandle?.trim()) {
        lines.push(`Контакт: ${form.contactHandle.trim()}`)
      }
    }
  })
  return lines.join('\n')
}

function DiscussModal() {
  const { open, closeDiscuss } = useDiscuss()
  const { locale, t } = useLanguage()
  const d = t.discuss
  const steps = d.steps

  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    service: 'site',
    details: '',
    priority: 'price',
    budget: 'unknown',
    name: '',
    channel: 'whatsapp',
    contactHandle: '',
  })

  useEffect(() => {
    if (!open) return
    setStep(0)
    setDone(false)
    document.body.classList.add('discuss-open')
    return () => document.body.classList.remove('discuss-open')
  }, [open])

  if (!open) return null

  const current = steps[step]
  const progress = step + 1

  const canNext = () => {
    if (current.type === 'contact') {
      return (
        form.name.trim().length > 0 &&
        form.channel &&
        form.contactHandle.trim().length > 0
      )
    }
    if (current.type === 'single') return Boolean(form[current.field])
    return true
  }

  const submit = () => {
    const text = buildWhatsAppMessage(form, steps, locale)
    const base = site.contact.whatsapp?.url ?? 'https://wa.me/'
    const url = base.includes('?')
      ? `${base}&text=${encodeURIComponent(text)}`
      : `${base}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setDone(true)
  }

  return (
    <div className="discuss-backdrop" role="presentation" onClick={closeDiscuss}>
      <article
        className="discuss-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="discuss-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="discuss-head">
          <div className="discuss-progress" aria-hidden="true">
            {steps.map((_, i) => (
              <span key={i} className={i <= step ? 'is-on' : ''} />
            ))}
          </div>
          <span className="discuss-step">{d.stepOf(progress, TOTAL)}</span>
          <button
            type="button"
            className="discuss-close"
            aria-label={d.close}
            onClick={closeDiscuss}
          >
            <CloseIcon />
          </button>
        </header>

        {done ? (
          <div className="discuss-body">
            <h2 id="discuss-title" className="discuss-title">
              {d.successTitle}
            </h2>
            <p className="discuss-muted">{d.successText}</p>
            <button type="button" className="btn btn-primary" onClick={closeDiscuss}>
              OK
            </button>
          </div>
        ) : (
          <div className="discuss-body">
            <h2 id="discuss-title" className="discuss-title">
              {current.title}
            </h2>

            {current.type === 'single' ? (
              <ul className="discuss-options">
                {current.options.map((opt) => (
                  <li key={opt.value}>
                    <button
                      type="button"
                      className={`discuss-option ${
                        form[current.field] === opt.value ? 'is-selected' : ''
                      }`}
                      onClick={() =>
                        setForm((f) => ({ ...f, [current.field]: opt.value }))
                      }
                    >
                      <span>
                        <strong>{opt.label}</strong>
                        {opt.hint ? <small>{opt.hint}</small> : null}
                      </span>
                      <span className="discuss-radio" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}

            {current.type === 'textarea' ? (
              <label className="discuss-field">
                <span>
                  {current.label}{' '}
                  <em className="discuss-muted">({current.optional})</em>
                </span>
                <textarea
                  rows={4}
                  value={form.details}
                  placeholder={current.placeholder}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, details: e.target.value }))
                  }
                />
              </label>
            ) : null}

            {current.type === 'contact' ? (
              <>
                {current.intro ? (
                  <p className="discuss-muted discuss-intro">{current.intro}</p>
                ) : null}
                <label className="discuss-field">
                  <span>{current.nameLabel}</span>
                  <input
                    type="text"
                    value={form.name}
                    placeholder={current.namePlaceholder}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                  />
                </label>
                <p className="discuss-field-label">{current.channelLabel}</p>
                <ul className="discuss-channels">
                  {current.channels.map((ch) => (
                    <li key={ch.value}>
                      <button
                        type="button"
                        className={`discuss-option compact ${
                          form.channel === ch.value ? 'is-selected' : ''
                        }`}
                        onClick={() =>
                          setForm((f) => ({
                            ...f,
                            channel: ch.value,
                            contactHandle: '',
                          }))
                        }
                      >
                        <span>{ch.label}</span>
                        <span className="discuss-radio" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
                <label className="discuss-field">
                  <span>{current.contactHandleLabel}</span>
                  <input
                    type="text"
                    value={form.contactHandle}
                    placeholder={
                      current.channels.find((c) => c.value === form.channel)
                        ?.placeholder ?? ''
                    }
                    onChange={(e) =>
                      setForm((f) => ({ ...f, contactHandle: e.target.value }))
                    }
                  />
                </label>
              </>
            ) : null}

            <div className="discuss-actions">
              {step < TOTAL - 1 ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!canNext()}
                  onClick={() => setStep((s) => s + 1)}
                >
                  {d.next}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!canNext()}
                  onClick={submit}
                >
                  {d.submit}
                </button>
              )}
              {step > 0 ? (
                <button
                  type="button"
                  className="discuss-back"
                  onClick={() => setStep((s) => s - 1)}
                >
                  {d.back}
                </button>
              ) : null}
            </div>
          </div>
        )}
      </article>
    </div>
  )
}

export default DiscussModal