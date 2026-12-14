import { useTranslation } from 'react-i18next'

function Transactions() {
  const { t } = useTranslation()

  return (
    <section>
      <h1>{t('pages.transactions.title')}</h1>
      <p className="muted">{t('pages.comingSoon')}</p>
    </section>
  )
}

export default Transactions
