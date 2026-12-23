import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon.jsx';

// Closes on the X button, a click on the backdrop and the Escape key
export default function Modal({ onClose, title, children, size = 'm' }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const onBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return createPortal(
    <div className="backdrop" onClick={onBackdropClick}>
      <div className={`modal modal--${size}`} role="dialog" aria-modal="true" aria-label={title}>
        <button className="modal__close" type="button" onClick={onClose} aria-label="Close">
          <Icon name="icon-close" size={18} />
        </button>
        {title && <h2 className="modal__title">{title}</h2>}
        {children}
      </div>
    </div>,
    document.body,
  );
}
