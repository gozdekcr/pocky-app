import { useTranslation } from 'react-i18next'

function Reports() {
  const { t } = useTranslation()

  return (
    <section>
      <h1>{t('pages.reports.title')}</h1>
      <p className="muted">{t('pages.comingSoon')}</p>
    </section>
  )
}

export default Reports
