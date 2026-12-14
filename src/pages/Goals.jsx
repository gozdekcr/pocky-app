import { useTranslation } from 'react-i18next'
import TargetForm from '../components/TargetForm.jsx'
import TargetGrid from '../components/TargetGrid.jsx'

// The savings goal is added here in step 6.
function Goals({ transactions, targets, onSetTarget }) {
  const { t } = useTranslation()

  return (
    <div className="stack">
      <h1>{t('pages.goals.title')}</h1>
      <TargetForm targets={targets} onSetTarget={onSetTarget} />
      <TargetGrid transactions={transactions} targets={targets} />
    </div>
  )
}

export default Goals
