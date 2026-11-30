import React, { useEffect } from "react";

const DEFAULT_DESCRIPTION =
  "Estamos preparando esta funcionalidad para ofrecerte una mejor experiencia en Lounge Coffee. Muy pronto estará disponible.";

const DEFAULT_STATUS = "Estado: En desarrollo · Disponible en la próxima versión";

const ComingSoonModal = ({
  isOpen,
  onClose,
  featureName = "Nueva funcionalidad",
  description = DEFAULT_DESCRIPTION,
  statusText = DEFAULT_STATUS,
  actionLabel = "Entendido",
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="coming-soon-title"
      onClick={onClose}
    >
      <div
        className="coming-soon-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="coming-soon-topbar">
          <span className="coming-soon-badge">
            <span className="coming-soon-dot" aria-hidden="true" />
            PRÓXIMAMENTE
          </span>

          <button
            type="button"
            className="coming-soon-close"
            onClick={onClose}
            aria-label="Cerrar"
          >
            ×
          </button>
        </div>

        <div className="coming-soon-body">
          <div className="coming-soon-emblem" aria-hidden="true">
            <svg
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13 0L16.3 9.7L26 13L16.3 16.3L13 26L9.7 16.3L0 13L9.7 9.7L13 0Z"
                fill="#E6C27A"
              />
            </svg>
          </div>

          <h2 id="coming-soon-title" className="coming-soon-title">
            {featureName}
          </h2>

          <p className="coming-soon-desc">{description}</p>
        </div>

        <div className="coming-soon-note">{statusText}</div>

        <button
          type="button"
          className="coming-soon-btn"
          onClick={onClose}
        >
          {actionLabel}
        </button>
      </div>
    </div>
  );
};

export default ComingSoonModal;
