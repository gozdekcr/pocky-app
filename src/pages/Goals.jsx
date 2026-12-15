import { useTranslation } from 'react-i18next'
import SavingsJar from '../components/SavingsJar.jsx'
import TargetForm from '../components/TargetForm.jsx'
import TargetGrid from '../components/TargetGrid.jsx'

// Same look as Home:
// - Desktop: left column (weekly target form, then the target history band), the savings jar
//   on the right. Both columns end on the same line; extra height goes to the jar drawing.
// - Mobile: one column: jar, weekly target form, grid.
function Goals({ transactions, targets, onSetTarget, savingsGoal, onSaveGoal }) {
  const { t } = useTranslation()

  return (
    <div className="goals-layout">
      <h1 className="goals-title">{t('pages.goals.title')}</h1>
      <div className="goals-jar">
        <SavingsJar goal={savingsGoal} onSaveGoal={onSaveGoal} />
      </div>
      <div className="goals-left">
        <TargetForm targets={targets} onSetTarget={onSetTarget} />
        <TargetGrid transactions={transactions} targets={targets} band />
      </div>
    </div>
  )
}

export default Goals
