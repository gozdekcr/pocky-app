import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from '../components/icons.jsx'
import Modal from '../components/Modal.jsx'
import SavingsGoalForm from '../components/SavingsGoalForm.jsx'
import SavingsJar from '../components/SavingsJar.jsx'
import TargetForm from '../components/TargetForm.jsx'
import TargetGrid from '../components/TargetGrid.jsx'
import { MAX_JARS } from '../jarColors.js'

// Two parts:
// 1. Savings jars: a dashed "New jar" card first, then every jar (2–3 per row on wide screens,
//    one column on mobile). One jar is shown on Home; the others have a "Show on Home" button.
// 2. Spending target: the target form and the target history band, side by side on wide screens.
// targetPeriod = week or month (chosen in Settings). The form gets a new key when it changes,
// so it starts again with that period's target.
// The grid gets both kinds of targets (targetsByPeriod), so it can switch between weeks and months.
function Goals({
  transactions,
  targetPeriod,
  targets,
  targetsByPeriod,
  onSetTarget,
  savingsGoals,
  homeGoalId,
  onSaveGoal,
  onDeleteGoal,
  onShowGoalOnHome,
}) {
  const { t } = useTranslation()
  const [isNewOpen, setIsNewOpen] = useState(false)
  // The last thing that happened to the list, as a translation key (the card of a removed
  // jar is gone, so its message is shown here instead).
  const [noticeKey, setNoticeKey] = useState('')
  const isFull = savingsGoals.length >= MAX_JARS

  function handleNewDone(result) {
    setNoticeKey(result.ok ? 'savingsGoal.form.created' : 'errors.saveFailed')
    setIsNewOpen(false)
  }

  function deleteGoal(id) {
    const ok = onDeleteGoal(id)
    setNoticeKey(ok ? 'savingsGoal.form.removed' : 'errors.saveFailed')
    return ok
  }

  function showOnHome(id) {
    const ok = onShowGoalOnHome(id)
    setNoticeKey(ok ? 'savingsGoal.shownOnHome' : 'errors.saveFailed')
  }

  return (
    <div className="goals-page">
      <h1>{t('pages.goals.title')}</h1>

      <section className="goals-jars" aria-labelledby="jars-title">
        <div className="goals-jars-head">
          <h2 id="jars-title" className="jars-title">
            {t('savingsGoal.listTitle')}
          </h2>
          <p className="muted">{t('savingsGoal.count', { count: savingsGoals.length, max: MAX_JARS })}</p>
        </div>
        <div role="status">
          {noticeKey && (
            <p className={noticeKey === 'errors.saveFailed' ? 'message-error' : 'message-success'}>{t(noticeKey)}</p>
          )}
        </div>

        <div className="jar-list">
          {/* Dashed card first; at MAX_JARS it can't be used and says why */}
          <button
            type="button"
            className="plan-new jar-new"
            aria-haspopup="dialog"
            disabled={isFull}
            onClick={() => {
              setNoticeKey('')
              setIsNewOpen(true)
            }}
          >
            <Icon name="plus" className="plan-new-plus" />
            <span className="plan-new-title">{t('savingsGoal.newTitle')}</span>
            <span className="muted plan-new-text">
              {isFull
                ? t('savingsGoal.full', { max: MAX_JARS })
                : t(savingsGoals.length === 0 ? 'savingsGoal.noGoal' : 'savingsGoal.newText')}
            </span>
          </button>

          {savingsGoals.map((goal) => (
            <SavingsJar
              key={goal.id}
              goal={goal}
              onSaveGoal={onSaveGoal}
              onDeleteGoal={deleteGoal}
              inList
              isOnHome={goal.id === homeGoalId}
              onShowOnHome={() => showOnHome(goal.id)}
            />
          ))}
        </div>
      </section>

      <div className="goals-targets">
        <TargetForm key={targetPeriod.id} period={targetPeriod} targets={targets} onSetTarget={onSetTarget} />
        <TargetGrid
          key={targetPeriod.id}
          defaultPeriodId={targetPeriod.id}
          transactions={transactions}
          targetsByPeriod={targetsByPeriod}
          band
        />
      </div>

      <Modal isOpen={isNewOpen} onClose={() => setIsNewOpen(false)} title={t('savingsGoal.newTitle')}>
        {/* Only on the page while open, so it always starts empty */}
        {isNewOpen && <SavingsGoalForm goal={null} onSave={onSaveGoal} onDone={handleNewDone} />}
      </Modal>
    </div>
  )
}

export default Goals
