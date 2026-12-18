import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../format.js'
import Icon from './icons.jsx'
import { getCurrentPeriodKey, getPeriodSpending } from '../period.js'

// Home: how much of the current period's target is spent.
// period = the week or the month (period.js), as chosen in Settings.
function TargetCard({ period, transactions, targets }) {
  const { t } = useTranslation()
  // Texts that name the period ("this week") live under target.<period id>.
  const periodText = `target.${period.id}`
  const periodKey = getCurrentPeriodKey(period)
  const target = targets[periodKey]

  if (target === undefined) {
    return (
      <section className="card home-card">
        <h2 className="card-title">
          <Icon name="calendar" className="title-icon" />
          {t(`${periodText}.title`)}
        </h2>
        <p className="muted">{t(`${periodText}.noTarget`)}</p>
        <div className="card-bottom">
          <Link to="/goals" className="link">
            {t('target.setTargetLink')}
          </Link>
        </div>
      </section>
    )
  }

  const spent = getPeriodSpending(period, transactions, periodKey)
  const isOver = spent > target
  const filledPercent = Math.min(100, (spent / target) * 100)

  return (
    <section className="card home-card">
      <h2 className="card-title">
        <Icon name="calendar" className="title-icon" />
        {t(`${periodText}.title`)}
      </h2>

      {/* Screen readers get the full sentence; the "/" layout below is only visual */}
      <p className="visually-hidden">
        {t('target.spentOf', { spent: formatMoney(spent), target: formatMoney(target) })}
      </p>
      <p className="target-amount" aria-hidden="true">
        <span className="target-spent">{formatMoney(spent)}</span>
        <span className="target-of">{t('target.ofTarget', { target: formatMoney(target) })}</span>
      </p>

      {/* The bar repeats the numbers above, so screen readers can skip it */}
      <div className="progress" aria-hidden="true">
        <div
          className={isOver ? 'progress-fill progress-over' : 'progress-fill'}
          style={{ width: `${filledPercent}%` }}
        />
      </div>

      {/* Pushed to the bottom, so both cards in the row end at the same line */}
      <div className="card-bottom">
        {isOver ? (
          <p className="message-warning">
            {t(`${periodText}.over`, { amount: formatMoney(spent - target) })}
          </p>
        ) : (
          <p className="muted">
            {t(`${periodText}.left`, { amount: formatMoney(target - spent) })}
          </p>
        )}
      </div>
    </section>
  )
}

export default TargetCard
