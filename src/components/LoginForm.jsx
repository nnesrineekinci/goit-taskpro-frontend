import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { logIn } from '../redux/auth/operations.js';
import { loginSchema } from '../utils/validation.js';
import PasswordField from './PasswordField.jsx';
import TextField from './TextField.jsx';

export default function LoginForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(loginSchema), defaultValues: { email: '', password: '' } });

  const onSubmit = async (values) => {
    try {
      await dispatch(logIn(values)).unwrap();
      navigate('/home');
    } catch (message) {
      toast.error(message);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <TextField type="email" placeholder="Enter your email" registration={register('email')} error={errors.email} autoComplete="email" />
      <PasswordField placeholder="Confirm a password" registration={register('password')} error={errors.password} autoComplete="current-password" />
      <button className="btn btn--primary btn--wide" type="submit" disabled={isSubmitting}>
        Log In Now
      </button>
    </form>
  );
}
