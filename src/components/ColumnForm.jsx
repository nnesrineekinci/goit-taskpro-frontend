import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { addColumn, editColumn } from '../redux/dashboard/operations.js';
import { titleSchema } from '../utils/validation.js';
import Icon from './Icon.jsx';
import TextField from './TextField.jsx';

// Add (boardId given) or edit (column given) a column
export default function ColumnForm({ boardId, column, onDone }) {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(titleSchema), defaultValues: { title: column?.title ?? '' } });

  const onSubmit = async ({ title }) => {
    try {
      if (column) {
        await dispatch(editColumn({ id: column._id, title })).unwrap();
      } else {
        await dispatch(addColumn({ boardId, title })).unwrap();
      }
      onDone();
    } catch (message) {
      toast.error(message);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <TextField placeholder="Title" registration={register('title')} error={errors.title} />
      <button className="btn btn--primary btn--wide" type="submit" disabled={isSubmitting}>
        <span className="btn__plus"><Icon name="icon-plus" size={14} /></span>
        {column ? 'Save' : 'Add'}
      </button>
    </form>
  );
}
