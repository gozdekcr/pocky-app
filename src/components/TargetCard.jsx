import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../format.js'
import { TARGET_PERIOD, getCurrentPeriodKey, getPeriodSpending } from '../period.js'

// Home: how much of the current period's target is spent.
function TargetCard({ transactions, targets }) {
  const { t } = useTranslation()
  // Texts that name the period ("this week") live under target.<period id>.
  const periodText = `target.${TARGET_PERIOD.id}`
  const periodKey = getCurrentPeriodKey()
  const target = targets[periodKey]

  if (target === undefined) {
    return (
      <section className="card">
        <h2>{t(`${periodText}.title`)}</h2>
        <p className="muted">{t(`${periodText}.noTarget`)}</p>
        <Link to="/goals" className="link">
          {t('target.setTargetLink')}
        </Link>
      </section>
    )
  }

  const spent = getPeriodSpending(transactions, periodKey)
  const isOver = spent > target
  const filledPercent = Math.min(100, (spent / target) * 100)

  return (
    <section className="card">
      <h2>{t(`${periodText}.title`)}</h2>
      <p className="target-amount">
        {t('target.spentOf', { spent: formatMoney(spent), target: formatMoney(target) })}
      </p>

      {/* The bar repeats the numbers above, so screen readers can skip it */}
      <div className="progress" aria-hidden="true">
        <div
          className={isOver ? 'progress-fill progress-over' : 'progress-fill'}
          style={{ width: `${filledPercent}%` }}
        />
      </div>

      {isOver ? (
        <p className="message-warning">
          {t(`${periodText}.over`, { amount: formatMoney(spent - target) })}
        </p>
      ) : (
        <p className="muted">
          {t(`${periodText}.left`, { amount: formatMoney(target - spent) })}
        </p>
      )}
    </section>
  )
}

export default TargetCard
