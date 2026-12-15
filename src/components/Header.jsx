import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getTheme, setTheme } from '../theme.js'
import FeedbackModal from './FeedbackModal.jsx'
import Icon from './icons.jsx'

// Each menu item: the address, the translation key of its label, and its icon.
const NAV_ITEMS = [
  { to: '/', key: 'nav.home', icon: 'home' },
  { to: '/transactions', key: 'nav.transactions', icon: 'transactions' },
  { to: '/goals', key: 'nav.goals', icon: 'goals' },
  { to: '/reports', key: 'nav.reports', icon: 'reports' },
  { to: '/settings', key: 'nav.settings', icon: 'settings' },
]

// A small four-point sparkle, the only decoration in the header.
// Hidden from screen readers: it doesn't mean anything.
function Sparkle() {
  return (
    <svg className="sparkle" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 2c.6 5.2 2.8 7.4 8 8-5.2.6-7.4 2.8-8 8-.6-5.2-2.8-7.4-8-8 5.2-.6 7.4-2.8 8-8Z" />
    </svg>
  )
}

function Header() {
  const { t, i18n } = useTranslation()
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false)
  // index.html already chose the theme; we only keep a copy so the button can show it.
  const [theme, setThemeState] = useState(getTheme)

  function toggleLanguage() {
    i18n.changeLanguage(i18n.language === 'tr' ? 'en' : 'tr')
  }

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    setThemeState(next)
  }

  return (
    <header className="header">
      {/* One row: wordmark, menu, buttons. On mobile the menu moves to a bar at the bottom. */}
      <div className="header-bar">
        <Link to="/" className="brand">
          <span className="app-name">{t('app.name')}</span>
          <Sparkle />
        </Link>

        <nav className="nav" aria-label={t('nav.label')}>
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className="nav-link">
              <Icon name={item.icon} className="nav-icon" />
              <span>{t(item.key)}</span>
            </NavLink>
          ))}
        </nav>

        {/* Round buttons with only an icon, so each one has a label for screen readers
            and a tooltip (title) for mouse users. */}
        <div className="header-actions">
          <button
            type="button"
            className="icon-button"
            aria-haspopup="dialog"
            aria-label={t('header.feedback')}
            title={t('header.feedback')}
            onClick={() => setIsFeedbackOpen(true)}
          >
            <Icon name="envelope" className="button-icon" />
          </button>
          {/* Light mode shows a moon (go dark), dark mode shows a sun (go light) */}
          <button
            type="button"
            className="icon-button"
            aria-label={t(theme === 'dark' ? 'header.lightMode' : 'header.darkMode')}
            title={t(theme === 'dark' ? 'header.lightMode' : 'header.darkMode')}
            onClick={toggleTheme}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} className="button-icon" />
          </button>
          <button
            type="button"
            className="button-secondary language-button"
            onClick={toggleLanguage}
            aria-label={t('header.switchLanguage')}
          >
            {t('header.otherLanguage')}
          </button>
        </div>
      </div>

      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
    </header>
  )
}

export default Header
