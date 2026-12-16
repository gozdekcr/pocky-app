import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { isValidDateString, parseAmount, todayString } from '../format.js'
import { createId } from '../storage.js'
import { SUBSCRIPTION_PERIODS } from '../subscriptions.js'

// Transactions: add a subscription once (monthly or yearly). Shown inside a modal.
// When it is added, onDone tells the page what happened, and the page closes the modal.
function SubscriptionForm({ onAdd, onDone }) {
  const { t } = useTranslation()
  const [name, setName] = useState('')
  const [amountText, setAmountText] = useState('')
  const [period, setPeriod] = useState('monthly')
  const [startDate, setStartDate] = useState(todayString)
  // We store translation keys, not text, so messages follow a language change.
  const [errorKey, setErrorKey] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const amount = parseAmount(amountText)
    if (name.trim() === '') {
      setErrorKey('subscriptions.errors.noName')
      return
    }
    if (amountText.trim() === '') {
      setErrorKey('subscriptions.errors.empty')
      return
    }
    if (amount === null) {
      setErrorKey('subscriptions.errors.invalid')
      return
    }
    if (!isValidDateString(startDate)) {
      setErrorKey('subscriptions.errors.noDate')
      return
    }
    // "YYYY-MM-DD" strings sort like dates, so a simple comparison works.
    if (startDate > todayString()) {
      setErrorKey('subscriptions.errors.futureDate')
      return
    }

    const subscription = {
      id: createId(),
      name: name.trim(),
      amount,
      period,
      startDate,
      endDate: null,
      pastPeriods: [],
    }
    // It is in the list even if saving to the browser failed, so the modal closes either way.
    const saved = onAdd(subscription)
    onDone({ kind: 'subscription', name: subscription.name, saved })
  }

  const nameError = errorKey === 'subscriptions.errors.noName'
  const amountError = errorKey === 'subscriptions.errors.empty' || errorKey === 'subscriptions.errors.invalid'
  const dateError = errorKey === 'subscriptions.errors.noDate' || errorKey === 'subscriptions.errors.futureDate'

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="sub-name" className="field-label">
        {t('subscriptions.nameLabel')}
      </label>
      <input
        id="sub-name"
        className="input"
        type="text"
        autoComplete="off"
        maxLength={60}
        placeholder={t('subscriptions.namePlaceholder')}
        value={name}
        onChange={(event) => setName(event.target.value)}
        aria-invalid={nameError}
        aria-describedby="sub-message"
      />

      <label htmlFor="sub-amount" className="field-label">
        {t('subscriptions.amountLabel')}
      </label>
      <input
        id="sub-amount"
        className="input"
        type="text"
        inputMode="decimal"
        autoComplete="off"
        placeholder={t('subscriptions.amountPlaceholder')}
        value={amountText}
        onChange={(event) => setAmountText(event.target.value)}
        aria-invalid={amountError}
        aria-describedby="sub-message"
      />

      <p id="sub-period-label" className="field-label">
        {t('subscriptions.periodLabel')}
      </p>
      <div className="segmented" role="group" aria-labelledby="sub-period-label">
        {SUBSCRIPTION_PERIODS.map((key) => (
          <button
            key={key}
            type="button"
            className="segmented-option"
            aria-pressed={period === key}
            onClick={() => setPeriod(key)}
          >
            {t(`subscriptions.periods.${key}`)}
          </button>
        ))}
      </div>

      <label htmlFor="sub-start" className="field-label">
        {t('subscriptions.startLabel')}
      </label>
      <p className="field-hint">{t('subscriptions.startHint')}</p>
      <input
        id="sub-start"
        className="input"
        type="date"
        max={todayString()}
        value={startDate}
        onChange={(event) => setStartDate(event.target.value)}
        aria-invalid={dateError}
        aria-describedby="sub-message"
      />

      <button type="submit" className="button-primary">
        {t('subscriptions.submit')}
      </button>

      <div id="sub-message">
        {errorKey && (
          <p className="message-error" role="alert">
            {t(errorKey)}
          </p>
        )}
      </div>
    </form>
  )
}

export default SubscriptionForm
