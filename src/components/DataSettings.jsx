import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from './icons.jsx'
import Modal from './Modal.jsx'
import { todayString } from '../format.js'
import { exportAllData, hasSavedData, loadBackup, readBackup, resetAllData } from '../storage.js'

// Bigger files are not a Pocky backup (a year of data is far smaller).
const MAX_FILE_SIZE = 5 * 1024 * 1024

// Settings card "Your data": download everything as a file, load a file (it replaces the data
// on this device), or delete everything. Each asks first in a window.
// Nothing here is sent anywhere; files are made and read in the browser.
function DataSettings() {
  const { t } = useTranslation()
  // Which window is open: 'download', 'upload', 'reset' or null.
  const [openWindow, setOpenWindow] = useState(null)
  const [error, setError] = useState(null)
  // The checked contents of the chosen file, shown in the "upload" window before loading it.
  const [backup, setBackup] = useState(null)
  // Error under the buttons on the card (e.g. "this isn't a Pocky file").
  const [fileError, setFileError] = useState(null)
  const fileInputRef = useRef(null)

  function closeWindow() {
    setOpenWindow(null)
    setError(null)
    setBackup(null)
  }

  // A file was chosen: check it, then ask before loading it.
  async function handleFileChosen(event) {
    const file = event.target.files[0]
    // Empty the input, so choosing the same file again still works.
    event.target.value = ''
    if (!file) return
    setFileError(null)
    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      setFileError('data.fileInvalid')
      return
    }
    let text
    try {
      text = await file.text()
    } catch {
      setFileError('data.fileUnreadable')
      return
    }
    const result = readBackup(text)
    if (!result) {
      setFileError('data.fileInvalid')
      return
    }
    setBackup(result)
    setOpenWindow('upload')
  }

  // Replaces the data, then opens Home again, so every page shows the loaded data.
  function handleUpload() {
    if (!loadBackup(backup)) {
      setError('data.uploadFailed')
      return
    }
    window.location.assign('/')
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
        <button type="button" className="button-secondary" onClick={() => fileInputRef.current.click()}>
          {t('data.upload')}
        </button>
        <button type="button" className="button-danger-outline" onClick={() => setOpenWindow('reset')}>
          {t('data.reset')}
        </button>
      </div>

      {/* The file picker is hidden; the "Load my data" button opens it */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        className="visually-hidden"
        tabIndex={-1}
        aria-hidden="true"
        onChange={handleFileChosen}
      />
      {fileError && (
        <p className="message-error" role="alert">
          {t(fileError)}
        </p>
      )}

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

      <Modal isOpen={openWindow === 'upload'} onClose={closeWindow} title={t('data.uploadTitle')}>
        {backup && (
          <>
            <p className="modal-intro">{t('data.uploadIntro')}</p>
            <ul className="data-summary">
              <li>{t('data.summary.transactions', { count: backup.transactions.length })}</li>
              <li>{t('data.summary.subscriptions', { count: backup.subscriptions.length })}</li>
              <li>{t('data.summary.plans', { count: backup.plans.length })}</li>
              <li>{t(backup.savingsGoal ? 'data.summary.goal' : 'data.summary.noGoal')}</li>
            </ul>
            {hasSavedData() && <p className="message-warning data-replace">{t('data.uploadReplace')}</p>}
          </>
        )}
        <div className="button-row">
          <button type="button" className="button-primary" onClick={handleUpload}>
            {t('data.uploadConfirm')}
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
