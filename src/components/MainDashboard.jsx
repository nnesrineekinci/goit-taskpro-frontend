import { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectColumns } from '../redux/dashboard/slice.js';
import Column from './Column.jsx';
import ColumnForm from './ColumnForm.jsx';
import Icon from './Icon.jsx';
import Modal from './Modal.jsx';

// Columns in a row. Only this block scrolls sideways, the header and the sidebar stay.
export default function MainDashboard({ board, filter }) {
  const columns = useSelector(selectColumns);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="main-dashboard">
      <ul className="columns">
        {columns.map((column) => (
          <li className="columns__item" key={column._id}>
            <Column column={column} columns={columns} filter={filter} />
          </li>
        ))}
        <li className="columns__item">
          <button className="add-column" type="button" onClick={() => setIsOpen(true)}>
            <span className="add-column__plus"><Icon name="icon-plus" size={14} /></span>
            Add another column
          </button>
        </li>
      </ul>
      {isOpen && (
        <Modal title="Add column" onClose={() => setIsOpen(false)}>
          <ColumnForm boardId={board._id} onDone={() => setIsOpen(false)} />
        </Modal>
      )}
    </div>
  );
}
