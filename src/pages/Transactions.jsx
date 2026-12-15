import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import IncomeForm from '../components/IncomeForm.jsx'
import Modal from '../components/Modal.jsx'
import TransactionList from '../components/TransactionList.jsx'
import { formatDate, formatMoney } from '../format.js'

// Subscriptions are added here in step 7.
function Transactions({ transactions, onAdd, onDelete }) {
  const { t } = useTranslation()
  const [isIncomeOpen, setIsIncomeOpen] = useState(false)
  // The last added income, for the message above the list: { amount, source, date, saved }
  const [added, setAdded] = useState(null)

  function handleIncomeDone(result) {
    setAdded(result)
    setIsIncomeOpen(false)
  }

  return (
    <div className="stack">
      <div className="page-heading">
        <h1>{t('pages.transactions.title')}</h1>
        <button
          type="button"
          className="button-primary"
          aria-haspopup="dialog"
          onClick={() => {
            setAdded(null)
            setIsIncomeOpen(true)
          }}
        >
          {t('income.title')}
        </button>
      </div>

      {added && (
        <p className={added.saved ? 'message-success' : 'message-error'} role="status">
          {added.saved
            ? t('income.success', {
                source: t(`incomeSources.${added.source}`),
                amount: formatMoney(added.amount),
                date: formatDate(added.date),
              })
            : t('income.errors.saveFailed')}
        </p>
      )}

      <TransactionList transactions={transactions} onDelete={onDelete} />

      <Modal isOpen={isIncomeOpen} onClose={() => setIsIncomeOpen(false)} title={t('income.title')}>
        {/* Only on the page while open, so every time it starts with an empty form */}
        {isIncomeOpen && <IncomeForm onAdd={onAdd} onDone={handleIncomeDone} />}
      </Modal>
    </div>
  )
}

export default Transactions
