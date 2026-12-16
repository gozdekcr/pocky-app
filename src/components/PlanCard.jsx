import { useTranslation } from 'react-i18next'
import { formatMoney } from '../format.js'
import { getPlanTotal } from '../plans.js'

// Simulator: one plan, like a paper-clipped note (docs/design/simulator-plans.png).
// The name sits on a colored label; inside: the items as a table, then a note-paper box
// with the total and what is left of this month's net money if the plan is followed.
// colorIndex picks the label color (0, 1 or 2), so plans next to each other differ.
// In compare mode (selectable) a checkbox in front of the name adds the plan to the comparison.
function PlanCard({ plan, net, colorIndex, onEdit, selectable, selected, selectDisabled, onToggleSelect }) {
  const { t } = useTranslation()
  const total = getPlanTotal(plan)
  const left = net - total

  return (
    <article className={`card plan-card plan-color-${colorIndex}${selected ? ' plan-card-selected' : ''}`}>
      {/* Decoration: a paper clip on the top edge */}
      <svg className="plan-clip" viewBox="0 0 24 48" aria-hidden="true" focusable="false">
        <path d="M8 30V10a4 4 0 0 1 8 0v24a6 6 0 0 1-12 0V14" />
      </svg>

      <div className="plan-card-top">
        <div className="plan-card-name">
          {selectable && (
            <input
              type="checkbox"
              className="plan-select"
              checked={selected}
              disabled={selectDisabled}
              aria-label={t('plans.compare.add', { name: plan.name })}
              onChange={() => onToggleSelect(plan.id)}
            />
          )}
          <h2 className="plan-label">{plan.name}</h2>
        </div>
        <button
          type="button"
          className="button-secondary plan-edit"
          aria-haspopup="dialog"
          aria-label={t('plans.editLabel', { name: plan.name })}
          onClick={() => onEdit(plan.id)}
        >
          {t('plans.edit')}
        </button>
      </div>

      <table className="plan-table">
        <thead>
          <tr>
            <th scope="col">{t('plans.itemColumn')}</th>
            <th scope="col">{t('plans.amountColumn')}</th>
          </tr>
        </thead>
        <tbody>
          {plan.items.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{formatMoney(item.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Note-paper summary box */}
      <dl className="plan-summary">
        <div>
          <dt>{t('plans.net')}</dt>
          <dd>{formatMoney(net)}</dd>
        </div>
        <div>
          <dt>{t('plans.total')}</dt>
          <dd>{formatMoney(total)}</dd>
        </div>
        <div className="plan-summary-left">
          <dt>{t('plans.left')}</dt>
          <dd>{formatMoney(left)}</dd>
        </div>
      </dl>
      {left < 0 && <p className="plan-over">{t('plans.over', { amount: formatMoney(-left) })}</p>}
    </article>
  )
}

export default PlanCard
