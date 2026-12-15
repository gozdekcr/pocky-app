import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { INCOME_SOURCES } from '../categories.js'
import { formatDate, formatMoney, isValidDateString, parseAmount, todayString } from '../format.js'
import { createId } from '../storage.js'

// Transactions: add an income (salary, allowance, scholarship) with the day it came in.
function IncomeForm({ onAdd }) {
  const { t } = useTranslation()
  const [amountText, setAmountText] = useState('')
  const [source, setSource] = useState(null)
  const [date, setDate] = useState(todayString)
  // We store translation keys, not text, so messages follow a language change.
  const [errorKey, setErrorKey] = useState('')
  const [added, setAdded] = useState(null) // the last added income, for the success message

  function handleSubmit(event) {
    event.preventDefault()
    setAdded(null)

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

    const saved = onAdd({ id: createId(), type: 'income', amount, source, date })

    setErrorKey(saved ? '' : 'income.errors.saveFailed')
    setAdded({ amount, source, date })
    setAmountText('')
    setSource(null)
    // The date stays, so several incomes from the same day are quick to add.
  }

  const amountError = errorKey === 'income.errors.empty' || errorKey === 'income.errors.invalid'
  const dateError = errorKey === 'income.errors.noDate' || errorKey === 'income.errors.futureDate'

  return (
    <section className="card">
      <h2>{t('income.title')}</h2>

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
          {added && (
            <p className="message-success" role="status">
              {t('income.success', {
                source: t(`incomeSources.${added.source}`),
                amount: formatMoney(added.amount),
                date: formatDate(added.date),
              })}
            </p>
          )}
        </div>
      </form>
    </section>
  )
}

export default IncomeForm
