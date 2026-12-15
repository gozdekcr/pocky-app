import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatMoney, parseAmount } from '../format.js'
import { getDelayDays } from '../goalDelay.js'

// Home: "What if I buy it?" Type a price and see, right away, how many days it would
// push the savings goal back. Nothing is saved; it is only a calculation.
// monthlySaving = this month's net (before buying), goal = the savings goal (or null).
function WhatIfCard({ monthlySaving, goal }) {
  const { t } = useTranslation()
  const [amountText, setAmountText] = useState('')

  // Without a goal (or with a reached one) there is nothing to delay, so no price box.
  if (goal === null || goal.savedAmount >= goal.targetAmount) {
    return (
      <section className="card">
        <h2>{t('whatIf.title')}</h2>
        <p className="muted">{t(goal === null ? 'whatIf.noGoal' : 'whatIf.reached')}</p>
      </section>
    )
  }

  const isEmpty = amountText.trim() === ''
  const amount = parseAmount(amountText)
  const isInvalid = !isEmpty && amount === null

  // The answer under the box; it changes while the user types.
  let result
  if (isEmpty) {
    result = <p className="muted">{t('whatIf.empty')}</p>
  } else if (isInvalid) {
    result = <p className="message-error">{t('whatIf.invalid')}</p>
  } else {
    const days = getDelayDays(amount, monthlySaving)
    result =
      days === null ? (
        <p className="muted">{t('goalDelay.noSaving')}</p>
      ) : (
        <>
          <p className="what-if-days">{t('whatIf.days', { count: days })}</p>
          <p className="muted">{t('goalDelay.basis', { amount: formatMoney(monthlySaving) })}</p>
        </>
      )
  }

  return (
    <section className="card">
      <h2>{t('whatIf.title')}</h2>

      <label htmlFor="what-if-amount" className="field-label">
        {t('whatIf.amountLabel')}
      </label>
      <div className="amount-field">
        <input
          id="what-if-amount"
          className="amount-input amount-input-small"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder={t('whatIf.amountPlaceholder')}
          value={amountText}
          onChange={(event) => setAmountText(event.target.value)}
          aria-invalid={isInvalid}
          aria-describedby="what-if-result"
        />
        <span className="amount-suffix" aria-hidden="true">
          TL
        </span>
      </div>

      {/* "polite": screen readers read the new answer when the user stops typing */}
      <div id="what-if-result" aria-live="polite">
        {result}
      </div>
    </section>
  )
}

export default WhatIfCard
