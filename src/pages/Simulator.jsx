import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from '../components/icons.jsx'
import Modal from '../components/Modal.jsx'
import PlanCard from '../components/PlanCard.jsx'
import PlanCompare from '../components/PlanCompare.jsx'
import PlanForm from '../components/PlanForm.jsx'
import { todayString } from '../format.js'
import { getNetThisMonth } from '../plans.js'

// Spending simulator: named "what if" plans (e.g. "New year", "January"). Each plan lists
// items and amounts, and shows what would be left of this month's net money.
// Plans are saved on their own (App.jsx); they never change real transactions.
// Creating, editing, renaming and deleting happen in a modal (PlanForm).
// "Compare": tick 2 or 3 plans to see them side by side (PlanCompare). The choice is not saved.
// At most this many plans side by side, so the table stays readable.
const MAX_COMPARE = 3

function Simulator({ transactions, plans, onSavePlan, onDeletePlan }) {
  const { t } = useTranslation()
  // The modal: null (closed), 'new', or the id of the plan being edited.
  const [openPlan, setOpenPlan] = useState(null)
  // What just happened, for the message above the plans: { kind, name, ok }
  const [result, setResult] = useState(null)
  const [isComparing, setIsComparing] = useState(false)
  // The ids of the plans ticked for comparing, at most MAX_COMPARE.
  const [selectedIds, setSelectedIds] = useState([])

  const net = getNetThisMonth(transactions, todayString())
  const editing = openPlan && openPlan !== 'new' ? (plans.find((plan) => plan.id === openPlan) ?? null) : null
  const isOpen = openPlan === 'new' || editing !== null

  // Only plans that still exist (one may have been deleted while it was ticked).
  const selected = plans.filter((plan) => selectedIds.includes(plan.id))
  const isFull = selected.length >= MAX_COMPARE

  function toggleCompare() {
    setIsComparing(!isComparing)
    setSelectedIds([])
  }

  function toggleSelect(id) {
    setSelectedIds(selectedIds.includes(id) ? selectedIds.filter((item) => item !== id) : [...selectedIds, id])
  }

  function open(id) {
    setResult(null)
    setOpenPlan(id)
  }

  function handleDone(next) {
    setResult(next)
    setOpenPlan(null)
  }

  return (
    <div className="stack">
      <div>
        <div className="page-heading">
          <h1>{t('pages.simulator.title')}</h1>
          {/* Comparing needs at least two plans */}
          {plans.length >= 2 && (
            <button
              type="button"
              className={isComparing ? 'button-primary' : 'button-secondary'}
              aria-pressed={isComparing}
              onClick={toggleCompare}
            >
              {t(isComparing ? 'plans.compare.stop' : 'plans.compare.start')}
            </button>
          )}
        </div>
        <p className="muted page-intro">{t('plans.intro')}</p>
      </div>

      {/* Compare mode: a hint, or the table once 2-3 plans are ticked. Read out when it changes. */}
      {isComparing && plans.length >= 2 && (
        <div aria-live="polite">
          {selected.length >= 2 ? (
            <PlanCompare plans={selected} net={net} />
          ) : (
            <p className="muted plan-compare-hint">
              {t(selected.length === 0 ? 'plans.compare.pick' : 'plans.compare.pickOneMore')}
            </p>
          )}
          {isFull && <p className="muted plan-compare-limit">{t('plans.compare.limit', { count: MAX_COMPARE })}</p>}
        </div>
      )}

      {result && (
        <p className={result.ok ? 'message-success' : 'message-error'} role="status">
          {t(result.ok ? `plans.${result.kind}` : `plans.errors.${result.kind}Failed`, { name: result.name })}
        </p>
      )}

      {plans.length === 0 && <p className="muted">{t('plans.empty')}</p>}

      <div className="plans-grid">
        {/* The "new plan" card comes first, with a dashed edge like an empty page */}
        <button type="button" className="plan-new" aria-haspopup="dialog" onClick={() => open('new')}>
          <Icon name="plus" className="plan-new-plus" />
          <span className="plan-new-title">{t('plans.newTitle')}</span>
          <span className="muted plan-new-text">{t('plans.newText')}</span>
        </button>

        {plans.map((plan, index) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            net={net}
            colorIndex={index % 3}
            onEdit={open}
            selectable={isComparing && plans.length >= 2}
            selected={selectedIds.includes(plan.id)}
            selectDisabled={isFull && !selectedIds.includes(plan.id)}
            onToggleSelect={toggleSelect}
          />
        ))}
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => setOpenPlan(null)}
        title={t(editing ? 'plans.editTitle' : 'plans.newTitle')}
      >
        {/* key: another plan (or a new one) starts the form fresh */}
        {isOpen && (
          <PlanForm
            key={openPlan}
            plan={editing}
            net={net}
            onSave={onSavePlan}
            onDelete={onDeletePlan}
            onDone={handleDone}
          />
        )}
      </Modal>
    </div>
  )
}

export default Simulator
