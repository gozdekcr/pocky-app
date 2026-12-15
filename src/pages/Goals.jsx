import { useTranslation } from 'react-i18next'
import SavingsGoalForm from '../components/SavingsGoalForm.jsx'
import TargetForm from '../components/TargetForm.jsx'
import TargetGrid from '../components/TargetGrid.jsx'

function Goals({ transactions, targets, onSetTarget, savingsGoal, onSaveGoal }) {
  const { t } = useTranslation()

  return (
    <div className="stack">
      <h1>{t('pages.goals.title')}</h1>
      <SavingsGoalForm goal={savingsGoal} onSave={onSaveGoal} />
      <TargetForm targets={targets} onSetTarget={onSetTarget} />
      <TargetGrid transactions={transactions} targets={targets} />
    </div>
  )
}

export default Goals
