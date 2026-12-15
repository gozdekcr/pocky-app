import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatDate, formatMoney, todayString } from '../format.js'
import { getNextChargeDate } from '../subscriptions.js'
import Icon from './icons.jsx'

// Transactions: the user's subscriptions. Running ones first, ended ones below them.
// "End subscription" sets today as the end date: past charges stay, no new ones come.
function SubscriptionList({ subscriptions, onEnd }) {
  const { t } = useTranslation()
  // The subscription that is asking "End this?" right now, or null.
  const [confirmingId, setConfirmingId] = useState(null)
  // The last end result: { name, saved }, or null.
  const [ended, setEnded] = useState(null)
  const today = todayString()

  const running = subscriptions.filter((sub) => sub.endDate === null)
  const stopped = subscriptions.filter((sub) => sub.endDate !== null)

  function handleEnd(sub) {
    const saved = onEnd(sub.id)
    setConfirmingId(null)
    setEnded({ name: sub.name, saved })
  }

  return (
    <section className="card">
      <h2 className="card-title">
        <Icon name="bills" className="title-icon" />
        {t('subscriptions.listTitle')}
      </h2>

      {ended && (
        <p className={ended.saved ? 'message-success list-message' : 'message-error list-message'} role="status">
          {ended.saved ? t('subscriptions.ended', { name: ended.name }) : t('errors.saveFailed')}
        </p>
      )}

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

            return (
              <li key={sub.id} className="transaction">
                <div className="transaction-main">
                  <span className="round-icon">
                    <Icon name="bills" />
                  </span>
                  <div className="transaction-text">
                    <p className="transaction-name">{sub.name}</p>
                    <p className="muted transaction-meta">{meta}</p>
                  </div>
                  {/* Amount and button stay together; on narrow screens they move
                      to a second line, on the right */}
                  <div className="transaction-actions">
                    <p className="transaction-amount">{amount}</p>
                    {sub.endDate === null && confirmingId !== sub.id && (
                      <button
                        type="button"
                        className="button-secondary"
                        aria-label={t('subscriptions.endLabel', { name: sub.name })}
                        onClick={() => {
                          setConfirmingId(sub.id)
                          setEnded(null)
                        }}
                      >
                        {t('subscriptions.end')}
                      </button>
                    )}
                  </div>
                </div>

                {/* Asks first, so a wrong tap doesn't end anything */}
                {confirmingId === sub.id && (
                  <div className="transaction-confirm">
                    <p className="transaction-confirm-text">{t('subscriptions.confirmQuestion')}</p>
                    <div className="button-row">
                      <button type="button" className="button-danger" onClick={() => handleEnd(sub)}>
                        {t('subscriptions.confirmEnd')}
                      </button>
                      <button type="button" className="button-secondary" onClick={() => setConfirmingId(null)}>
                        {t('subscriptions.cancel')}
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

export default SubscriptionList
