import { useTranslation } from 'react-i18next'
import Icon from '../components/icons.jsx'
import QuickAdd from '../components/QuickAdd.jsx'
import RecentTransactions from '../components/RecentTransactions.jsx'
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

// Layout (index.css, "Home"), like docs/design/reference-home.png:
// - Wide screens: heading on top; left column (balance banner, weekly target, donut),
//   the savings jar next to it, the target history grid as a band at the bottom,
//   and on the right: quick add, what if, recent transactions.
// - Mobile: one column: heading, balance, quick add, what if, weekly target, jar,
//   donut, grid, recent.
// targetPeriod = week or month (chosen in Settings) and its targets, for the target card.
// The grid gets both kinds of targets, so it can switch between weeks and months.
// savingsGoal = the jar chosen for Home (or the first one, or null).
function Home({ transactions, targetPeriod, targets, targetsByPeriod, savingsGoal, onAdd, onSaveGoal, onDeleteGoal }) {
  const { t } = useTranslation()

  const thisMonth = transactions.filter((item) => isThisMonth(item.date))
  const income = sumOfType(thisMonth, 'income')
  // Subscription charges are in the list as expenses, so they are counted here too.
  const expenses = sumOfType(thisMonth, 'expense')
  const net = income - expenses
  const monthExpenses = thisMonth.filter((item) => item.type === 'expense')

  return (
    <div className="home-layout">
      <h1 className="home-heading">{t('home.heading')}</h1>

      <div className="home-left">
        {/* Wide, short navy banner. The navy shape is drawn in SVG for the tilted top edge. */}
        <section className="balance-card home-net">
          <svg className="balance-shape" viewBox="0 0 600 150" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M20 16L582 2Q598 2 598 18V132Q598 148 582 148H18Q2 148 2 132V32Q2 17 20 16Z" />
          </svg>
          <p className="balance-label">
            <Icon name="wallet" className="title-icon" />
            {t('home.netThisMonth')}
          </p>
          <p className="balance-amount">{formatMoney(net)}</p>
          {/* No income this month: nothing at all yet, or only expenses (then the net is negative) */}
          {income === 0 && (
            <p className="balance-note">{t(expenses > 0 ? 'home.noIncomeYetNote' : 'home.noIncomeNote')}</p>
          )}
          {/* Decoration: a little squiggle and one sparkle */}
          <svg className="balance-deco" viewBox="0 0 120 40" aria-hidden="true" focusable="false">
            <path className="balance-squiggle" d="M4 26C14 12 24 12 30 22S44 34 52 22 66 10 74 20 86 30 92 24" />
            <path className="balance-sparkle" d="M108 8c.4 3.6 2 5.2 5.6 5.6-3.6.4-5.2 2-5.6 5.6-.4-3.6-2-5.2-5.6-5.6 3.6-.4 5.2-2 5.6-5.6Z" />
          </svg>
        </section>

        <div className="home-target">
          <TargetCard period={targetPeriod} transactions={transactions} targets={targets} />
        </div>

        <div className="home-spend">
          <SpendingChart expenses={monthExpenses} />
        </div>
      </div>

      <div className="home-jar">
        <SavingsJar goal={savingsGoal} onSaveGoal={onSaveGoal} onDeleteGoal={onDeleteGoal} />
      </div>

      <div className="home-band">
        <TargetGrid
          key={targetPeriod.id}
          defaultPeriodId={targetPeriod.id}
          transactions={transactions}
          targetsByPeriod={targetsByPeriod}
          band
        />
      </div>

      {/* Right column on wide screens. On mobile its cards take their own places
          in the one column (see "order" in index.css). */}
      <div className="home-side">
        <div className="home-quick">
          <QuickAdd onAdd={onAdd} goal={savingsGoal} />
        </div>
        <div className="home-whatif">
          <WhatIfCard goal={savingsGoal} />
        </div>
        <div className="home-recent">
          <RecentTransactions transactions={transactions} />
        </div>
      </div>
    </div>
  )
}

export default Home
