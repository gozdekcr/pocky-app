import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from '../components/icons.jsx'
import MonthlyChart from '../components/MonthlyChart.jsx'
import SpendingChart from '../components/SpendingChart.jsx'
import { formatMonthYear, formatMoney, todayString } from '../format.js'
import { parseDate } from '../period.js'
import { getTransactionsIn, sumOfType } from '../reports.js'

// Spending by month or by year. The user picks "Monthly" / "Yearly" and moves back with
// the arrows; the future can't be chosen. Subscription charges are in `transactions`
// as expenses (App.jsx), so they are counted too.
//
// Layout (index.css, "Reports"):
// - Month: income/spending summary and the category donut, side by side on wide screens.
// - Year: the same two on the left, the bar chart by month on the right.
// - Mobile: one column.
function Reports({ transactions }) {
  const { t } = useTranslation()

  const today = parseDate(todayString())
  const thisYear = today.getFullYear()
  const thisMonth = today.getMonth() // 0 = January

  const [view, setView] = useState('month') // 'month' or 'year'
  const [year, setYear] = useState(thisYear)
  const [month, setMonth] = useState(thisMonth)

  // True when the chosen month or year is the current one: the "next" arrow is locked.
  const isCurrent = year === thisYear && (view === 'year' || month === thisMonth)

  function switchView(next) {
    setView(next)
    // Back to the month view in the current year: don't land on a month that hasn't come yet.
    if (next === 'month' && year === thisYear && month > thisMonth) setMonth(thisMonth)
  }

  // step = -1 (back) or 1 (forward)
  function move(step) {
    if (view === 'year') {
      setYear(year + step)
      return
    }
    // new Date() handles going from January back to December of the year before.
    const date = new Date(year, month + step, 1)
    setYear(date.getFullYear())
    setMonth(date.getMonth())
  }

  // "2026-12" for a month, "2026" for a year (see reports.js).
  const key = view === 'month' ? `${year}-${String(month + 1).padStart(2, '0')}` : String(year)
  const periodName = view === 'month' ? formatMonthYear(year, month) : String(year)

  const inPeriod = getTransactionsIn(transactions, key)
  const income = sumOfType(inPeriod, 'income')
  const expenses = sumOfType(inPeriod, 'expense')

  return (
    <div className="stack">
      <h1>{t('pages.reports.title')}</h1>

      <div className="reports-controls">
        <div className="segmented reports-tabs" role="group" aria-label={t('reports.viewLabel')}>
          {['month', 'year'].map((option) => (
            <button
              key={option}
              type="button"
              className="segmented-option"
              aria-pressed={view === option}
              onClick={() => switchView(option)}
            >
              {t(option === 'month' ? 'reports.monthly' : 'reports.yearly')}
            </button>
          ))}
        </div>

        <div className="period-nav">
          <button
            type="button"
            className="icon-button"
            aria-label={t(view === 'month' ? 'reports.previousMonth' : 'reports.previousYear')}
            onClick={() => move(-1)}
          >
            <Icon name="chevronLeft" className="button-icon" />
          </button>
          <p className="period-name" aria-live="polite">
            {periodName}
          </p>
          <button
            type="button"
            className="icon-button"
            aria-label={t(view === 'month' ? 'reports.nextMonth' : 'reports.nextYear')}
            onClick={() => move(1)}
            disabled={isCurrent}
          >
            <Icon name="chevronRight" className="button-icon" />
          </button>
        </div>
      </div>

      {inPeriod.length === 0 ? (
        <section className="card empty-card">
          <span className="round-icon">
            <Icon name="reports" />
          </span>
          <p className="muted">{t('reports.empty', { period: periodName })}</p>
        </section>
      ) : (
        <div className={`reports-layout reports-layout-${view}`}>
          <section className="card reports-summary">
            <h2 className="card-title">
              <Icon name="wallet" className="title-icon" />
              {t('reports.summaryTitle')}
            </h2>
            <dl className="summary-list">
              <div>
                <dt>{t('reports.income')}</dt>
                <dd>{formatMoney(income)}</dd>
              </div>
              <div>
                <dt>{t('reports.spending')}</dt>
                <dd>{formatMoney(expenses)}</dd>
              </div>
              <div className="summary-net">
                <dt>{t('reports.net')}</dt>
                <dd>{formatMoney(income - expenses)}</dd>
              </div>
            </dl>
          </section>

          <div className="reports-donut">
            <SpendingChart
              expenses={inPeriod.filter((item) => item.type === 'expense')}
              title={t('reports.categoryTitle')}
              emptyText={t('reports.noSpending')}
            />
          </div>

          {view === 'year' && (
            <div className="reports-monthly">
              <MonthlyChart transactions={transactions} year={year} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Reports
