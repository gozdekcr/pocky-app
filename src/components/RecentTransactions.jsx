import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { formatDayMonth, formatMoney } from '../format.js'
import { getTransactionIcon, getTransactionName, sortNewestFirst } from '../transactions.js'
import Icon from './icons.jsx'

// How many transactions Home shows; the rest are on the Transactions page.
const SHOW_COUNT = 5

// Home: the last few incomes and expenses, with a link to the full list.
function RecentTransactions({ transactions }) {
  const { t } = useTranslation()
  const recent = sortNewestFirst(transactions).slice(0, SHOW_COUNT)

  return (
    <section className="card recent-card">
      <div className="card-title-row">
        <h2 className="card-title">
          <Icon name="clock" className="title-icon" />
          {t('recent.title')}
        </h2>
        <Link to="/transactions" className="link see-all">
          {t('recent.seeAll')}
          <Icon name="arrowRight" className="link-icon" />
        </Link>
      </div>

      {recent.length === 0 ? (
        <p className="muted">{t('recent.empty')}</p>
      ) : (
        <ul className="recent-list">
          {recent.map((item) => {
            const isIncome = item.type === 'income'
            return (
              <li key={item.id} className="recent-item">
                <span className="recent-icon">
                  <Icon name={getTransactionIcon(item)} />
                </span>
                <span className="recent-text">
                  <span className="recent-name">{getTransactionName(item, t)}</span>
                  <span className="muted recent-date">{formatDayMonth(item.date)}</span>
                </span>
                {/* The +/− sign shows the type; the color is only an extra hint */}
                <span className={isIncome ? 'recent-amount amount-income' : 'recent-amount'}>
                  {t(isIncome ? 'transactionList.incomeAmount' : 'transactionList.expenseAmount', {
                    amount: formatMoney(item.amount),
                  })}
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default RecentTransactions
