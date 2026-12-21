import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { daysUntil, formatDate, formatMoney, parseAmount } from '../format.js'
import Icon from './icons.jsx'
import JarDrawing from './JarDrawing.jsx'
import Modal from './Modal.jsx'
import SavingsGoalForm from './SavingsGoalForm.jsx'

// The form inside the "Add money" and "Take out money" windows.
// "texts" is the translation group: 'savingsGoal.addMoney' or 'savingsGoal.withdraw'.
// "max" is the most that can be entered (the saved amount when taking out), or null.
function MoneyForm({ texts, max, onDone }) {
  const { t } = useTranslation()
  const [amountText, setAmountText] = useState('')
  // Translation key, so the message follows a language change.
  const [errorKey, setErrorKey] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (amountText.trim() === '') {
      setErrorKey('savingsGoal.addMoney.errors.empty')
      return
    }
    // null for text, zero or negative numbers
    const amount = parseAmount(amountText)
    if (amount === null) {
      setErrorKey('savingsGoal.addMoney.errors.invalid')
      return
    }
    if (max !== null && amount > max) {
      setErrorKey('savingsGoal.withdraw.errors.tooMuch')
      return
    }
    onDone(amount)
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p className="muted modal-intro">{t(`${texts}.hint`)}</p>
      <label htmlFor="money-amount" className="field-label">
        {t(`${texts}.amountLabel`)}
      </label>
      <input
        id="money-amount"
        className="input"
        type="text"
        inputMode="decimal"
        autoComplete="off"
        placeholder={t('savingsGoal.addMoney.amountPlaceholder')}
        value={amountText}
        onChange={(event) => setAmountText(event.target.value)}
        aria-invalid={errorKey !== ''}
        aria-describedby="money-message"
      />
      <button type="submit" className="button-primary">
        {t(`${texts}.submit`)}
      </button>
      <div id="money-message">
        {errorKey && (
          <p className="message-error" role="alert">
            {/* "saved" is only used by the "too much" message */}
            {t(errorKey, { saved: max === null ? '' : formatMoney(max) })}
          </p>
        )}
      </div>
    </form>
  )
}

