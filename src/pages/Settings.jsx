import { useTranslation } from 'react-i18next'

function Settings() {
  const { t } = useTranslation()

  return (
    <section>
      <h1>{t('pages.settings.title')}</h1>
      <p className="muted">{t('pages.comingSoon')}</p>
    </section>
  )
}

export default Settings
