import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from './icons.jsx'
import Modal from './Modal.jsx'
import { todayString } from '../format.js'
import { exportAllData, resetAllData } from '../storage.js'

// Settings card "Your data": download everything as a file, or delete everything.
// Both ask first in a window. Nothing here is sent anywhere; the file is made in the browser.
function DataSettings() {
  const { t } = useTranslation()
  // Which window is open: 'download', 'reset' or null.
  const [openWindow, setOpenWindow] = useState(null)
  const [error, setError] = useState(null)

  function closeWindow() {
    setOpenWindow(null)
    setError(null)
  }

  // Makes a .json file from the saved data and lets the browser download it.
  function handleDownload() {
    try {
      const text = JSON.stringify(exportAllData(), null, 2)
      const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
      const link = document.createElement('a')
      link.href = url
      link.download = `pocky-${t('data.fileName')}-${todayString()}.json`
      link.click()
      URL.revokeObjectURL(url)
      closeWindow()
    } catch {
      setError('data.downloadFailed')
    }
  }

  // Deletes the data, then opens Home again, so every page starts empty.
  function handleReset() {
    if (!resetAllData()) {
      setError('data.resetFailed')
      return
    }
    window.location.assign('/')
  }

  return (
    <section className="card data-card">
      <h2 className="card-title">
        <Icon name="wallet" className="title-icon" />
        {t('data.title')}
      </h2>

      <div className="button-row">
        <button type="button" className="button-secondary" onClick={() => setOpenWindow('download')}>
          {t('data.download')}
        </button>
        <button type="button" className="button-danger-outline" onClick={() => setOpenWindow('reset')}>
          {t('data.reset')}
        </button>
      </div>

      <p className="muted data-note">{t('data.localNote')}</p>

      <Modal isOpen={openWindow === 'download'} onClose={closeWindow} title={t('data.downloadTitle')}>
        <p className="modal-intro">{t('data.downloadText')}</p>
        <div className="button-row">
          <button type="button" className="button-primary" onClick={handleDownload}>
            {t('data.downloadConfirm')}
          </button>
          <button type="button" className="button-secondary" onClick={closeWindow}>
            {t('data.cancel')}
          </button>
        </div>
        {error && (
          <p className="message-error" role="alert">
            {t(error)}
          </p>
        )}
      </Modal>

      <Modal isOpen={openWindow === 'reset'} onClose={closeWindow} title={t('data.resetTitle')}>
        <p className="modal-intro">{t('data.resetText')}</p>
        <p className="modal-intro muted">{t('data.resetTip')}</p>
        <div className="button-row">
          <button type="button" className="button-danger" onClick={handleReset}>
            {t('data.resetConfirm')}
          </button>
          <button type="button" className="button-secondary" onClick={closeWindow}>
            {t('data.cancel')}
          </button>
        </div>
        {error && (
          <p className="message-error" role="alert">
            {t(error)}
          </p>
        )}
      </Modal>
    </section>
  )
}

export default DataSettings
