import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { daysUntil, formatDate, formatMoney } from '../format.js'

// Home: how close the user is to their savings goal.
function SavingsGoalCard({ goal }) {
  const { t } = useTranslation()

  if (goal === null) {
    return (
      <section className="card">
        <h2>{t('savingsGoal.cardTitle')}</h2>
        <p className="muted">{t('savingsGoal.noGoal')}</p>
        <Link to="/goals" className="link">
          {t('savingsGoal.setGoalLink')}
        </Link>
      </section>
    )
  }

  const left = goal.targetAmount - goal.savedAmount
  const isReached = left <= 0
  const days = daysUntil(goal.targetDate)
  const filledPercent = Math.min(100, (goal.savedAmount / goal.targetAmount) * 100)

  // One line about where the user stands; the first case that fits wins.
  let statusText
  if (isReached) {
    statusText = t('savingsGoal.reached')
  } else if (days < 0) {
    statusText = t('savingsGoal.pastDue', { amount: formatMoney(left) })
  } else if (days === 0) {
    statusText = t('savingsGoal.dueToday', { amount: formatMoney(left) })
  } else {
    statusText = t('savingsGoal.left', { amount: formatMoney(left), count: days })
  }

  return (
    <section className="card">
      <h2>{t('savingsGoal.cardTitle')}</h2>
      <p className="goal-name">{goal.name}</p>
      <p className="target-amount">
        {t('savingsGoal.savedOf', {
          saved: formatMoney(goal.savedAmount),
          target: formatMoney(goal.targetAmount),
        })}
      </p>

      {/* The bar repeats the numbers above, so screen readers can skip it */}
      <div className="progress" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${filledPercent}%` }} />
      </div>

      <p className="muted">{statusText}</p>
      <p className="muted">{t('savingsGoal.targetDate', { date: formatDate(goal.targetDate) })}</p>
      {goal.note && <p className="goal-note">{t('savingsGoal.noteQuote', { note: goal.note })}</p>}

      <Link to="/goals" className="link">
        {t('savingsGoal.editLink')}
      </Link>
    </section>
  )
}

export default SavingsGoalCard
