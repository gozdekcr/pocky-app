import { useState } from 'react'
import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import FeedbackModal from './FeedbackModal.jsx'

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
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false)

  function toggleLanguage() {
    i18n.changeLanguage(i18n.language === 'tr' ? 'en' : 'tr')
  }

  return (
    <header className="header">
      <div className="header-top">
        <span className="app-name">{t('app.name')}</span>
        <div className="header-actions">
          <button
            type="button"
            className="button-secondary"
            aria-haspopup="dialog"
            onClick={() => setIsFeedbackOpen(true)}
          >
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

      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
    </header>
  )
}

export default Header
