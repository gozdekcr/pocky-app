import { useTranslation } from 'react-i18next'
import SavingsJar from '../components/SavingsJar.jsx'
import TargetForm from '../components/TargetForm.jsx'
import TargetGrid from '../components/TargetGrid.jsx'

// Desktop: the savings jar and the weekly target form side by side, the grid below.
// Mobile: one column in this order.
function Goals({ transactions, targets, onSetTarget, savingsGoal, onSaveGoal }) {
  const { t } = useTranslation()

  return (
    <div className="stack">
      <h1>{t('pages.goals.title')}</h1>
      <div className="card-pair">
        <SavingsJar goal={savingsGoal} onSaveGoal={onSaveGoal} />
        <TargetForm targets={targets} onSetTarget={onSetTarget} />
      </div>
      <TargetGrid transactions={transactions} targets={targets} />
    </div>
  )
}

export default Goals
