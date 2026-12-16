import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ExpenseForm from '../components/ExpenseForm.jsx'
import IncomeForm from '../components/IncomeForm.jsx'
import Modal from '../components/Modal.jsx'
import SubscriptionEditForm from '../components/SubscriptionEditForm.jsx'
import SubscriptionForm from '../components/SubscriptionForm.jsx'
import SubscriptionList from '../components/SubscriptionList.jsx'
import TransactionList from '../components/TransactionList.jsx'
import { formatDate, formatMoney } from '../format.js'

// Income, expenses and subscriptions are added here (each in a modal), then the lists.
// Clicking a subscription opens it in a modal to change or end it.
function Transactions({
  transactions,
  subscriptions,
  onAdd,
  onDelete,
  onAddSubscription,
  onUpdateSubscription,
  onEndSubscription,
}) {
  const { t } = useTranslation()
  // Which modal is open: 'income', 'expense', 'subscription', 'editSubscription' or null.
  const [openForm, setOpenForm] = useState(null)
  // The id of the subscription in the edit modal.
  const [editingId, setEditingId] = useState(null)
  // What just happened, for the message above the lists:
  // { kind: 'income', amount, source, date, saved }
  // | { kind: 'expense', amount, category, date, saved }
  // | { kind: 'subscription' | 'subscriptionSaved' | 'subscriptionEnded', name, saved }
  const [added, setAdded] = useState(null)

  const editing = subscriptions.find((sub) => sub.id === editingId) ?? null

  function open(form) {
    setAdded(null)
    setOpenForm(form)
  }

  function openEdit(id) {
    setEditingId(id)
    open('editSubscription')
  }

  function handleDone(result) {
    setAdded(result)
    setOpenForm(null)
  }

  function addedText() {
    if (added.kind === 'expense') {
      return added.saved
        ? t('expense.success', {
            category: t(`categories.${added.category}`),
            amount: formatMoney(added.amount),
            date: formatDate(added.date),
          })
        : t('expense.errors.saveFailed')
    }
    if (added.kind !== 'income') {
      const keys = {
        subscription: 'subscriptions.success',
        subscriptionSaved: 'subscriptions.saved',
        subscriptionEnded: 'subscriptions.ended',
      }
      return added.saved ? t(keys[added.kind], { name: added.name }) : t('errors.saveFailed')
    }
    return added.saved
      ? t('income.success', {
          source: t(`incomeSources.${added.source}`),
          amount: formatMoney(added.amount),
          date: formatDate(added.date),
        })
      : t('income.errors.saveFailed')
  }

  return (
    <div className="stack">
      <div className="page-heading">
        <h1>{t('pages.transactions.title')}</h1>
        <div className="button-row">
          <button type="button" className="button-primary" aria-haspopup="dialog" onClick={() => open('income')}>
            {t('income.title')}
          </button>
          <button
            type="button"
            className="button-secondary"
            aria-haspopup="dialog"
            onClick={() => open('expense')}
          >
            {t('expense.title')}
          </button>
          <button
            type="button"
            className="button-secondary"
            aria-haspopup="dialog"
            onClick={() => open('subscription')}
          >
            {t('subscriptions.title')}
          </button>
        </div>
      </div>

      {added && (
        <p className={added.saved ? 'message-success' : 'message-error'} role="status">
          {addedText()}
        </p>
      )}

      {/* Desktop: all transactions on the left (wide), subscriptions on the right.
          Mobile: one column, subscriptions first. */}
      <div className="transactions-layout">
        <div className="transactions-subs">
          <SubscriptionList subscriptions={subscriptions} onEdit={openEdit} />
        </div>
        <div className="transactions-list">
          <TransactionList transactions={transactions} onDelete={onDelete} />
        </div>
      </div>

      {/* The forms are only on the page while open, so every time they start empty */}
      <Modal isOpen={openForm === 'income'} onClose={() => setOpenForm(null)} title={t('income.title')}>
        {openForm === 'income' && <IncomeForm onAdd={onAdd} onDone={handleDone} />}
      </Modal>
      <Modal isOpen={openForm === 'expense'} onClose={() => setOpenForm(null)} title={t('expense.title')}>
        {openForm === 'expense' && <ExpenseForm onAdd={onAdd} onDone={handleDone} />}
      </Modal>
      <Modal isOpen={openForm === 'subscription'} onClose={() => setOpenForm(null)} title={t('subscriptions.title')}>
        {openForm === 'subscription' && <SubscriptionForm onAdd={onAddSubscription} onDone={handleDone} />}
      </Modal>
      <Modal
        isOpen={openForm === 'editSubscription' && editing !== null}
        onClose={() => setOpenForm(null)}
        title={t('subscriptions.editTitle')}
      >
        {/* key: a different subscription starts the form fresh with its own values */}
        {openForm === 'editSubscription' && editing !== null && (
          <SubscriptionEditForm
            key={editing.id}
            subscription={editing}
            onSave={onUpdateSubscription}
            onEnd={onEndSubscription}
            onDone={handleDone}
          />
        )}
      </Modal>
    </div>
  )
}

export default Transactions
