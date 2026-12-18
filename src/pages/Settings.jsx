import { useTranslation } from 'react-i18next'
import Icon from '../components/icons.jsx'
import DataSettings from '../components/DataSettings.jsx'

const THEMES = [
  { key: 'light', icon: 'sun' },
  { key: 'dark', icon: 'moon' },
]
const LANGUAGES = ['tr', 'en']
// Weekly or monthly spending target (period.js)
const TARGET_PERIODS = ['week', 'month']

// Appearance (light / dark), language, the target period (week / month), the user's data
// (DataSettings) and the tour again.
// Appearance, language and target period: Each choice is used and saved right away,
// so there is no "Save" button. The header buttons change the same values:
// - theme comes from App.jsx (theme.js saves it),
// - language is i18next's (i18n.js saves it).
// The user's choice stays, even if the device setting is different.
function Settings({ theme, onChangeTheme, targetPeriodId, onChangeTargetPeriod, onShowOnboarding }) {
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

        {/* Weekly or monthly target: Home and Goals show the chosen one (App.jsx).
            Targets of the other kind are kept, not deleted. */}
        <section className="card">
          <h2 className="card-title">
            <Icon name="calendar" className="title-icon" />
            {t('settings.targetPeriodTitle')}
          </h2>
          <div className="segmented settings-options" role="group" aria-label={t('settings.targetPeriodLabel')}>
            {TARGET_PERIODS.map((id) => (
              <button
                key={id}
                type="button"
                className="segmented-option"
                aria-pressed={targetPeriodId === id}
                onClick={() => onChangeTargetPeriod(id)}
              >
                {t(`settings.targetPeriods.${id}`)}
              </button>
            ))}
          </div>
          <p className="muted settings-option-note">{t('settings.targetPeriodNote')}</p>
        </section>

        {/* Download or delete all data */}
        <DataSettings />

        {/* Opens the "how to use Pocky" tour again (App.jsx) */}
        <section className="card">
          <h2 className="card-title">
            <Icon name="help" className="title-icon" />
            {t('settings.helpTitle')}
          </h2>
          <p className="muted settings-help-text">{t('settings.helpText')}</p>
          <button type="button" className="button-secondary" onClick={onShowOnboarding}>
            {t('settings.helpButton')}
          </button>
        </section>
      </div>

      <p className="muted">{t('settings.note')}</p>
    </div>
  )
}

export default Settings