// One savings jar (goal) as a glass jar that fills up from the bottom. Used on Home and Goals.
// "Add money", "Take out money" and "Edit goal" all open a modal right here, so no page change is needed.
// The jar's color (goal.color, jarColors.js) is a class on the card: index.css sets the jar colors for it.
// Home: a wide, short card, the jar on the left, the numbers and buttons next to it.
// Goals (inList): a tall card. The jar's name is the title, and the card says whether it is the one on Home
// (isOnHome) or offers "Show on Home" (onShowOnHome).
function SavingsJar({ goal, onSaveGoal, onDeleteGoal, inList = false, isOnHome = false, onShowOnHome }) {
  const { t } = useTranslation()
  // Which money window is open: null, 'addMoney' or 'withdraw' (also its translation group)
  const [moneyModal, setMoneyModal] = useState(null)
  const [isEditOpen, setIsEditOpen] = useState(false)
  // The last thing that happened, for the message at the bottom of the card:
  // { kind: 'addMoney' | 'withdraw', ok, amount, total } | { kind: 'saved' | 'removed', ok }
  const [notice, setNotice] = useState(null)

  function openEdit() {
    setNotice(null)
    setIsEditOpen(true)
  }

  function handleEditDone(result) {
    setNotice(result)
    setIsEditOpen(false)
  }

  function noticeText() {
    if (!notice.ok) return t('errors.saveFailed')
    if (notice.kind === 'addMoney' || notice.kind === 'withdraw') {
      return t(`savingsGoal.${notice.kind}.success`, {
        amount: formatMoney(notice.amount),
        total: formatMoney(notice.total),
      })
    }
    return t(notice.kind === 'saved' ? 'savingsGoal.form.saved' : 'savingsGoal.form.removed')
  }

  const noticeLine = notice && (
    <p className={notice.ok ? 'message-success' : 'message-error'} role="status">
      {noticeText()}
    </p>
  )

  // Title: "Set a goal" when there is none yet, "Edit goal" when there is one.
  const editModal = (
    <Modal
      isOpen={isEditOpen}
      onClose={() => setIsEditOpen(false)}
      title={t(goal === null ? 'savingsGoal.setGoalLink' : 'savingsGoal.editLink')}
    >
      {/* Only on the page while open, so it always starts from the saved goal */}
      {isEditOpen && (
        <SavingsGoalForm goal={goal} onSave={onSaveGoal} onDelete={onDeleteGoal} onDone={handleEditDone} />
      )}
    </Modal>
  )

  const homeTitle = (
    <h2 className="card-title">
      <Icon name="goals" className="title-icon" />
      {t('savingsGoal.cardTitle')}
    </h2>
  )

  // Only Home can be without a jar
  if (goal === null) {
    return (
      <section className="card home-jar-card">
        <JarDrawing filled={0} />
        <div className="home-jar-text">
          {homeTitle}
          <p className="muted">{t('savingsGoal.noGoal')}</p>
        </div>
        <div className="home-jar-actions">
          <button type="button" className="button-primary jar-button" aria-haspopup="dialog" onClick={openEdit}>
            {t('savingsGoal.setGoalLink')}
          </button>
          {noticeLine}
        </div>
        {editModal}
      </section>
    )
  }

  const filled = Math.min(1, goal.savedAmount / goal.targetAmount)
  // Rounded down, so 99.6% doesn't show as 100% before the goal is reached.
  const percent = Math.floor(filled * 100)
  const left = goal.targetAmount - goal.savedAmount
  const days = daysUntil(goal.targetDate)

  // One line about where the user stands; the first case that fits wins.
  let statusText
  if (left <= 0) {
    statusText = t('savingsGoal.reached')
  } else if (days < 0) {
    statusText = t('savingsGoal.pastDue', { amount: formatMoney(left) })
  } else if (days === 0) {
    statusText = t('savingsGoal.dueToday', { amount: formatMoney(left) })
  } else {
    statusText = t('savingsGoal.left', { amount: formatMoney(left), count: days })
  }

  function openMoney(kind) {
    setNotice(null)
    setMoneyModal(kind)
  }

  // Adding or taking out only changes the saved amount: no expense, no weekly target change.
  function handleMoneyDone(amount) {
    const change = moneyModal === 'withdraw' ? -amount : amount
    // Round to kuruş, so 0.1 + 0.2 doesn't become 0.30000000000000004.
    const total = Math.round((goal.savedAmount + change) * 100) / 100
    const ok = onSaveGoal({ ...goal, savedAmount: total })
    setNotice({ kind: moneyModal, ok, amount, total })
    setMoneyModal(null)
  }

  // The buttons and the message under them, the same on both pages
  const actions = (
    <>
      {/* Side by side, same width, each on one line */}
      <div className="jar-buttons">
        <button
          type="button"
          className="button-primary jar-button"
          aria-haspopup="dialog"
          onClick={() => openMoney('addMoney')}
        >
          {t('savingsGoal.addMoney.open')}
          <Icon name="arrowRight" className="link-icon" />
        </button>
        {/* Only when there is something to take out */}
        {goal.savedAmount > 0 && (
          <button
            type="button"
            className="button-secondary jar-button"
            aria-haspopup="dialog"
            onClick={() => openMoney('withdraw')}
          >
            {t('savingsGoal.withdraw.open')}
          </button>
        )}
        <button type="button" className="button-secondary jar-button" aria-haspopup="dialog" onClick={openEdit}>
          {t('savingsGoal.editLink')}
        </button>
      </div>
      {noticeLine}
    </>
  )

  const modals = (
    <>
      <Modal
        isOpen={moneyModal !== null}
        onClose={() => setMoneyModal(null)}
        title={moneyModal === null ? '' : t(`savingsGoal.${moneyModal}.title`)}
      >
        {/* Only on the page while open, so it always starts empty.
            The key starts a fresh form when switching between add and take out. */}
        {moneyModal !== null && (
          <MoneyForm
            key={moneyModal}
            texts={`savingsGoal.${moneyModal}`}
            max={moneyModal === 'withdraw' ? goal.savedAmount : null}
            onDone={handleMoneyDone}
          />
        )}
      </Modal>
      {editModal}
    </>
  )

  if (!inList) {
    return (
      <section className={`card home-jar-card jar-color-${goal.color}`}>
        <JarDrawing filled={filled} />
        <div className="home-jar-text">
          {homeTitle}
          <p className="muted home-jar-name">{goal.name}</p>
          <p className="home-jar-saved">{formatMoney(goal.savedAmount)}</p>
          {/* The bar repeats the percent next to it, so screen readers can skip it */}
          <div className="home-jar-bar">
            <div className="progress" aria-hidden="true">
              <div className="progress-fill" style={{ width: `${percent}%` }} />
            </div>
            <span>{t('percent', { value: percent })}</span>
          </div>
          <p className="muted">{statusText}</p>
        </div>
        <div className="home-jar-actions">{actions}</div>
        {modals}
      </section>
    )
  }

  return (
    <section className={`card home-card jar-card jar-color-${goal.color}`}>
      <h3 className="card-title jar-list-title">
        <Icon name="goals" className="title-icon" />
        {goal.name}
      </h3>
      {isOnHome ? (
        <p className="jar-home-badge">
          <Icon name="home" className="title-icon" />
          {t('savingsGoal.onHome')}
        </p>
      ) : (
        <button type="button" className="button-secondary jar-home-button" onClick={onShowOnHome}>
          <Icon name="home" className="title-icon" />
          {t('savingsGoal.showOnHome')}
        </button>
      )}

      {/* Centered, top to bottom: percent, amounts, bar, the jar, dates */}
      <p className="jar-percent">{t('percent', { value: percent })}</p>
      <p className="jar-amounts">
        {t('savingsGoal.savedOf', {
          saved: formatMoney(goal.savedAmount),
          target: formatMoney(goal.targetAmount),
        })}
      </p>
      {/* The bar repeats the percent above, so screen readers can skip it */}
      <div className="progress jar-progress" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>

      {/* Takes any extra height of the card, so the card never has an empty gap */}
      <div className="jar-stage">
        <JarDrawing filled={filled} />
      </div>

      <p className="muted">{statusText}</p>
      <p className="jar-date">
        <Icon name="calendar" className="title-icon" />
        {t('savingsGoal.targetDate', { date: formatDate(goal.targetDate) })}
      </p>
      {goal.note && <p className="goal-note">{t('savingsGoal.noteQuote', { note: goal.note })}</p>}

      {/* Pushed to the bottom, so both cards in the row end at the same line */}
      <div className="card-bottom">
        {actions}
      </div>

      {modals}
    </section>
  )
}

export default SavingsJar
