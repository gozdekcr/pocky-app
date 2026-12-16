import { useEffect, useId, useRef } from 'react'
import { useTranslation } from 'react-i18next'

// A window that opens over the page: a title, a "Close" button and whatever is put inside.
// Uses the browser's <dialog>, which already handles the Esc key and keeps keyboard focus
// inside the window while it is open. Used by the feedback, income and savings goal windows.
// hideTitle: the title is only for screen readers (it still names the window); the content
// has its own heading, like the feedback "Thank you!" view.
function Modal({ isOpen, onClose, title, hideTitle = false, children }) {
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
      <div className={hideTitle ? 'modal-header modal-header-no-title' : 'modal-header'}>
        <h2 id={titleId} className={hideTitle ? 'visually-hidden' : undefined}>
          {title}
        </h2>
        <button type="button" className="button-secondary" onClick={onClose}>
          {t('modal.close')}
        </button>
      </div>
      {children}
    </dialog>
  )
}

export default Modal
