import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatPeriodRange, parseAmount } from '../format.js'
import { getCurrentPeriodStart, toDateString } from '../period.js'
import Icon from './icons.jsx'

// Goals: set, change or remove the target of the current period only.
// period = the week or the month (period.js), as chosen in Settings. Goals.jsx gives the form a new
// key when the period changes, so the box starts again with that period's target.
function TargetForm({ period, targets, onSetTarget }) {
  const { t, i18n } = useTranslation()
  // Texts that name the period ("this week") live under target.<period id>.
  const periodText = `target.${period.id}`
  const periodStart = getCurrentPeriodStart(period)
  const periodKey = toDateString(periodStart)
  const target = targets[periodKey]

  // Start the input with the current target, written the way the user would type it.
  const [amountText, setAmountText] = useState(() => {
    if (target === undefined) return ''
    return i18n.language === 'en' ? String(target) : String(target).replace('.', ',')
  })
  // Translation keys, so messages follow a language change.
  const [errorKey, setErrorKey] = useState('')
  const [successKey, setSuccessKey] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setSuccessKey('')

    if (amountText.trim() === '') {
      setErrorKey('target.errors.empty')
      return
    }
    const amount = parseAmount(amountText)
    if (amount === null) {
      setErrorKey('target.errors.invalid')
      return
    }

    const saved = onSetTarget(periodKey, amount)
    setErrorKey(saved ? '' : 'errors.saveFailed')
    setSuccessKey(saved ? `${periodText}.saved` : '')
  }

  function handleRemove() {
    const saved = onSetTarget(periodKey, null)
    setAmountText('')
    setErrorKey(saved ? '' : 'errors.saveFailed')
    setSuccessKey(saved ? `${periodText}.removed` : '')
  }

  const inputInvalid = errorKey === 'target.errors.empty' || errorKey === 'target.errors.invalid'

  return (
    <section className="card">
      <h2 className="card-title">
        <Icon name="calendar" className="title-icon" />
        {t(`${periodText}.formTitle`)}
      </h2>
      <p className="muted card-subtitle">{formatPeriodRange(period, periodStart)}</p>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="target-amount" className="field-label">
          {t(`${periodText}.amountLabel`)}
        </label>
        <input
          id="target-amount"
          className="input"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder={t('target.amountPlaceholder')}
          value={amountText}
          onChange={(event) => setAmountText(event.target.value)}
          aria-invalid={inputInvalid}
          aria-describedby="target-message"
        />

        <div className="button-row">
          <button type="submit" className="button-primary">
            {t('target.save')}
          </button>
          {target !== undefined && (
            <button type="button" className="button-secondary" onClick={handleRemove}>
              {t('target.remove')}
            </button>
          )}
        </div>

        <div id="target-message">
          {errorKey && (
            <p className="message-error" role="alert">
              {t(errorKey)}
            </p>
          )}
          {successKey && (
            <p className="message-success" role="status">
              {t(successKey)}
            </p>
          )}
        </div>
      </form>
    </section>
  )
}

export default TargetForm
