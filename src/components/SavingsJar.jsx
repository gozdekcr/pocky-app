import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { daysUntil, formatDate, formatMoney, parseAmount } from '../format.js'
import Modal from './Modal.jsx'
import SavingsGoalForm from './SavingsGoalForm.jsx'

// The glass jar, in SVG units: a short neck, round shoulders, straight sides, a flat bottom.
const JAR_PATH = 'M30 20V27Q14 31 14 48V114Q14 128 28 128H72Q86 128 86 114V48Q86 31 70 27V20Z'
const FILL_TOP = 22 // the coins reach the neck when the goal is reached
const FILL_BOTTOM = 128
const FILL_HEIGHT = FILL_BOTTOM - FILL_TOP

// A pile of coins that fills the whole jar: rows of flat coins, every other row shifted.
const COINS = []
for (let row = 0; ; row++) {
  const cy = FILL_BOTTOM - 4 - row * 7
  if (cy - 4 < FILL_TOP) break
  for (let cx = row % 2 === 0 ? 20 : 29; cx <= 80; cx += 18) {
    COINS.push({ key: `${row}-${cx}`, cx, cy })
  }
}

// Anything above 0 shows at least about one row of coins.
const MIN_VISIBLE = 0.08

// The drawing. "filled" is 0–1. The pile is pushed down by the empty part,
// and the jar shape cuts off everything outside it, so it looks like it fills up.
// Hidden from screen readers: the same numbers are written as text next to it.
function JarDrawing({ filled }) {
  // useId gives something like ":r1:"; only letters and numbers are safe in url(#...).
  const clipId = `jar-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const shown = filled > 0 ? Math.max(filled, MIN_VISIBLE) : 0
  const pileOffset = FILL_HEIGHT * (1 - shown)

  return (
    <svg className="jar" viewBox="0 0 100 132" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clipId}>
          <path d={JAR_PATH} />
        </clipPath>
      </defs>

      {/* empty glass */}
      <path d={JAR_PATH} fill="#FFFFFF" />

      {/* the coins, cut to the jar shape */}
      <g clipPath={`url(#${clipId})`}>
        <g className="jar-coins" style={{ transform: `translateY(${pileOffset}px)` }}>
          <rect x="0" y={FILL_TOP} width="100" height={FILL_HEIGHT} fill="#ADD8E6" />
          {COINS.map((coin) => (
            <ellipse
              key={coin.key}
              cx={coin.cx}
              cy={coin.cy}
              rx="9"
              ry="4"
              fill="#4682B4"
              stroke="#36648B"
              strokeWidth="1.5"
            />
          ))}
        </g>
      </g>

      {/* glass outline and lid */}
      <path d={JAR_PATH} fill="none" stroke="#4682B4" strokeWidth="4" strokeLinejoin="round" />
      <rect x="24" y="6" width="52" height="14" rx="4" fill="#4682B4" />
    </svg>
  )
}

// The form inside the "Add money" window.
function AddMoneyForm({ onDone }) {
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
    const amount = parseAmount(amountText)
    if (amount === null) {
      setErrorKey('savingsGoal.addMoney.errors.invalid')
      return
    }
    onDone(amount)
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p className="muted modal-intro">{t('savingsGoal.addMoney.hint')}</p>
      <label htmlFor="add-money-amount" className="field-label">
        {t('savingsGoal.addMoney.amountLabel')}
      </label>
      <input
        id="add-money-amount"
        className="input"
        type="text"
        inputMode="decimal"
        autoComplete="off"
        placeholder={t('savingsGoal.addMoney.amountPlaceholder')}
        value={amountText}
        onChange={(event) => setAmountText(event.target.value)}
        aria-invalid={errorKey !== ''}
        aria-describedby="add-money-message"
      />
      <button type="submit" className="button-primary">
        {t('savingsGoal.addMoney.submit')}
      </button>
      <div id="add-money-message">
        {errorKey && (
          <p className="message-error" role="alert">
            {t(errorKey)}
          </p>
        )}
      </div>
    </form>
  )
}

// The savings goal as a glass jar that fills with coins. Used on Home and Goals.
// "Add money" and "Edit goal" both open a modal right here, so no page change is needed.
function SavingsJar({ goal, onSaveGoal }) {
  const { t } = useTranslation()
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  // The last thing that happened, for the message at the bottom of the card:
  // { kind: 'added', ok, amount, total } | { kind: 'saved' | 'removed', ok }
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
    if (notice.kind === 'added') {
      return t('savingsGoal.addMoney.success', {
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
      {isEditOpen && <SavingsGoalForm goal={goal} onSave={onSaveGoal} onDone={handleEditDone} />}
    </Modal>
  )

  if (goal === null) {
    return (
      <section className="card home-card">
        <h2>{t('savingsGoal.cardTitle')}</h2>
        <div className="jar-summary">
          <JarDrawing filled={0} />
          <p className="muted">{t('savingsGoal.noGoal')}</p>
        </div>
        <div className="card-bottom">
          <button type="button" className="button-primary" aria-haspopup="dialog" onClick={openEdit}>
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

  function handleAddDone(amount) {
    // Round to kuruş, so 0.1 + 0.2 doesn't become 0.30000000000000004.
    const total = Math.round((goal.savedAmount + amount) * 100) / 100
    const ok = onSaveGoal({ ...goal, savedAmount: total })
    setNotice({ kind: 'added', ok, amount, total })
    setIsAddOpen(false)
  }

  return (
    <section className="card home-card">
      <h2>{t('savingsGoal.cardTitle')}</h2>
      <p className="goal-name">{goal.name}</p>

      {/* Jar on the left, the numbers next to it */}
      <div className="jar-summary">
        <JarDrawing filled={filled} />
        <div>
          <p className="jar-percent">{t('percent', { value: percent })}</p>
          <p className="jar-amounts">
            {t('savingsGoal.savedOf', {
              saved: formatMoney(goal.savedAmount),
              target: formatMoney(goal.targetAmount),
            })}
          </p>
        </div>
      </div>

      <p className="muted">{statusText}</p>
      <p className="muted">{t('savingsGoal.targetDate', { date: formatDate(goal.targetDate) })}</p>
      {goal.note && <p className="goal-note">{t('savingsGoal.noteQuote', { note: goal.note })}</p>}

      {/* Pushed to the bottom, so both cards in the row end at the same line */}
      <div className="card-bottom">
        <div className="button-row">
          <button
            type="button"
            className="button-primary"
            aria-haspopup="dialog"
            onClick={() => {
              setNotice(null)
              setIsAddOpen(true)
            }}
          >
            {t('savingsGoal.addMoney.open')}
          </button>
          <button type="button" className="button-secondary" aria-haspopup="dialog" onClick={openEdit}>
            {t('savingsGoal.editLink')}
          </button>
        </div>
        {noticeLine}
      </div>

      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title={t('savingsGoal.addMoney.title')}>
        {/* Only on the page while open, so it always starts empty */}
        {isAddOpen && <AddMoneyForm onDone={handleAddDone} />}
      </Modal>
      {editModal}
    </section>
  )
}

export default SavingsJar
