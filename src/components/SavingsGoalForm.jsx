import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  amountToInput,
  isValidDateString,
  parseAmount,
  parseOptionalAmount,
  todayString,
} from '../format.js'
import { DEFAULT_JAR_COLOR, JAR_COLORS } from '../jarColors.js'
import { createId } from '../storage.js'

const NAME_MAX = 60
const NOTE_MAX = 200

// Create, change or remove one savings jar (a goal). goal = null creates a new one.
// Shown inside a modal (SavingsJar.jsx, Goals.jsx). After saving or removing, onDone tells the card
// what happened: { kind: 'saved' | 'removed', ok }, and the card closes the modal.
// onDelete(id) removes the jar; only needed when editing.
function SavingsGoalForm({ goal, onSave, onDelete, onDone }) {
  const { t } = useTranslation()
  // Start the boxes with the current goal, so editing is easy.
  const [name, setName] = useState(goal?.name ?? '')
  const [targetText, setTargetText] = useState(goal ? amountToInput(goal.targetAmount) : '')
  const [savedText, setSavedText] = useState(goal?.savedAmount ? amountToInput(goal.savedAmount) : '')
  const [date, setDate] = useState(goal?.targetDate ?? '')
  const [note, setNote] = useState(goal?.note ?? '')
  const [color, setColor] = useState(goal?.color ?? DEFAULT_JAR_COLOR)
  const [isConfirmingRemove, setIsConfirmingRemove] = useState(false)
  // Translation keys, so messages follow a language change.
  const [errorKey, setErrorKey] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setIsConfirmingRemove(false)

    const targetAmount = parseAmount(targetText)
    const savedAmount = parseOptionalAmount(savedText)

    if (name.trim() === '') {
      setErrorKey('savingsGoal.errors.noName')
      return
    }
    if (targetText.trim() === '') {
      setErrorKey('savingsGoal.errors.targetEmpty')
      return
    }
    if (targetAmount === null) {
      setErrorKey('savingsGoal.errors.targetInvalid')
      return
    }
    if (savedAmount === null) {
      setErrorKey('savingsGoal.errors.savedInvalid')
      return
    }
    if (!isValidDateString(date)) {
      setErrorKey('savingsGoal.errors.noDate')
      return
    }
    // "YYYY-MM-DD" strings sort like dates, so a simple comparison works.
    if (date < todayString()) {
      setErrorKey('savingsGoal.errors.pastDate')
      return
    }

    const saved = onSave({
      // A new jar gets a new id; an edited jar keeps its own.
      id: goal?.id ?? createId(),
      name: name.trim(),
      targetAmount,
      savedAmount,
      targetDate: date,
      note: note.trim(),
      color,
    })
    onDone({ kind: 'saved', ok: saved })
  }

  function handleRemove() {
    const saved = onDelete(goal.id)
    onDone({ kind: 'removed', ok: saved })
  }

  // Which box the current error is about, so only that one is marked red.
  const invalid = {
    name: errorKey === 'savingsGoal.errors.noName',
    target: errorKey === 'savingsGoal.errors.targetEmpty' || errorKey === 'savingsGoal.errors.targetInvalid',
    saved: errorKey === 'savingsGoal.errors.savedInvalid',
    date: errorKey === 'savingsGoal.errors.noDate' || errorKey === 'savingsGoal.errors.pastDate',
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="goal-name" className="field-label">
        {t('savingsGoal.form.nameLabel')}
      </label>
      <input
        id="goal-name"
        className="input"
        type="text"
        autoComplete="off"
        maxLength={NAME_MAX}
        placeholder={t('savingsGoal.form.namePlaceholder')}
        value={name}
        onChange={(event) => setName(event.target.value)}
        aria-invalid={invalid.name}
        aria-describedby="goal-message"
      />

      <label htmlFor="goal-target" className="field-label">
        {t('savingsGoal.form.targetLabel')}
      </label>
      <input
        id="goal-target"
        className="input"
        type="text"
        inputMode="decimal"
        autoComplete="off"
        placeholder={t('savingsGoal.form.targetPlaceholder')}
        value={targetText}
        onChange={(event) => setTargetText(event.target.value)}
        aria-invalid={invalid.target}
        aria-describedby="goal-message"
      />

      <label htmlFor="goal-saved" className="field-label">
        {t('savingsGoal.form.savedLabel')}
      </label>
      <p id="goal-saved-hint" className="muted field-hint">
        {t('savingsGoal.form.savedHint')}
      </p>
      <input
        id="goal-saved"
        className="input"
        type="text"
        inputMode="decimal"
        autoComplete="off"
        placeholder={t('savingsGoal.form.savedPlaceholder')}
        value={savedText}
        onChange={(event) => setSavedText(event.target.value)}
        aria-invalid={invalid.saved}
        aria-describedby="goal-saved-hint goal-message"
      />

      <label htmlFor="goal-date" className="field-label">
        {t('savingsGoal.form.dateLabel')}
      </label>
      <input
        id="goal-date"
        className="input"
        type="date"
        min={todayString()}
        value={date}
        onChange={(event) => setDate(event.target.value)}
        aria-invalid={invalid.date}
        aria-describedby="goal-message"
      />

      <label htmlFor="goal-note" className="field-label">
        {t('savingsGoal.form.noteLabel')}
      </label>
      <textarea
        id="goal-note"
        className="input textarea"
        rows={3}
        maxLength={NOTE_MAX}
        placeholder={t('savingsGoal.form.notePlaceholder')}
        value={note}
        onChange={(event) => setNote(event.target.value)}
      />

      {/* Jar color: a dot in that color and its name, so the color isn't the only signal */}
      <p id="goal-color-label" className="field-label">
        {t('savingsGoal.form.colorLabel')}
      </p>
      <div className="chips jar-color-chips" role="group" aria-labelledby="goal-color-label">
        {JAR_COLORS.map((key) => (
          <button
            key={key}
            type="button"
            className={`chip jar-color-${key}`}
            aria-pressed={color === key}
            onClick={() => setColor(key)}
          >
            <span className="chip-dot jar-color-dot" aria-hidden="true" />
            {t(`savingsGoal.colors.${key}`)}
          </button>
        ))}
      </div>

      <div className="button-row">
        <button type="submit" className="button-primary">
          {t('savingsGoal.form.save')}
        </button>
        {goal !== null && !isConfirmingRemove && (
          <button
            type="button"
            className="button-secondary"
            onClick={() => setIsConfirmingRemove(true)}
          >
            {t('savingsGoal.form.remove')}
          </button>
        )}
      </div>

      {/* Asks first, so a wrong tap doesn't delete the goal */}
      {isConfirmingRemove && (
        <div className="transaction-confirm">
          <p className="transaction-confirm-text">{t('savingsGoal.form.confirmRemove')}</p>
          <div className="button-row">
            <button type="button" className="button-danger" onClick={handleRemove}>
              {t('savingsGoal.form.confirmYes')}
            </button>
            <button type="button" className="button-secondary" onClick={() => setIsConfirmingRemove(false)}>
              {t('savingsGoal.form.cancel')}
            </button>
          </div>
        </div>
      )}

      <div id="goal-message">
        {errorKey && (
          <p className="message-error" role="alert">
            {t(errorKey)}
          </p>
        )}
      </div>
    </form>
  )
}

export default SavingsGoalForm
