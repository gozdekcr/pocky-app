import { useTranslation } from 'react-i18next'
import QuickAdd from '../components/QuickAdd.jsx'
import SavingsJar from '../components/SavingsJar.jsx'
import SpendingChart from '../components/SpendingChart.jsx'
import TargetCard from '../components/TargetCard.jsx'
import TargetGrid from '../components/TargetGrid.jsx'
import WhatIfCard from '../components/WhatIfCard.jsx'
import { formatMoney, isThisMonth } from '../format.js'

// Adds up the amounts of one type ('income' or 'expense').
function sumOfType(list, type) {
  return list
    .filter((item) => item.type === type)
    .reduce((total, item) => total + item.amount, 0)
}

// Layout (index.css, "Home layout"):
// - Mobile: one column, in the order written below.
// - Desktop: a wide left column (net, two cards, grid, chart)
//   and a narrow right column with quick add at the top.
function Home({ transactions, targets, savingsGoal, onAdd, onSaveGoal }) {
  const { t } = useTranslation()

  const thisMonth = transactions.filter((item) => isThisMonth(item.date))
  const income = sumOfType(thisMonth, 'income')
  const expenses = sumOfType(thisMonth, 'expense')
  // Subscriptions are subtracted here too, once they are added (step 7).
  const net = income - expenses
  const monthExpenses = thisMonth.filter((item) => item.type === 'expense')

  return (
    <div className="home-layout">
      {/* The page title is for screen readers; the net amount leads visually */}
      <h1 className="visually-hidden">{t('pages.home.title')}</h1>

      <section className="summary home-net">
        <p className="summary-label">{t('home.netThisMonth')}</p>
        <p className="summary-amount">{formatMoney(net)}</p>
        {income === 0 && <p className="muted">{t('home.noIncomeNote')}</p>}
      </section>

      <div className="home-side">
        <QuickAdd onAdd={onAdd} monthlySaving={net} goal={savingsGoal} />
        <WhatIfCard monthlySaving={net} goal={savingsGoal} />
      </div>

      <div className="home-cards card-pair">
        <TargetCard transactions={transactions} targets={targets} />
        <SavingsJar goal={savingsGoal} onSaveGoal={onSaveGoal} />
      </div>

      <div className="home-grid">
        <TargetGrid transactions={transactions} targets={targets} />
      </div>

      <div className="home-chart">
        <SpendingChart expenses={monthExpenses} />
      </div>
    </div>
  )
}

export default Home
