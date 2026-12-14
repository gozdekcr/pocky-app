import { useTranslation } from 'react-i18next'

function Goals() {
  const { t } = useTranslation()

  return (
    <section>
      <h1>{t('pages.goals.title')}</h1>
      <p className="muted">{t('pages.comingSoon')}</p>
    </section>
  )
}

export default Goals
