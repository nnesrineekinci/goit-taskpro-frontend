import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { sendHelp } from '../redux/auth/operations.js';
import { selectUser } from '../redux/auth/selectors.js';
import { helpSchema } from '../utils/validation.js';
import TextField from './TextField.jsx';

export default function HelpForm({ onDone }) {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(helpSchema), defaultValues: { email: user?.email ?? '', comment: '' } });

  const onSubmit = async (values) => {
    try {
      await dispatch(sendHelp(values)).unwrap();
      toast.success('Your request was sent');
      onDone();
    } catch (message) {
      toast.error(message);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <TextField type="email" placeholder="Email address" registration={register('email')} error={errors.email} />
      <TextField multiline placeholder="Comment" registration={register('comment')} error={errors.comment} />
      <button className="btn btn--primary btn--wide" type="submit" disabled={isSubmitting}>
        Send
      </button>
    </form>
  );
}
