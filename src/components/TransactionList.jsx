import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CATEGORIES, INCOME_SOURCES } from '../categories.js'
import { formatDate, formatMoney } from '../format.js'

// Newest date first. Same day: the one added last comes first (ids start with the time).
function sortNewestFirst(list) {
  return [...list].sort((a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id)))
}

// Transactions: every income and expense, with a delete button on each row.
// Subscription charges show the subscription's name and have no delete button:
// they are managed in the subscriptions list (ending the subscription).
function TransactionList({ transactions, onDelete }) {
  const { t } = useTranslation()
  // The row that is asking "Delete this?" right now, or null.
  const [confirmingId, setConfirmingId] = useState(null)
  // Translation key of the last delete result: deleted or save failed.
  const [messageKey, setMessageKey] = useState('')

  // The name shown on a row: the category of an expense or the source of an income.
  // Unknown values (e.g. old or broken data) fall back to a general name.
  function getName(item) {
    if (item.subscriptionId) return item.name
    if (item.type === 'income') {
      return INCOME_SOURCES.includes(item.source)
        ? t(`incomeSources.${item.source}`)
        : t('transactionList.income')
    }
    const known = CATEGORIES.some((category) => category.key === item.category)
    return t(`categories.${known ? item.category : 'other'}`)
  }

  function handleDelete(id) {
    const saved = onDelete(id)
    setConfirmingId(null)
    setMessageKey(saved ? 'transactionList.deleted' : 'errors.saveFailed')
  }

  return (
    <section className="card">
      <h2>{t('transactionList.title')}</h2>

      {messageKey && (
        <p
          className={messageKey === 'errors.saveFailed' ? 'message-error list-message' : 'message-success list-message'}
          role="status"
        >
          {t(messageKey)}
        </p>
      )}

      {transactions.length === 0 ? (
        <p className="muted">{t('transactionList.empty')}</p>
      ) : (
        <ul className="transaction-list">
          {sortNewestFirst(transactions).map((item) => {
            const isIncome = item.type === 'income'
            const isSubscription = Boolean(item.subscriptionId)
            const name = getName(item)
            const kindKey = isSubscription
              ? 'transactionList.subscription'
              : isIncome
                ? 'transactionList.income'
                : 'transactionList.expense'
            const amount = t(isIncome ? 'transactionList.incomeAmount' : 'transactionList.expenseAmount', {
              amount: formatMoney(item.amount),
            })
            const date = formatDate(item.date)

            return (
              <li key={item.id} className="transaction">
                <div className="transaction-main">
                  <div className="transaction-text">
                    <p className="transaction-name">{name}</p>
                    <p className="muted transaction-meta">
                      {t(kindKey)} · {date}
                    </p>
                  </div>
                  <p className={isIncome ? 'transaction-amount amount-income' : 'transaction-amount'}>
                    {amount}
                  </p>
                  {!isSubscription && confirmingId !== item.id && (
                    <button
                      type="button"
                      className="button-secondary"
                      aria-label={t('transactionList.deleteLabel', { name, amount, date })}
                      onClick={() => {
                        setConfirmingId(item.id)
                        setMessageKey('')
                      }}
                    >
                      {t('transactionList.delete')}
                    </button>
                  )}
                </div>

                {/* Asks first, so a wrong tap doesn't delete anything */}
                {confirmingId === item.id && (
                  <div className="transaction-confirm">
                    <p className="transaction-confirm-text">{t('transactionList.confirmQuestion')}</p>
                    <div className="button-row">
                      <button type="button" className="button-danger" onClick={() => handleDelete(item.id)}>
                        {t('transactionList.confirmDelete')}
                      </button>
                      <button type="button" className="button-secondary" onClick={() => setConfirmingId(null)}>
                        {t('transactionList.cancel')}
                      </button>
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default TransactionList
