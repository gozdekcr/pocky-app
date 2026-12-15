import { useTranslation } from 'react-i18next'
import IncomeForm from '../components/IncomeForm.jsx'
import TransactionList from '../components/TransactionList.jsx'

// Subscriptions are added here in step 7.
function Transactions({ transactions, onAdd, onDelete }) {
  const { t } = useTranslation()

  return (
    <div className="stack">
      <h1>{t('pages.transactions.title')}</h1>
      <IncomeForm onAdd={onAdd} />
      <TransactionList transactions={transactions} onDelete={onDelete} />
    </div>
  )
}

export default Transactions
