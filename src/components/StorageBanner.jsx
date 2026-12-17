import { useSyncExternalStore } from 'react'
import { useTranslation } from 'react-i18next'
import { dismissUnreadable, getStorageProblems, subscribeStorageProblems } from '../storage.js'

// A strip at the top of every page when saving or reading data has a problem (storage.js).
// Only the most important problem is shown:
// blocked (nothing can be saved) > full (no space left) > unreadable (some saved data was broken).
function StorageBanner() {
  const { t } = useTranslation()
  const problems = useSyncExternalStore(subscribeStorageProblems, getStorageProblems)

  const problem = ['blocked', 'full', 'unreadable'].find((name) => problems[name])
  if (!problem) return null

  return (
    <div className="storage-banner" role="alert">
      <p className="message-error storage-banner-text">{t(`storage.${problem}`)}</p>
      {/* Blocked and full stay until fixed; the "unreadable" note can be closed once it's read */}
      {problem === 'unreadable' && (
        <button type="button" className="button-secondary" onClick={dismissUnreadable}>
          {t('storage.dismiss')}
        </button>
      )}
    </div>
  )
}

export default StorageBanner
