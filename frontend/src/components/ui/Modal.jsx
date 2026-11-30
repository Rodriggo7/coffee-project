import React from "react";

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
                    <h2>{title}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar modal"
                        style={{background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer', lineHeight: 1}}
                    >
                        ×
                    </button>
                </div>
                {/* render form */}
                {children}
            </div>
        </div>
    );
};

export default Modal;