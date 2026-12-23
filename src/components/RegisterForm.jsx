import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { register as registerUser } from '../redux/auth/operations.js';
import { registerSchema } from '../utils/validation.js';
import PasswordField from './PasswordField.jsx';
import TextField from './TextField.jsx';

export default function RegisterForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(registerSchema), defaultValues: { name: '', email: '', password: '' } });

  // the user is logged in automatically after a successful registration
  const onSubmit = async (values) => {
    try {
      await dispatch(registerUser(values)).unwrap();
      navigate('/home');
    } catch (message) {
      toast.error(message);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <TextField placeholder="Enter your name" registration={register('name')} error={errors.name} autoComplete="name" />
      <TextField type="email" placeholder="Enter your email" registration={register('email')} error={errors.email} autoComplete="email" />
      <PasswordField placeholder="Create a password" registration={register('password')} error={errors.password} autoComplete="new-password" />
      <button className="btn btn--primary btn--wide" type="submit" disabled={isSubmitting}>
        Register Now
      </button>
    </form>
  );
}
