import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from './icons.jsx'
import Modal from './Modal.jsx'

// The steps of the tour, in order. Each has a text key (onboarding.steps.<key>) and a small drawing.
// To add a step: add it here and add its title + text to both locale files.
const STEPS = [
  { key: 'welcome', drawing: 'logo' },
  { key: 'add', icon: 'transactions' },
  { key: 'target', drawing: 'grid' },
  { key: 'jar', icon: 'simulator' },
  { key: 'data', icon: 'settings' },
]

// Weeks for the small grid drawing in the "target" step: true = under target (green).
const GRID_WEEKS = [true, true, false, true, true, true, false, true]

function StepDrawing({ step }) {
  if (step.drawing === 'logo') {
    return <img className="onboarding-logo" src="/favicon.png" alt="" width="88" height="88" />
  }
  if (step.drawing === 'grid') {
    return (
      <div className="onboarding-grid" aria-hidden="true">
        {GRID_WEEKS.map((under, index) => (
          <span key={index} className={under ? 'square square-under' : 'square square-over'} />
        ))}
      </div>
    )
  }
  return (
    <div className="onboarding-icon" aria-hidden="true">
      <Icon name={step.icon} className="onboarding-icon-svg" />
    </div>
  )
}

// "How to use Pocky": a window with one step at a time (Back / Next / Skip).
// App.jsx shows it on the first visit with no data, and Settings can open it again.
// It is only mounted while open, so it always starts at the first step.
function Onboarding({ onClose }) {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  const step = STEPS[index]
  const isLast = index === STEPS.length - 1

  function goTo(next) {
    setIndex(Math.min(Math.max(next, 0), STEPS.length - 1))
  }

  // ← and → also move between the steps.
  function handleKeyDown(event) {
    if (event.target.tagName === 'BUTTON' && (event.key === 'Enter' || event.key === ' ')) return
    if (event.key === 'ArrowRight') goTo(index + 1)
    if (event.key === 'ArrowLeft') goTo(index - 1)
  }

  return (
    <Modal isOpen onClose={onClose} title={t('onboarding.title')} hideTitle>
      <div className="onboarding" onKeyDown={handleKeyDown}>
        <StepDrawing step={step} />

        <p className="onboarding-count" aria-live="polite">
          {t('onboarding.step', { current: index + 1, total: STEPS.length })}
        </p>
        <h3 className="onboarding-title">{t(`onboarding.steps.${step.key}.title`)}</h3>
        <p className="onboarding-text">{t(`onboarding.steps.${step.key}.text`)}</p>

        {/* Dots: where we are in the tour (the "Step 2 / 5" text above says the same) */}
        <div className="onboarding-dots" aria-hidden="true">
          {STEPS.map((item, dotIndex) => (
            <span key={item.key} className={dotIndex === index ? 'onboarding-dot onboarding-dot-active' : 'onboarding-dot'} />
          ))}
        </div>

        <div className="onboarding-buttons">
          {isLast ? (
            <span />
          ) : (
            <button type="button" className="link onboarding-skip" onClick={onClose}>
              {t('onboarding.skip')}
            </button>
          )}
          <div className="button-row">
            {index > 0 && (
              <button type="button" className="button-secondary" onClick={() => goTo(index - 1)}>
                {t('onboarding.back')}
              </button>
            )}
            {isLast ? (
              <button type="button" className="button-primary" onClick={onClose}>
                {t('onboarding.start')}
              </button>
            ) : (
              <button type="button" className="button-primary" onClick={() => goTo(index + 1)}>
                {t('onboarding.next')}
              </button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default Onboarding
