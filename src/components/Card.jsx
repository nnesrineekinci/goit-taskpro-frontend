import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { deleteCard, moveCard } from '../redux/dashboard/operations.js';
import { PRIORITIES } from '../utils/constants.js';
import { formatDate, isToday } from '../utils/format.js';
import CardForm from './CardForm.jsx';
import Icon from './Icon.jsx';
import Modal from './Modal.jsx';

export default function Card({ card, columns }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [isMoveOpen, setIsMoveOpen] = useState(false);
  const moveRef = useRef(null);

  const priority = PRIORITIES.find((p) => p.value === card.priority) ?? PRIORITIES[0];
  const otherColumns = columns.filter((column) => column._id !== card.column);
  const deadlineIsToday = isToday(card.deadline);

  useEffect(() => {
    if (!isMoveOpen) return undefined;
    const close = (event) => {
      if (!moveRef.current?.contains(event.target)) setIsMoveOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [isMoveOpen]);

  const onMove = (columnId) => {
    setIsMoveOpen(false);
    dispatch(moveCard({ id: card._id, columnId }))
      .unwrap()
      .catch((message) => toast.error(message));
  };

  const onDelete = () => {
    dispatch(deleteCard(card._id))
      .unwrap()
      .catch((message) => toast.error(message));
  };

  return (
    <article className={`card card--${card.priority}`}>
      <h4 className="card__title">{card.title}</h4>
      <p className="card__text">{card.description}</p>
      <div className="card__footer">
        <dl className="card__meta">
          <div>
            <dt>Priority</dt>
            <dd>
              <span className={`dot dot--${card.priority}`} />
              {priority.label}
            </dd>
          </div>
          <div>
            <dt>Deadline</dt>
            <dd>{formatDate(card.deadline)}</dd>
          </div>
        </dl>
        <div className="card__actions">
          {deadlineIsToday && (
            <span className="card__bell" title="The deadline is today">
              <Icon name="icon-bell" size={16} />
            </span>
          )}
          <div className="card__move" ref={moveRef}>
            <button type="button" onClick={() => setIsMoveOpen((v) => !v)} aria-label="Move card" aria-expanded={isMoveOpen}>
              <Icon name="icon-move" size={16} />
            </button>
            {isMoveOpen && (
              <ul className="tooltip">
                {otherColumns.length === 0 && <li className="tooltip__empty">No other columns</li>}
                {otherColumns.map((column) => (
                  <li key={column._id}>
                    <button type="button" onClick={() => onMove(column._id)}>
                      {column.title}
                      <Icon name="icon-move" size={14} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button type="button" onClick={() => setIsEditing(true)} aria-label="Edit card">
            <Icon name="icon-pencil" size={16} />
          </button>
          <button type="button" onClick={onDelete} aria-label="Delete card">
            <Icon name="icon-trash" size={16} />
          </button>
        </div>
      </div>
      {isEditing && (
        <Modal title="Edit card" onClose={() => setIsEditing(false)}>
          <CardForm card={card} onDone={() => setIsEditing(false)} />
        </Modal>
      )}
    </article>
  );
}
