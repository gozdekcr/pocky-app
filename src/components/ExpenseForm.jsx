import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CATEGORIES } from '../categories.js'
import { isValidDateString, parseAmount, todayString } from '../format.js'
import { createId } from '../storage.js'
import Icon from './icons.jsx'

// Transactions: add an expense with its category and the day it was spent.
// Same as IncomeForm, with categories instead of income sources. Shown inside a modal.
// No category is chosen at first (unlike quick add), so nothing is saved as "Food" by mistake.
// When the expense is added, onDone tells the page what happened, and the page closes the modal.
function ExpenseForm({ onAdd, onDone }) {
  const { t } = useTranslation()
  const [amountText, setAmountText] = useState('')
  const [category, setCategory] = useState(null)
  const [date, setDate] = useState(todayString)
  // We store translation keys, not text, so messages follow a language change.
  const [errorKey, setErrorKey] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const amount = parseAmount(amountText)
    if (amountText.trim() === '') {
      setErrorKey('expense.errors.empty')
      return
    }
    if (amount === null) {
      setErrorKey('expense.errors.invalid')
      return
    }
    if (category === null) {
      setErrorKey('expense.errors.noCategory')
      return
    }
    if (!isValidDateString(date)) {
      setErrorKey('expense.errors.noDate')
      return
    }
    // "YYYY-MM-DD" strings sort like dates, so a simple comparison works.
    if (date > todayString()) {
      setErrorKey('expense.errors.futureDate')
      return
    }

    // The expense is in the list even if saving to the browser failed,
    // so the modal closes either way (sending again would add it twice).
    const saved = onAdd({ id: createId(), type: 'expense', amount, category, date })
    onDone({ kind: 'expense', amount, category, date, saved })
  }

  const amountError = errorKey === 'expense.errors.empty' || errorKey === 'expense.errors.invalid'
  const dateError = errorKey === 'expense.errors.noDate' || errorKey === 'expense.errors.futureDate'

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="expense-amount" className="field-label">
        {t('expense.amountLabel')}
      </label>
      <input
        id="expense-amount"
        className="input"
        type="text"
        inputMode="decimal"
        autoComplete="off"
        placeholder={t('expense.amountPlaceholder')}
        value={amountText}
        onChange={(event) => setAmountText(event.target.value)}
        aria-invalid={amountError}
        aria-describedby="expense-message"
      />

      <p id="expense-category-label" className="field-label">
        {t('expense.categoryLabel')}
      </p>
      <div className="chips" role="group" aria-labelledby="expense-category-label">
        {CATEGORIES.map(({ key }) => (
          <button
            key={key}
            type="button"
            className="chip"
            aria-pressed={category === key}
            onClick={() => setCategory(key)}
          >
            <Icon name={key} />
            {t(`categories.${key}`)}
          </button>
        ))}
      </div>

      <label htmlFor="expense-date" className="field-label">
        {t('expense.dateLabel')}
      </label>
      <input
        id="expense-date"
        className="input"
        type="date"
        max={todayString()}
        value={date}
        onChange={(event) => setDate(event.target.value)}
        aria-invalid={dateError}
        aria-describedby="expense-message"
      />

      <button type="submit" className="button-primary">
        {t('expense.submit')}
      </button>

      <div id="expense-message">
        {errorKey && (
          <p className="message-error" role="alert">
            {t(errorKey)}
          </p>
        )}
      </div>
    </form>
  )
}

export default ExpenseForm
