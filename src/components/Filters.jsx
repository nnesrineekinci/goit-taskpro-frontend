import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { editBoard } from '../redux/boards/operations.js';
import { PRIORITIES } from '../utils/constants.js';
import BackgroundPicker from './BackgroundPicker.jsx';

export default function Filters({ board, filter, onFilterChange }) {
  const dispatch = useDispatch();

  // the background is saved on the server, so it stays after the user logs out
  const changeBackground = (background) => {
    dispatch(editBoard({ id: board._id, values: { background } }))
      .unwrap()
      .catch((message) => toast.error(message));
  };

  return (
    <div className="filters">
      <BackgroundPicker name="filter-background" value={board.background} onChange={changeBackground} />

      <fieldset className="priorities">
        <legend className="priorities__legend">Label color</legend>
        <button className="priorities__all" type="button" onClick={() => onFilterChange('all')}>
          Show all
        </button>
        {PRIORITIES.map(({ value, label }) => (
          <label className="priorities__item" key={value}>
            <input type="radio" name="priority-filter" checked={filter === value} onChange={() => onFilterChange(value)} />
            <span className={`dot dot--${value}`} />
            {label}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
