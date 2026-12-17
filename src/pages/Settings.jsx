import { useTranslation } from 'react-i18next'
import Icon from '../components/icons.jsx'
import DataSettings from '../components/DataSettings.jsx'

const THEMES = [
  { key: 'light', icon: 'sun' },
  { key: 'dark', icon: 'moon' },
]
const LANGUAGES = ['tr', 'en']

// Appearance (light / dark), language, and the user's data (DataSettings).
// Appearance and language: Each choice is used and saved right away,
// so there is no "Save" button. The header buttons change the same values:
// - theme comes from App.jsx (theme.js saves it),
// - language is i18next's (i18n.js saves it).
// The user's choice stays, even if the device setting is different.
function Settings({ theme, onChangeTheme }) {
  const { t, i18n } = useTranslation()

  return (
    <div className="stack">
      <h1>{t('pages.settings.title')}</h1>

      <div className="settings-layout">
        <section className="card">
          <h2 className="card-title">
            <Icon name={theme === 'dark' ? 'moon' : 'sun'} className="title-icon" />
            {t('settings.themeTitle')}
          </h2>
          <div className="segmented settings-options" role="group" aria-label={t('settings.themeLabel')}>
            {THEMES.map((option) => (
              <button
                key={option.key}
                type="button"
                className="segmented-option"
                aria-pressed={theme === option.key}
                onClick={() => onChangeTheme(option.key)}
              >
                <Icon name={option.icon} className="button-icon" />
                {t(`settings.${option.key}`)}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <h2 className="card-title">
            <Icon name="globe" className="title-icon" />
            {t('settings.languageTitle')}
          </h2>
          <div className="segmented settings-options" role="group" aria-label={t('settings.languageLabel')}>
            {LANGUAGES.map((language) => (
              <button
                key={language}
                type="button"
                className="segmented-option"
                lang={language}
                aria-pressed={i18n.language === language}
                onClick={() => i18n.changeLanguage(language)}
              >
                {t(`settings.languageNames.${language}`)}
              </button>
            ))}
          </div>
        </section>

        {/* Download or delete all data (full width under the two cards) */}
        <DataSettings />
      </div>

      <p className="muted">{t('settings.note')}</p>
    </div>
  )
}

export default Settings
