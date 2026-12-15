import { useTranslation } from 'react-i18next'
import QuickAdd from '../components/QuickAdd.jsx'
import SavingsGoalCard from '../components/SavingsGoalCard.jsx'
import SpendingChart from '../components/SpendingChart.jsx'
import TargetCard from '../components/TargetCard.jsx'
import { formatMoney, isThisMonth } from '../format.js'

// Adds up the amounts of one type ('income' or 'expense').
function sumOfType(list, type) {
  return list
    .filter((item) => item.type === type)
    .reduce((total, item) => total + item.amount, 0)
}

function Home({ transactions, targets, savingsGoal, onAdd }) {
  const { t } = useTranslation()

  const thisMonth = transactions.filter((item) => isThisMonth(item.date))
  const income = sumOfType(thisMonth, 'income')
  const expenses = sumOfType(thisMonth, 'expense')
  // Subscriptions are subtracted here too, once they are added (step 7).
  const net = income - expenses
  const monthExpenses = thisMonth.filter((item) => item.type === 'expense')

  return (
    <div className="stack">
      {/* The page title is for screen readers; the net amount leads visually */}
      <h1 className="visually-hidden">{t('pages.home.title')}</h1>

      <section className="summary">
        <p className="summary-label">{t('home.netThisMonth')}</p>
        <p className="summary-amount">{formatMoney(net)}</p>
        {income === 0 && <p className="muted">{t('home.noIncomeNote')}</p>}
      </section>

      <TargetCard transactions={transactions} targets={targets} />

      <QuickAdd onAdd={onAdd} />

      {/* "What if I buy it?" goes between these two (step 6c) */}
      <SavingsGoalCard goal={savingsGoal} />

      <SpendingChart expenses={monthExpenses} />
    </div>
  )
}

export default Home
