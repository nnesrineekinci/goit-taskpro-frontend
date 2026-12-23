import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { updateAvatar, updateProfile } from '../redux/auth/operations.js';
import { selectUser } from '../redux/auth/selectors.js';
import { profileSchema } from '../utils/validation.js';
import Avatar from './Avatar.jsx';
import Icon from './Icon.jsx';
import PasswordField from './PasswordField.jsx';
import TextField from './TextField.jsx';

export default function ProfileForm({ onDone }) {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const fileInput = useRef(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(profileSchema),
    // every field except the password starts with the current value
    defaultValues: { name: user.name, email: user.email, password: '' },
  });

  const onFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast.error('Choose an image file');
    if (file.size > 3 * 1024 * 1024) return toast.error('The image must be smaller than 3 MB');
    try {
      await dispatch(updateAvatar(file)).unwrap();
    } catch (message) {
      toast.error(message);
    }
  };

  const onSubmit = async (values) => {
    const data = { name: values.name, email: values.email };
    if (values.password) data.password = values.password;
    try {
      await dispatch(updateProfile(data)).unwrap();
      toast.success('Profile updated');
      onDone();
    } catch (message) {
      toast.error(message);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="profile__avatar">
        <Avatar user={user} size={68} />
        <button className="profile__plus" type="button" onClick={() => fileInput.current.click()} aria-label="Change avatar">
          <Icon name="icon-plus" size={10} />
        </button>
        <input ref={fileInput} type="file" accept="image/*" hidden onChange={onFile} />
      </div>
      <TextField placeholder="Name" registration={register('name')} error={errors.name} autoComplete="name" />
      <TextField type="email" placeholder="Email" registration={register('email')} error={errors.email} autoComplete="email" />
      <PasswordField placeholder="New password" registration={register('password')} error={errors.password} autoComplete="new-password" />
      <button className="btn btn--primary btn--wide" type="submit" disabled={isSubmitting}>
        Send
      </button>
    </form>
  );
}
