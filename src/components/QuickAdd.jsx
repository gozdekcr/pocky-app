import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CATEGORIES, INCOME_SOURCES } from '../categories.js'
import {
  formatDate,
  formatDayMonth,
  formatMoney,
  isValidDateString,
  parseAmount,
  todayString,
} from '../format.js'
import { getDelayDays } from '../goalDelay.js'
import { createId } from '../storage.js'
import Icon from './icons.jsx'

// The chips of each tab. The first one is selected until the user picks another.
const CHOICES = {
  expense: CATEGORIES.map((category) => category.key),
  income: INCOME_SOURCES,
}

// Home: add an expense or an income in a few taps.
// monthlySaving = this month's net, goal = the savings goal (or null). They are used for
// the "this expense delays your goal by N days" line after an expense is added.
function QuickAdd({ onAdd, monthlySaving, goal }) {
  const { t } = useTranslation()
  const [type, setType] = useState('expense') // 'expense' | 'income'
  const [amountText, setAmountText] = useState('')
  const [choice, setChoice] = useState(CHOICES.expense[0]) // category or income source
  const [date, setDate] = useState(todayString)
  // We store translation keys, not text, so messages follow a language change.
  const [errorKey, setErrorKey] = useState('')
  const [added, setAdded] = useState(null) // the last added item, for the success message
  const dateInputRef = useRef(null)

  const amount = parseAmount(amountText)
  const hasAmount = amount !== null
  // Typed something, but it isn't a number we can use (e.g. "abc" or "0").
  const showAmountHint = amountText.trim() !== '' && !hasAmount
  const isToday = date === todayString()

  function switchType(nextType) {
    if (nextType === type) return
    setType(nextType)
    setChoice(CHOICES[nextType][0])
    setErrorKey('')
    setAdded(null)
  }

  // Opens the browser's own date picker. Older browsers without showPicker
  // get the hidden date box focused instead, where the keyboard still works.
  function openDatePicker() {
    const input = dateInputRef.current
    try {
      input.showPicker()
    } catch {
      input.focus()
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    setAdded(null)
    if (!hasAmount) return // the button is disabled then, but Enter can still submit

    // "YYYY-MM-DD" strings sort like dates, so a simple comparison works.
    if (!isValidDateString(date) || date > todayString()) {
      setErrorKey('quickAdd.errors.badDate')
      return
    }

    const item =
      type === 'expense'
        ? { id: createId(), type, amount, category: choice, date }
        : { id: createId(), type, amount, source: choice, date }
    const saved = onAdd(item)

    setErrorKey(saved ? '' : type === 'expense' ? 'quickAdd.errors.saveFailed' : 'income.errors.saveFailed')
    // monthlySaving is still the net from before this expense (the page updates after),
    // which is the number the delay is based on.
    setAdded({ type, amount, choice, date, savingBefore: monthlySaving })
    setAmountText('')
    setChoice(CHOICES[type][0])
    // The tab and the date stay, so several items from the same day are quick to add.
  }

  // The goal delay line under the success message, or null when it doesn't apply:
  // only for expenses, and only while there is a goal that isn't reached yet.
  function delayLine() {
    if (added.type !== 'expense' || goal === null || goal.savedAmount >= goal.targetAmount) return null
    const days = getDelayDays(added.amount, added.savingBefore)
    if (days === null) return t('goalDelay.noSaving')
    return `${t('goalDelay.days', { count: days })} ${t('goalDelay.basis', {
      amount: formatMoney(added.savingBefore),
    })}`
  }

  // The name of a chip: a category for expenses, a source for income.
  function choiceLabel(key, forType = type) {
    return forType === 'expense' ? t(`categories.${key}`) : t(`incomeSources.${key}`)
  }

  const delayText = added && !errorKey ? delayLine() : null

  return (
    <section className="card quick-add-card">
      {/* Navy band with the title and a wavy bottom edge, like the reference design */}
      <div className="card-band">
        <h2>{t('quickAdd.title')}</h2>
        <svg className="band-wave" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 0H400V6C340 20 280 4 210 10S90 20 0 8Z" />
        </svg>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* Two tabs: expense or income */}
        <div className="segmented" role="group" aria-label={t('quickAdd.typeLabel')}>
          {['expense', 'income'].map((key) => (
            <button
              key={key}
              type="button"
              className="segmented-option"
              aria-pressed={type === key}
              onClick={() => switchType(key)}
            >
              {t(key === 'expense' ? 'quickAdd.tabExpense' : 'quickAdd.tabIncome')}
            </button>
          ))}
        </div>

        {/* Big amount box with "TL" inside it */}
        <label htmlFor="quick-add-amount" className="visually-hidden">
          {t('quickAdd.amountLabel')}
        </label>
        <div className="amount-field">
          <input
            id="quick-add-amount"
            className="amount-input"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder={t('quickAdd.amountPlaceholder')}
            value={amountText}
            onChange={(event) => {
              setAmountText(event.target.value)
              setAdded(null)
            }}
            aria-invalid={showAmountHint}
            aria-describedby="quick-add-message"
          />
          <span className="amount-suffix" aria-hidden="true">
            TL
          </span>
        </div>

        <p id="quick-add-choice-label" className="field-label">
          {t(type === 'expense' ? 'quickAdd.categoryLabel' : 'income.sourceLabel')}
        </p>
        <div className="chips" role="group" aria-labelledby="quick-add-choice-label">
          {CHOICES[type].map((key) => (
            <button
              key={key}
              type="button"
              className="chip"
              aria-pressed={choice === key}
              onClick={() => setChoice(key)}
            >
              <Icon name={key} />
              {choiceLabel(key)}
            </button>
          ))}
        </div>

        {/* Date row: shows "Today, 15 Dec"; tapping it opens the date picker */}
        <button
          type="button"
          className="date-row"
          onClick={openDatePicker}
          aria-label={t('quickAdd.changeDate', {
            date: isToday ? t('quickAdd.today', { date: formatDayMonth(date) }) : formatDate(date),
          })}
        >
          <Icon name="calendar" />
          <span>{isToday ? t('quickAdd.today', { date: formatDayMonth(date) }) : formatDate(date)}</span>
          <Icon name="chevronDown" className="chip-icon date-chevron" />
        </button>
        <input
          ref={dateInputRef}
          className="visually-hidden"
          type="date"
          tabIndex={-1}
          aria-hidden="true"
          max={todayString()}
          value={date}
          onChange={(event) => {
            // Clearing the box gives ""; keep the last real date then.
            if (event.target.value) setDate(event.target.value)
          }}
        />

        <button type="submit" className="button-accent quick-add-submit" disabled={!hasAmount}>
          {hasAmount ? t('quickAdd.submit') : t('quickAdd.enterAmount')}
        </button>

        <div id="quick-add-message">
          {showAmountHint && <p className="message-error">{t('quickAdd.errors.invalid')}</p>}
          {errorKey && (
            <p className="message-error" role="alert">
              {t(errorKey)}
            </p>
          )}
          {added && !errorKey && (
            <div role="status">
              <p className="message-success">
                {added.type === 'expense'
                  ? t('quickAdd.success', {
                      amount: formatMoney(added.amount),
                      category: choiceLabel(added.choice, 'expense'),
                    })
                  : t('income.success', {
                      source: choiceLabel(added.choice, 'income'),
                      amount: formatMoney(added.amount),
                      date: formatDate(added.date),
                    })}
              </p>
              {delayText && <p className="muted delay-note">{delayText}</p>}
            </div>
          )}
        </div>
      </form>
    </section>
  )
}

export default QuickAdd
