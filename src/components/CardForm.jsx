import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import DatePicker from 'react-datepicker';
import toast from 'react-hot-toast';
import 'react-datepicker/dist/react-datepicker.css';
import { addCard, editCard } from '../redux/dashboard/operations.js';
import { PRIORITIES } from '../utils/constants.js';
import { cardSchema } from '../utils/validation.js';
import Icon from './Icon.jsx';
import TextField from './TextField.jsx';

// Add (columnId given) or edit (card given) a card
export default function CardForm({ columnId, card, onDone }) {
  const dispatch = useDispatch();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(cardSchema),
    defaultValues: {
      title: card?.title ?? '',
      description: card?.description ?? '',
      priority: card?.priority ?? 'without',
      deadline: card ? new Date(card.deadline) : new Date(),
    },
  });

  const onSubmit = async (values) => {
    const data = { ...values, deadline: values.deadline.toISOString() };
    try {
      if (card) {
        await dispatch(editCard({ id: card._id, values: data })).unwrap();
      } else {
        await dispatch(addCard({ columnId, values: data })).unwrap();
      }
      onDone();
    } catch (message) {
      toast.error(message);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <TextField placeholder="Title" registration={register('title')} error={errors.title} />
      <TextField multiline placeholder="Description" registration={register('description')} error={errors.description} />

      <fieldset className="priorities priorities--form">
        <legend className="priorities__legend">Label color</legend>
        <div className="priorities__row">
          {PRIORITIES.map(({ value, label }) => (
            <label className="priorities__radio" key={value} title={label}>
              <input type="radio" value={value} {...register('priority')} />
              <span className={`dot dot--${value} dot--big`} />
              <span className="visually-hidden">{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <span className="priorities__legend">Deadline</span>
        <Controller
          control={control}
          name="deadline"
          render={({ field }) => (
            <DatePicker
              selected={field.value}
              onChange={field.onChange}
              minDate={new Date()}
              dateFormat="dd/MM/yyyy"
              className="input"
              calendarStartDay={1}
              ariaLabelledBy="deadline"
            />
          )}
        />
        {errors.deadline && <span className="field__error">{errors.deadline.message}</span>}
      </div>

      <button className="btn btn--primary btn--wide" type="submit" disabled={isSubmitting}>
        <span className="btn__plus"><Icon name="icon-plus" size={14} /></span>
        {card ? 'Edit' : 'Add'}
      </button>
    </form>
  );
}
