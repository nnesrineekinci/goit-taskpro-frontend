import { useState } from 'react';
import Filters from './Filters.jsx';
import Icon from './Icon.jsx';
import Modal from './Modal.jsx';

export default function HeaderDashboard({ board, filter, onFilterChange }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="dashboard-header">
      <h1 className="dashboard-header__title">{board.title}</h1>
      <button className="dashboard-header__filters" type="button" onClick={() => setIsOpen(true)}>
        <Icon name="icon-filter" size={16} />
        Filters
      </button>
      {isOpen && (
        <Modal title="Filters" onClose={() => setIsOpen(false)}>
          <Filters board={board} filter={filter} onFilterChange={onFilterChange} />
        </Modal>
      )}
    </div>
  );
}
