import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { addBoard, editBoard } from '../redux/boards/operations.js';
import { BOARD_ICONS } from '../utils/constants.js';
import { titleSchema } from '../utils/validation.js';
import BackgroundPicker from './BackgroundPicker.jsx';
import Icon from './Icon.jsx';
import TextField from './TextField.jsx';

// Create (no board) or edit (board given) form
export default function BoardForm({ board, onDone }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [icon, setIcon] = useState(board?.icon ?? BOARD_ICONS[0]);
  const [background, setBackground] = useState(board?.background ?? 'none');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(titleSchema), defaultValues: { title: board?.title ?? '' } });

  const onSubmit = async ({ title }) => {
    const values = { title, icon, background };
    try {
      if (board) {
        await dispatch(editBoard({ id: board._id, values })).unwrap();
      } else {
        const created = await dispatch(addBoard(values)).unwrap();
        navigate(`/home/${created._id}`);
      }
      onDone();
    } catch (message) {
      toast.error(message);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <TextField placeholder="Title" registration={register('title')} error={errors.title} />

      <fieldset className="picker">
        <legend className="picker__legend">Icons</legend>
        <div className="picker__list">
          {BOARD_ICONS.map((name) => (
            <label className="picker__item picker__item--icon" key={name}>
              <input type="radio" name="icon" value={name} checked={icon === name} onChange={() => setIcon(name)} />
              <span className="picker__box picker__box--icon">
                <Icon name={name} size={18} />
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <BackgroundPicker value={background} onChange={setBackground} />

      <button className="btn btn--primary btn--wide" type="submit" disabled={isSubmitting}>
        <span className="btn__plus"><Icon name="icon-plus" size={14} /></span>
        {board ? 'Edit' : 'Create'}
      </button>
    </form>
  );
}
