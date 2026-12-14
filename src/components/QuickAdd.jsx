import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CATEGORIES } from '../categories.js'
import { formatMoney, parseAmount, todayString } from '../format.js'

function QuickAdd({ onAdd }) {
  const { t } = useTranslation()
  const [amountText, setAmountText] = useState('')
  const [category, setCategory] = useState(null)
  // We store translation keys, not text, so messages follow a language change.
  const [errorKey, setErrorKey] = useState('')
  const [added, setAdded] = useState(null) // the last added expense, for the success message

  function handleSubmit(event) {
    event.preventDefault()
    setAdded(null)

    const amount = parseAmount(amountText)
    if (amountText.trim() === '') {
      setErrorKey('quickAdd.errors.empty')
      return
    }
    if (amount === null) {
      setErrorKey('quickAdd.errors.invalid')
      return
    }
    if (category === null) {
      setErrorKey('quickAdd.errors.noCategory')
      return
    }

    const saved = onAdd({
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      type: 'expense',
      amount,
      category,
      date: todayString(),
    })

    setErrorKey(saved ? '' : 'quickAdd.errors.saveFailed')
    setAdded({ amount, category })
    setAmountText('')
    setCategory(null)
  }

  return (
    <section className="card">
      <h2>{t('quickAdd.title')}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="quick-add-amount" className="field-label">
          {t('quickAdd.amountLabel')}
        </label>
        <input
          id="quick-add-amount"
          className="input"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder={t('quickAdd.amountPlaceholder')}
          value={amountText}
          onChange={(event) => setAmountText(event.target.value)}
          aria-invalid={errorKey === 'quickAdd.errors.empty' || errorKey === 'quickAdd.errors.invalid'}
          aria-describedby="quick-add-message"
        />

        <p id="quick-add-category-label" className="field-label">
          {t('quickAdd.categoryLabel')}
        </p>
        <div className="chips" role="group" aria-labelledby="quick-add-category-label">
          {CATEGORIES.map((item) => (
            <button
              key={item.key}
              type="button"
              className="chip"
              aria-pressed={category === item.key}
              onClick={() => setCategory(item.key)}
            >
              <span className="chip-dot" style={{ background: item.color }} aria-hidden="true" />
              {t(`categories.${item.key}`)}
            </button>
          ))}
        </div>

        <button type="submit" className="button-primary">
          {t('quickAdd.submit')}
        </button>

        <div id="quick-add-message">
          {errorKey && (
            <p className="message-error" role="alert">
              {t(errorKey)}
            </p>
          )}
          {added && (
            <p className="message-success" role="status">
              {t('quickAdd.success', {
                amount: formatMoney(added.amount),
                category: t(`categories.${added.category}`),
              })}
            </p>
          )}
        </div>
      </form>
    </section>
  )
}

export default QuickAdd
