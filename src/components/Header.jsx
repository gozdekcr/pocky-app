import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'

// Each menu item: the address and the translation key of its label.
const NAV_ITEMS = [
  { to: '/', key: 'nav.home' },
  { to: '/transactions', key: 'nav.transactions' },
  { to: '/goals', key: 'nav.goals' },
  { to: '/reports', key: 'nav.reports' },
  { to: '/settings', key: 'nav.settings' },
]

function Header() {
  const { t, i18n } = useTranslation()

  function toggleLanguage() {
    i18n.changeLanguage(i18n.language === 'tr' ? 'en' : 'tr')
  }

  return (
    <header className="header">
      <div className="header-top">
        <span className="app-name">{t('app.name')}</span>
        <div className="header-actions">
          {/* The feedback modal is added in step 5 */}
          <button type="button" className="button-secondary">
            {t('header.feedback')}
          </button>
          <button
            type="button"
            className="button-secondary"
            onClick={toggleLanguage}
            aria-label={t('header.switchLanguage')}
          >
            {t('header.otherLanguage')}
          </button>
        </div>
      </div>

      <nav className="nav" aria-label={t('nav.label')}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className="nav-link"
          >
            {t(item.key)}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Header
