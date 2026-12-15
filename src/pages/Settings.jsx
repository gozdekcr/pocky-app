import { useTranslation } from 'react-i18next'
import Icon from '../components/icons.jsx'

// Not built yet (step 7). Same title and card style as the other pages.
function Settings() {
  const { t } = useTranslation()

  return (
    <div className="stack">
      <h1>{t('pages.settings.title')}</h1>
      <section className="card empty-card">
        <span className="round-icon">
          <Icon name="settings" />
        </span>
        <p className="muted">{t('pages.comingSoon')}</p>
      </section>
    </div>
  )
}

export default Settings
