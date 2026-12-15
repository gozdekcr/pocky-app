import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { INCOME_SOURCES } from '../categories.js'
import { isValidDateString, parseAmount, todayString } from '../format.js'
import { createId } from '../storage.js'
import Icon from './icons.jsx'

// Transactions: add an income (salary, allowance, scholarship) with the day it came in.
// Shown inside a modal. When the income is added, onDone tells the page what happened,
// and the page closes the modal and shows the message.
function IncomeForm({ onAdd, onDone }) {
  const { t } = useTranslation()
  const [amountText, setAmountText] = useState('')
  const [source, setSource] = useState(null)
  const [date, setDate] = useState(todayString)
  // We store translation keys, not text, so messages follow a language change.
  const [errorKey, setErrorKey] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const amount = parseAmount(amountText)
    if (amountText.trim() === '') {
      setErrorKey('income.errors.empty')
      return
    }
    if (amount === null) {
      setErrorKey('income.errors.invalid')
      return
    }
    if (source === null) {
      setErrorKey('income.errors.noSource')
      return
    }
    if (!isValidDateString(date)) {
      setErrorKey('income.errors.noDate')
      return
    }
    // "YYYY-MM-DD" strings sort like dates, so a simple comparison works.
    if (date > todayString()) {
      setErrorKey('income.errors.futureDate')
      return
    }

    // The income is in the list even if saving to the browser failed,
    // so the modal closes either way (sending again would add it twice).
    const saved = onAdd({ id: createId(), type: 'income', amount, source, date })
    onDone({ kind: 'income', amount, source, date, saved })
  }

  const amountError = errorKey === 'income.errors.empty' || errorKey === 'income.errors.invalid'
  const dateError = errorKey === 'income.errors.noDate' || errorKey === 'income.errors.futureDate'

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="income-amount" className="field-label">
        {t('income.amountLabel')}
      </label>
      <input
        id="income-amount"
        className="input"
        type="text"
        inputMode="decimal"
        autoComplete="off"
        placeholder={t('income.amountPlaceholder')}
        value={amountText}
        onChange={(event) => setAmountText(event.target.value)}
        aria-invalid={amountError}
        aria-describedby="income-message"
      />

      <p id="income-source-label" className="field-label">
        {t('income.sourceLabel')}
      </p>
      <div className="chips" role="group" aria-labelledby="income-source-label">
        {INCOME_SOURCES.map((key) => (
          <button
            key={key}
            type="button"
            className="chip"
            aria-pressed={source === key}
            onClick={() => setSource(key)}
          >
            <Icon name={key} />
            {t(`incomeSources.${key}`)}
          </button>
        ))}
      </div>

      <label htmlFor="income-date" className="field-label">
        {t('income.dateLabel')}
      </label>
      <input
        id="income-date"
        className="input"
        type="date"
        max={todayString()}
        value={date}
        onChange={(event) => setDate(event.target.value)}
        aria-invalid={dateError}
        aria-describedby="income-message"
      />

      <button type="submit" className="button-primary">
        {t('income.submit')}
      </button>

      <div id="income-message">
        {errorKey && (
          <p className="message-error" role="alert">
            {t(errorKey)}
          </p>
        )}
      </div>
    </form>
  )
}

export default IncomeForm
