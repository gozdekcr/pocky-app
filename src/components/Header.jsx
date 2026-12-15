import { useState } from 'react'
import { Link, NavLink } from 'react-router'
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

// Pocky's logo: a blue piggy bank. Colors from docs/design-rules.md.
// Hidden from screen readers, because "Pocky" is written right next to it.
function PiggyLogo() {
  return (
    <svg className="brand-logo" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      {/* tail */}
      <path d="M4.6 16.8c-1.7-.3-2.5-1.8-1.7-3.1" fill="none" stroke="#4682B4" strokeWidth="1.6" strokeLinecap="round" />
      {/* ear, body, snout, legs */}
      <path d="M10.5 12 12.3 6.3 16.4 10.4Z" fill="#4682B4" />
      <ellipse cx="15" cy="18" rx="10.5" ry="8" fill="#4682B4" />
      <rect x="23" y="14.6" width="5.6" height="6" rx="2.6" fill="#4682B4" />
      <rect x="8" y="23" width="4" height="6" rx="1.6" fill="#4682B4" />
      <rect x="17.5" y="23" width="4" height="6" rx="1.6" fill="#4682B4" />
      {/* coin slot, eye, nostril */}
      <rect x="11.2" y="12.2" width="6.4" height="1.8" rx="0.9" fill="#FFFFFF" />
      <circle cx="21" cy="15.6" r="1.3" fill="#FFFFFF" />
      <circle cx="26.6" cy="17.6" r="0.8" fill="#36648B" />
    </svg>
  )
}

// Small envelope for the feedback button. Takes the text color of the button.
function EnvelopeIcon() {
  return (
    <svg className="button-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Header() {
  const { t, i18n } = useTranslation()
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false)

  function toggleLanguage() {
    i18n.changeLanguage(i18n.language === 'tr' ? 'en' : 'tr')
  }

  return (
    <header className="header">
      {/* One row: logo, menu, buttons. On mobile the menu moves to a bar at the bottom. */}
      <div className="header-bar">
        <Link to="/" className="brand">
          <PiggyLogo />
          <span className="app-name">{t('app.name')}</span>
        </Link>

        <nav className="nav" aria-label={t('nav.label')}>
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className="nav-link">
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="button-secondary header-feedback"
            aria-haspopup="dialog"
            onClick={() => setIsFeedbackOpen(true)}
          >
            <EnvelopeIcon />
            {/* On narrow screens only the envelope shows; screen readers still read the text */}
            <span className="header-feedback-label">{t('header.feedback')}</span>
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

      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
    </header>
  )
}

export default Header
