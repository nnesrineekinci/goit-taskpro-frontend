import { useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { deleteColumn } from '../redux/dashboard/operations.js';
import Card from './Card.jsx';
import CardForm from './CardForm.jsx';
import ColumnForm from './ColumnForm.jsx';
import Icon from './Icon.jsx';
import Modal from './Modal.jsx';

export default function Column({ column, columns, filter }) {
  const dispatch = useDispatch();
  const [modal, setModal] = useState(null); // 'edit' | 'card'

  const cards = filter === 'all' ? column.cards : column.cards.filter((card) => card.priority === filter);

  const onDelete = () => {
    dispatch(deleteColumn(column._id))
      .unwrap()
      .catch((message) => toast.error(message));
  };

  return (
    <section className="column">
      <header className="column__header">
        <h2 className="column__title">{column.title}</h2>
        <div className="column__actions">
          <button type="button" onClick={() => setModal('edit')} aria-label={`Edit column ${column.title}`}>
            <Icon name="icon-pencil" size={16} />
          </button>
          <button type="button" onClick={onDelete} aria-label={`Delete column ${column.title}`}>
            <Icon name="icon-trash" size={16} />
          </button>
        </div>
      </header>

      <ul className="cards">
        {cards.map((card) => (
          <li key={card._id}>
            <Card card={card} columns={columns} />
          </li>
        ))}
      </ul>

      <button className="btn btn--primary btn--wide add-card" type="button" onClick={() => setModal('card')}>
        <span className="btn__plus"><Icon name="icon-plus" size={14} /></span>
        Add another card
      </button>

      {modal === 'edit' && (
        <Modal title="Edit column" onClose={() => setModal(null)}>
          <ColumnForm column={column} onDone={() => setModal(null)} />
        </Modal>
      )}
      {modal === 'card' && (
        <Modal title="Add card" onClose={() => setModal(null)}>
          <CardForm columnId={column._id} onDone={() => setModal(null)} />
        </Modal>
      )}
    </section>
  );
}
