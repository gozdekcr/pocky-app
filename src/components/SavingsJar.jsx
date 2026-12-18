import { useEffect, useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { daysUntil, formatDate, formatMoney, parseAmount } from '../format.js'
import Icon from './icons.jsx'
import Modal from './Modal.jsx'
import SavingsGoalForm from './SavingsGoalForm.jsx'

// The glass jar, in SVG units (120 × 150): a short neck, round shoulders,
// straight sides, a flat bottom. Like the jar in docs/design/reference-home.png.
const JAR_PATH = 'M38 30V36Q16 42 16 64V128Q16 144 32 144H88Q104 144 104 128V64Q104 42 82 36V30Z'
const BODY_TOP = 30 // where the jar body starts (the neck)
const BODY_BOTTOM = 144
const BODY_HEIGHT = BODY_BOTTOM - BODY_TOP

// The water: a soft wave along the top (2 units up and down around y = 0),
// and a solid block under it, taller than the whole jar body.
const WATER_PATH = 'M0 0Q7.5 -4 15 0T30 0T45 0T60 0T75 0T90 0T105 0T120 0V130H0Z'
const WAVE = 2

// Where the middle of the wave sits for "filled" (0–1).
function waterLevel(filled) {
  // Empty: the whole wave is below the bottom of the jar
  if (filled <= 0) return BODY_BOTTOM + WAVE + 1
  // Full: the low points of the wave are above the neck, so there is no gap
  if (filled >= 1) return BODY_TOP - WAVE - 1
  return BODY_BOTTOM - filled * BODY_HEIGHT
}

// The drawing. "filled" is 0–1. The water is pushed down by the empty part,
// and the jar shape cuts off everything outside it, so it looks like it fills up.
// Colors are CSS variables (index.css), so the jar follows light / dark mode.
// Hidden from screen readers: the same numbers are written as text next to it.
function JarDrawing({ filled }) {
  // useId gives something like ":r1:"; only letters and numbers are safe in url(#...).
  const clipId = `jar-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  // Starts empty and moves to "filled" one frame later, so the water rises
  // when the page loads; later changes (money added) rise the same way.
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(filled))
    return () => cancelAnimationFrame(frame)
  }, [filled])

  return (
    <svg className="jar" viewBox="0 0 120 150" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clipId}>
          <path d={JAR_PATH} />
        </clipPath>
      </defs>

      {/* light blue glass */}
      <path d={JAR_PATH} style={{ fill: 'var(--jar-glass)' }} />

      {/* the water, cut to the jar shape */}
      <g clipPath={`url(#${clipId})`}>
        <path
          className="jar-water"
          d={WATER_PATH}
          style={{ fill: 'var(--jar-fill)', transform: `translateY(${waterLevel(shown)}px)` }}
        />
      </g>

      {/* shine on the glass, then the glass outline */}
      <path d="M26 70V120" style={{ stroke: 'var(--jar-shine)' }} strokeWidth="4" strokeLinecap="round" />
      <path d={JAR_PATH} fill="none" style={{ stroke: 'var(--jar-edge)' }} strokeWidth="3" strokeLinejoin="round" />

      {/* lid with a lighter band */}
      <rect x="32" y="4" width="56" height="18" rx="5" style={{ fill: 'var(--jar-lid)' }} />
      <rect x="30" y="20" width="60" height="9" rx="3" style={{ fill: 'var(--jar-lid-band)' }} />

      {/* ribbon around the neck, a bow, and a little tag on a string */}
      <path d="M38 33H82" style={{ stroke: 'var(--jar-ribbon)' }} strokeWidth="4" strokeLinecap="round" />
      <path
        d="M80 33Q70 22 76 20Q82 20 80 33Q90 22 95 26Q98 32 80 33M80 33L74 46M80 33L88 45"
        fill="none"
        style={{ stroke: 'var(--jar-ribbon)' }}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M88 45Q92 52 92 58" fill="none" style={{ stroke: 'var(--jar-edge)' }} strokeWidth="1.5" />
      <g transform="rotate(-12 100 70)">
        <rect
          x="84"
          y="56"
          width="30"
          height="24"
          rx="4"
          style={{ fill: 'var(--jar-tag)', stroke: 'var(--jar-edge)' }}
          strokeWidth="1.5"
        />
        <circle cx="91" cy="62" r="2" style={{ fill: 'var(--jar-edge)' }} />
      </g>
    </svg>
  )
}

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
// Goals (inList): the jar's name is the title, and the card says whether it is the one on Home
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

  if (goal === null) {
    return (
      <section className="card home-card jar-card">
        <h2 className="card-title">
          <Icon name="goals" className="title-icon" />
          {t('savingsGoal.cardTitle')}
        </h2>
        <JarDrawing filled={0} />
        <p className="muted">{t('savingsGoal.noGoal')}</p>
        <div className="card-bottom">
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

  return (
    <section className={`card home-card jar-card jar-color-${goal.color}`}>
      {inList ? (
        <>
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
        </>
      ) : (
        <>
          <h2 className="card-title">
            <Icon name="goals" className="title-icon" />
            {t('savingsGoal.cardTitle')}
          </h2>
          <p className="goal-name">{goal.name}</p>
        </>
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
      </div>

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
    </section>
  )
}

export default SavingsJar
