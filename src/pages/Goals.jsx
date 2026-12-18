import { useTranslation } from 'react-i18next'
import SavingsJar from '../components/SavingsJar.jsx'
import TargetForm from '../components/TargetForm.jsx'
import TargetGrid from '../components/TargetGrid.jsx'

// Same look as Home:
// - Desktop: left column (target form, then the target history band), the savings jar
//   on the right. Both columns end on the same line; extra height goes to the jar drawing.
// - Mobile: one column: jar, target form, grid.
// targetPeriod = week or month (chosen in Settings). The form gets a new key when it changes,
// so it starts again with that period's target.
// The grid gets both kinds of targets (targetsByPeriod), so it can switch between weeks and months.
function Goals({ transactions, targetPeriod, targets, targetsByPeriod, onSetTarget, savingsGoal, onSaveGoal }) {
  const { t } = useTranslation()

  return (
    <div className="goals-layout">
      <h1 className="goals-title">{t('pages.goals.title')}</h1>
      <div className="goals-jar">
        <SavingsJar goal={savingsGoal} onSaveGoal={onSaveGoal} />
      </div>
      <div className="goals-left">
        <TargetForm key={targetPeriod.id} period={targetPeriod} targets={targets} onSetTarget={onSetTarget} />
        <TargetGrid
          key={targetPeriod.id}
          defaultPeriodId={targetPeriod.id}
          transactions={transactions}
          targetsByPeriod={targetsByPeriod}
          band
        />
      </div>
    </div>
  )
}

export default Goals
