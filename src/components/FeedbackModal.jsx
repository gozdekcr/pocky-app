import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Modal from './Modal.jsx'

// Web3Forms public access key. It only lets people send messages to our inbox,
// so it is safe to keep in the code (it is not a secret).
const WEB3FORMS_KEY = '6a27fa52-2453-4163-984b-0733fab6b3ae'
const WEB3FORMS_URL = 'https://api.web3forms.com/submit'

// A simple check: something@something.something
function isValidEmail(text) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)
}

// Sends the message. Returns true if Web3Forms accepted it.
async function sendFeedback({ message, email, language }) {
  const response = await fetch(WEB3FORMS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: 'Pocky feedback',
      from_name: 'Pocky',
      message,
      language,
      // Only sent if the user wrote one
      ...(email ? { email } : {}),
    }),
  })
  const result = await response.json().catch(() => null)
  return response.ok && result?.success === true
}

// The "Send feedback" window. This component stays on the page while the window is
// closed, so a message that wasn't sent is still there when the user opens it again.
function FeedbackModal({ isOpen, onClose }) {
  const { t, i18n } = useTranslation()
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [botcheck, setBotcheck] = useState(false) // hidden field; only bots tick it
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent'
  // We store translation keys, not text, so messages follow a language change.
  const [errorKey, setErrorKey] = useState('')

  // A fresh start next time: no old "thanks" or error, but an unsent message is kept.
  function handleClose() {
    if (status === 'sent') setStatus('idle')
    setErrorKey('')
    onClose()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (status === 'sending') return

    const trimmedMessage = message.trim()
    const trimmedEmail = email.trim()
    if (trimmedMessage === '') {
      setErrorKey('feedback.errors.empty')
      return
    }
    if (trimmedEmail !== '' && !isValidEmail(trimmedEmail)) {
      setErrorKey('feedback.errors.invalidEmail')
      return
    }

    setErrorKey('')
    // A bot filled the hidden field: pretend it worked, send nothing.
    if (botcheck) {
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const sent = await sendFeedback({
        message: trimmedMessage,
        email: trimmedEmail,
        language: i18n.language,
      })
      if (sent) {
        setStatus('sent')
        setMessage('')
        setEmail('')
      } else {
        setStatus('idle')
        setErrorKey('feedback.errors.failed')
      }
    } catch {
      // fetch throws when there is no connection (or the request is blocked).
      setStatus('idle')
      setErrorKey(navigator.onLine ? 'feedback.errors.failed' : 'feedback.errors.offline')
    }
  }

  const messageError = errorKey === 'feedback.errors.empty'
  const emailError = errorKey === 'feedback.errors.invalidEmail'

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={t('feedback.title')}>
      {status === 'sent' ? (
        <p className="message-success" role="status">
          {t('feedback.success')}
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <p className="muted modal-intro">{t('feedback.intro')}</p>

          <label htmlFor="feedback-message" className="field-label">
            {t('feedback.messageLabel')}
          </label>
          <textarea
            id="feedback-message"
            className="input textarea"
            rows={5}
            maxLength={2000}
            placeholder={t('feedback.messagePlaceholder')}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            aria-invalid={messageError}
            aria-describedby="feedback-error"
          />

          <label htmlFor="feedback-email" className="field-label">
            {t('feedback.emailLabel')}
          </label>
          <p id="feedback-email-hint" className="muted field-hint">
            {t('feedback.emailHint')}
          </p>
          <input
            id="feedback-email"
            className="input"
            type="email"
            autoComplete="email"
            placeholder={t('feedback.emailPlaceholder')}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={emailError}
            aria-describedby="feedback-email-hint feedback-error"
          />

          {/* Spam trap: hidden from people and screen readers, bots fill it in */}
          <input
            type="checkbox"
            className="visually-hidden"
            tabIndex={-1}
            aria-hidden="true"
            checked={botcheck}
            onChange={(event) => setBotcheck(event.target.checked)}
          />

          <button type="submit" className="button-primary" disabled={status === 'sending'}>
            {status === 'sending' ? t('feedback.sending') : t('feedback.submit')}
          </button>

          <div id="feedback-error">
            {errorKey && (
              <p className="message-error" role="alert">
                {t(errorKey)}
              </p>
            )}
          </div>
        </form>
      )}
    </Modal>
  )
}

export default FeedbackModal
