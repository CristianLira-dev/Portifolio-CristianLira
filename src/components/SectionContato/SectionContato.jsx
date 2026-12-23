import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import isEmail from 'validator/lib/isEmail'
import { FiArrowUpRight, FiSend } from 'react-icons/fi'
import ModalFeedback from '../ModalFeedback/ModalFeedback'

const address = 'cristianfilho2008@outlook.com'
const api = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
const {
  VITE_EMAILJS_SERVICE_ID: service,
  VITE_EMAILJS_TEMPLATE_ID: template,
  VITE_EMAILJS_PUBLIC_KEY: publicKey,
} = import.meta.env
const fields = ['email', 'assunto', 'mensagem']

export default function Contact() {
  const { t, i18n } = useTranslation()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const [status, setStatus] = useState(null)
  const [message, setMessage] = useState('')
  const sending = useRef(false)
  const submit = useRef(null)

  async function send(data) {
    if (sending.current) return
    sending.current = true
    setStatus('loading')
    setMessage('')
    try {
      const response = await fetch(api + '/api/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept-Language': i18n.resolvedLanguage },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      })
      const result = await response.json()
      if (!response.ok || !result.success) {
        setMessage(result.error)
        setStatus('error')
        return
      }
      if (!service || !template || !publicKey) throw new Error('EmailJS')
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(service, template, data, publicKey)
      reset()
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      sending.current = false
    }
  }

  const loading = status === 'loading'
  return (
    <section className="block contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>{t('contactTitle')}</h2>
          <p>{t('contactIntro')}</p>
          <a href={'mailto:' + address} className="text-link">
            {address}
            <FiArrowUpRight />
          </a>
        </div>
        <form noValidate onSubmit={handleSubmit(send)} aria-busy={loading}>
          {fields.map((field) => {
            const Text = field === 'mensagem' ? 'textarea' : 'input'
            const error = errors[field]
            return (
              <div key={field}>
                <label htmlFor={field}>{t('fields.' + field)}</label>
                <Text
                  id={field}
                  required
                  readOnly={loading}
                  rows={field === 'mensagem' ? 5 : undefined}
                  type={field === 'email' ? 'email' : undefined}
                  autoComplete={field === 'email' ? 'email' : undefined}
                  placeholder={t('placeholders.' + field)}
                  aria-invalid={!!error}
                  aria-describedby={error ? field + '-error' : undefined}
                  {...register(field, {
                    setValueAs: (value) => value?.trim(),
                    required: 'required',
                    validate: (value) => field !== 'email' || isEmail(value) || 'invalid',
                  })}
                />
                {error && (
                  <p role="alert" className="error" id={field + '-error'}>
                    {t('errors.' + (error.message === 'invalid' ? 'invalid' : field))}
                  </p>
                )}
              </div>
            )
          })}
          <button className="btn primary" type="submit" ref={submit} disabled={loading}>
            {t(loading ? 'sending' : 'send')} <FiSend />
          </button>
        </form>
        <ModalFeedback
          status={status}
          message={message}
          onClose={() => {
            setStatus(null)
            submit.current.focus()
          }}
        />
      </div>
    </section>
  )
}
