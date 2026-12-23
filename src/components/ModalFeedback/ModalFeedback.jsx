import PropTypes from 'prop-types'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

export default function ModalFeedback({ status, message, onClose }) {
  const { t } = useTranslation()
  const dialog = useRef(null)
  useEffect(() => {
    if (status === 'error' || status === 'success') dialog.current.showModal()
  }, [status])
  return (
    <dialog
      ref={dialog}
      className="feedback"
      onClose={onClose}
      aria-labelledby="feedback-title"
      aria-describedby="feedback-text"
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current.close()
      }}
    >
      <div>
        <h3 id="feedback-title">{t(status === 'success' ? 'sent' : 'failed')}</h3>
        <p id="feedback-text">{message || t(status === 'success' ? 'thanks' : 'retry')}</p>
        <button className="btn primary" onClick={() => dialog.current.close()}>
          {t('close')}
        </button>
      </div>
    </dialog>
  )
}

ModalFeedback.propTypes = {
  status: PropTypes.string,
  message: PropTypes.string,
  onClose: PropTypes.func.isRequired,
}
