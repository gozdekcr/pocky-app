import { useEffect, useId, useRef } from 'react'
import { useTranslation } from 'react-i18next'

// A window that opens over the page: a title, a "Close" button and whatever is put inside.
// Uses the browser's <dialog>, which already handles the Esc key and keeps keyboard focus
// inside the window while it is open. Used by the feedback, income and savings goal windows.
function Modal({ isOpen, onClose, title, children }) {
  const { t } = useTranslation()
  const dialogRef = useRef(null)
  const titleId = useId()

  // Open or close the <dialog> when isOpen changes.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  // Clicking the dark area around the window closes it.
  function handleDialogClick(event) {
    if (event.target === dialogRef.current) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={handleDialogClick}
    >
      <div className="modal-header">
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="button-secondary" onClick={onClose}>
          {t('modal.close')}
        </button>
      </div>
      {children}
    </dialog>
  )
}

export default Modal
