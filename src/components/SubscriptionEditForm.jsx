import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { amountToInput, isValidDateString, parseAmount, todayString } from '../format.js'
import { parseDate, toDateString } from '../period.js'
import { SUBSCRIPTION_PERIODS, applySubscriptionEdit, getNextChargeDate } from '../subscriptions.js'

// Transactions: change or end a running subscription. Shown inside a modal.
// The boxes start with the current values. A new price, period or payment day counts from
// the next payment on; past payments keep the old price (applySubscriptionEdit).
// After saving or ending, onDone tells the page what happened, and the page closes the modal.
function SubscriptionEditForm({ subscription, onSave, onEnd, onDone }) {
  const { t } = useTranslation()
  const today = todayString()
  // The next payment can't be today or earlier: those payments are already counted.
  const todayDate = parseDate(today)
  const tomorrow = toDateString(new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate() + 1))

  const [name, setName] = useState(subscription.name)
  const [amountText, setAmountText] = useState(amountToInput(subscription.amount))
  const [period, setPeriod] = useState(subscription.period)
  const [nextDate, setNextDate] = useState(() => getNextChargeDate(subscription, today) ?? tomorrow)
  const [isConfirmingEnd, setIsConfirmingEnd] = useState(false)
  // Translation keys, so messages follow a language change.
  const [errorKey, setErrorKey] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setIsConfirmingEnd(false)

    // Name and price: the same checks and messages as when adding a subscription.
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
    if (!isValidDateString(nextDate)) {
      setErrorKey('subscriptions.errors.noNextDate')
      return
    }
    // "YYYY-MM-DD" strings sort like dates, so a simple comparison works.
    if (nextDate <= today) {
      setErrorKey('subscriptions.errors.nextNotFuture')
      return
    }

    const updated = applySubscriptionEdit(subscription, { name: name.trim(), amount, period, nextDate }, today)
    // It is changed on the page even if saving to the browser failed, so the modal closes either way.
    const saved = onSave(updated)
    onDone({ kind: 'subscriptionSaved', name: updated.name, saved })
  }

  function handleEnd() {
    const saved = onEnd(subscription.id)
    onDone({ kind: 'subscriptionEnded', name: subscription.name, saved })
  }

  const nameError = errorKey === 'subscriptions.errors.noName'
  const amountError = errorKey === 'subscriptions.errors.empty' || errorKey === 'subscriptions.errors.invalid'
  const dateError =
    errorKey === 'subscriptions.errors.noNextDate' || errorKey === 'subscriptions.errors.nextNotFuture'

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="sub-edit-name" className="field-label">
        {t('subscriptions.nameLabel')}
      </label>
      <input
        id="sub-edit-name"
        className="input"
        type="text"
        autoComplete="off"
        maxLength={60}
        value={name}
        onChange={(event) => setName(event.target.value)}
        aria-invalid={nameError}
        aria-describedby="sub-edit-message"
      />

      <label htmlFor="sub-edit-amount" className="field-label">
        {t('subscriptions.amountLabel')}
      </label>
      <input
        id="sub-edit-amount"
        className="input"
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={amountText}
        onChange={(event) => setAmountText(event.target.value)}
        aria-invalid={amountError}
        aria-describedby="sub-edit-message"
      />

      <p id="sub-edit-period-label" className="field-label">
        {t('subscriptions.periodLabel')}
      </p>
      <div className="segmented" role="group" aria-labelledby="sub-edit-period-label">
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

      <label htmlFor="sub-edit-next" className="field-label">
        {t('subscriptions.nextLabel')}
      </label>
      <p id="sub-edit-next-hint" className="field-hint">
        {t('subscriptions.nextHint')}
      </p>
      <input
        id="sub-edit-next"
        className="input"
        type="date"
        min={tomorrow}
        value={nextDate}
        onChange={(event) => setNextDate(event.target.value)}
        aria-invalid={dateError}
        aria-describedby="sub-edit-next-hint sub-edit-message"
      />

      <button type="submit" className="button-primary">
        {t('subscriptions.save')}
      </button>

      <div id="sub-edit-message">
        {errorKey && (
          <p className="message-error" role="alert">
            {t(errorKey)}
          </p>
        )}
      </div>

      {/* Ending is set apart at the bottom, and asks first so a wrong tap doesn't end anything */}
      <div className="modal-danger-zone">
        {isConfirmingEnd ? (
          <div className="transaction-confirm">
            <p className="transaction-confirm-text">{t('subscriptions.confirmQuestion')}</p>
            <div className="button-row">
              <button type="button" className="button-danger" onClick={handleEnd}>
                {t('subscriptions.confirmEnd')}
              </button>
              <button type="button" className="button-secondary" onClick={() => setIsConfirmingEnd(false)}>
                {t('subscriptions.cancel')}
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className="button-danger-outline" onClick={() => setIsConfirmingEnd(true)}>
            {t('subscriptions.end')}
          </button>
        )}
      </div>
    </form>
  )
}

export default SubscriptionEditForm
