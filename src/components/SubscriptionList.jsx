import { useTranslation } from 'react-i18next'
import { formatDate, formatMoney, todayString } from '../format.js'
import { getNextChargeDate } from '../subscriptions.js'
import Icon from './icons.jsx'

// The first letter of the name, as a capital ("spotify" -> "S"), for the circle in front.
// Turkish rules in Turkish ("i" -> "İ"). [...name] keeps letters like emoji in one piece.
function firstLetter(name, language) {
  const letter = [...name.trim()][0] ?? '?'
  return letter.toLocaleUpperCase(language === 'en' ? 'en' : 'tr')
}

// Transactions: the user's subscriptions. Running ones first, ended ones below them.
// A running one is a button: it opens the edit modal (onEdit), where it can also be ended.
// An ended one can't be changed any more, so it is a plain row.
function SubscriptionList({ subscriptions, onEdit }) {
  const { t, i18n } = useTranslation()
  const today = todayString()

  const running = subscriptions.filter((sub) => sub.endDate === null)
  const stopped = subscriptions.filter((sub) => sub.endDate !== null)

  return (
    <section className="card">
      <h2 className="card-title">
        <Icon name="bills" className="title-icon" />
        {t('subscriptions.listTitle')}
      </h2>

      {subscriptions.length === 0 ? (
        <p className="muted">{t('subscriptions.empty')}</p>
      ) : (
        <ul className="transaction-list">
          {[...running, ...stopped].map((sub) => {
            const amount = t(`subscriptions.amountPer.${sub.period}`, { amount: formatMoney(sub.amount) })
            const nextDate = getNextChargeDate(sub, today)
            const meta = nextDate
              ? t('subscriptions.next', { date: formatDate(nextDate) })
              : t('subscriptions.endedOn', { date: formatDate(sub.endDate) })

            // The same content for both kinds of row; only running ones get the arrow.
            const content = (
              <>
                <span className="round-icon round-letter" aria-hidden="true">
                  {firstLetter(sub.name, i18n.language)}
                </span>
                <span className="transaction-text">
                  <span className="transaction-name">{sub.name}</span>
                  <span className="muted transaction-meta">{meta}</span>
                </span>
                <span className="transaction-amount">{amount}</span>
              </>
            )

            return (
              <li key={sub.id} className="transaction subscription-item">
                {sub.endDate === null ? (
                  <button
                    type="button"
                    className="subscription-row"
                    aria-haspopup="dialog"
                    onClick={() => onEdit(sub.id)}
                  >
                    {content}
                    <Icon name="chevronRight" className="row-chevron" />
                  </button>
                ) : (
                  <div className="subscription-row subscription-row-ended">{content}</div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default SubscriptionList
