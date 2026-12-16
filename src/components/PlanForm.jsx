import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { amountToInput, formatMoney, parseAmount } from '../format.js'
import { createId } from '../storage.js'
import Icon from './icons.jsx'

const NAME_MAX = 40
const ITEM_NAME_MAX = 60

// An empty item row of the form. amountText is what the user typed.
function emptyRow() {
  return { id: createId(), name: '', amountText: '' }
}

// Simulator: create a plan, or change, rename or delete one. Shown inside a modal.
// plan = null makes a new plan. The total and what would be left are shown while typing.
// After saving or deleting, onDone tells the page what happened, and the page closes the modal.
function PlanForm({ plan, net, onSave, onDelete, onDone }) {
  const { t } = useTranslation()
  const [name, setName] = useState(plan?.name ?? '')
  // Existing items, or one empty row for a new plan.
  const [rows, setRows] = useState(() =>
    plan
      ? plan.items.map((item) => ({ id: item.id, name: item.name, amountText: amountToInput(item.amount) }))
      : [emptyRow()],
  )
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
  // { key, row } with a translation key, so messages follow a language change.
  // row is the row number (1, 2, 3...) for row errors, or null.
  const [error, setError] = useState(null)

  function updateRow(id, field, value) {
    setRows(rows.map((row) => (row.id === id ? { ...row, [field]: value } : row)))
  }

  // The last row can't be removed; it is emptied instead, so there is always one to type in.
  function removeRow(id) {
    setRows(rows.length === 1 ? [emptyRow()] : rows.filter((row) => row.id !== id))
  }

  // Live total: only rows with a valid amount count.
  const total = rows.reduce((sum, row) => sum + (parseAmount(row.amountText) ?? 0), 0)

  function handleSubmit(event) {
    event.preventDefault()
    setIsConfirmingDelete(false)

    if (name.trim() === '') {
      setError({ key: 'plans.errors.noName', row: null })
      return
    }

    const items = []
    for (const [index, row] of rows.entries()) {
      const rowName = row.name.trim()
      const amountText = row.amountText.trim()
      // A row with nothing in it is simply skipped.
      if (rowName === '' && amountText === '') continue
      if (rowName === '') {
        setError({ key: 'plans.errors.rowNoName', row: index + 1 })
        return
      }
      if (amountText === '') {
        setError({ key: 'plans.errors.rowNoAmount', row: index + 1 })
        return
      }
      const amount = parseAmount(amountText)
      if (amount === null) {
        setError({ key: 'plans.errors.rowInvalid', row: index + 1 })
        return
      }
      items.push({ id: row.id, name: rowName, amount })
    }

    if (items.length === 0) {
      setError({ key: 'plans.errors.noItems', row: null })
      return
    }

    const saved = { id: plan?.id ?? createId(), name: name.trim(), items }
    // The plan changes on the page even if saving to the browser failed, so the modal closes either way.
    const ok = onSave(saved)
    onDone({ kind: plan ? 'updated' : 'created', name: saved.name, ok })
  }

  function handleDelete() {
    const ok = onDelete(plan.id)
    onDone({ kind: 'deleted', name: plan.name, ok })
  }

  const left = net - total

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="plan-name" className="field-label">
        {t('plans.nameLabel')}
      </label>
      <input
        id="plan-name"
        className="input"
        type="text"
        autoComplete="off"
        maxLength={NAME_MAX}
        placeholder={t('plans.namePlaceholder')}
        value={name}
        onChange={(event) => setName(event.target.value)}
        aria-invalid={error?.key === 'plans.errors.noName'}
        aria-describedby="plan-message"
      />

      {/* One row per item: what it is and how much. Labels are hidden but read out. */}
      <p className="field-label">{t('plans.itemsLabel')}</p>
      <ul className="plan-rows">
        {rows.map((row, index) => {
          const hasError = error?.row === index + 1
          return (
            <li key={row.id} className="plan-row">
              <label htmlFor={`plan-item-${row.id}`} className="visually-hidden">
                {t('plans.itemName', { row: index + 1 })}
              </label>
              <input
                id={`plan-item-${row.id}`}
                className="input plan-row-name"
                type="text"
                autoComplete="off"
                maxLength={ITEM_NAME_MAX}
                placeholder={t('plans.itemPlaceholder')}
                value={row.name}
                onChange={(event) => updateRow(row.id, 'name', event.target.value)}
                aria-invalid={hasError && error.key === 'plans.errors.rowNoName'}
                aria-describedby="plan-message"
              />
              <label htmlFor={`plan-amount-${row.id}`} className="visually-hidden">
                {t('plans.itemAmount', { row: index + 1 })}
              </label>
              <input
                id={`plan-amount-${row.id}`}
                className="input plan-row-amount"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder={t('plans.amountPlaceholder')}
                value={row.amountText}
                onChange={(event) => updateRow(row.id, 'amountText', event.target.value)}
                aria-invalid={hasError && error.key !== 'plans.errors.rowNoName'}
                aria-describedby="plan-message"
              />
              <button
                type="button"
                className="button-secondary plan-row-remove"
                aria-label={t('plans.removeItem', { row: index + 1 })}
                onClick={() => removeRow(row.id)}
              >
                <Icon name="close" className="button-icon" />
              </button>
            </li>
          )
        })}
      </ul>
      <button type="button" className="button-secondary" onClick={() => setRows([...rows, emptyRow()])}>
        {t('plans.addItem')}
      </button>

      {/* Live summary while typing */}
      <dl className="plan-summary plan-summary-form">
        <div>
          <dt>{t('plans.total')}</dt>
          <dd>{formatMoney(total)}</dd>
        </div>
        <div className="plan-summary-left">
          <dt>{t('plans.left')}</dt>
          <dd>{formatMoney(left)}</dd>
        </div>
      </dl>

      <button type="submit" className="button-primary">
        {t(plan ? 'plans.save' : 'plans.create')}
      </button>

      <div id="plan-message">
        {error && (
          <p className="message-error" role="alert">
            {t(error.key, { row: error.row })}
          </p>
        )}
      </div>

      {/* Deleting is set apart at the bottom, and asks first so a wrong tap doesn't delete anything */}
      {plan && (
        <div className="modal-danger-zone">
          {isConfirmingDelete ? (
            <div className="transaction-confirm">
              <p className="transaction-confirm-text">{t('plans.confirmDelete')}</p>
              <div className="button-row">
                <button type="button" className="button-danger" onClick={handleDelete}>
                  {t('plans.confirmYes')}
                </button>
                <button type="button" className="button-secondary" onClick={() => setIsConfirmingDelete(false)}>
                  {t('plans.cancel')}
                </button>
              </div>
            </div>
          ) : (
            <button type="button" className="button-danger-outline" onClick={() => setIsConfirmingDelete(true)}>
              {t('plans.delete')}
            </button>
          )}
        </div>
      )}
    </form>
  )
}

export default PlanForm
