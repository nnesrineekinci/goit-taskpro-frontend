import * as yup from 'yup';

const email = yup
  .string()
  .trim()
  .required('Email is required')
  .matches(/^[A-Za-z0-9._%+\-!#$&'*/=?^`{|}~]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/, 'Enter a valid email');

const password = yup
  .string()
  .required('Password is required')
  .min(8, 'Password must be at least 8 characters')
  .max(64, 'Password must be at most 64 characters')
  .matches(/^\S+$/, 'Password must not contain spaces');

const name = yup
  .string()
  .trim()
  .required('Name is required')
  .min(2, 'Name must be at least 2 characters')
  .max(32, 'Name must be at most 32 characters');

export const loginSchema = yup.object({ email, password });
export const registerSchema = yup.object({ name, email, password });

export const profileSchema = yup.object({
  name,
  email,
  // empty means "keep the current password"
  password: yup
    .string()
    .transform((value) => value || undefined)
    .min(8, 'Password must be at least 8 characters')
    .max(64, 'Password must be at most 64 characters')
    .matches(/^\S+$/, 'Password must not contain spaces'),
});

export const helpSchema = yup.object({
  email,
  comment: yup.string().trim().required('Comment is required').min(5, 'Write at least 5 characters'),
});

export const titleSchema = yup.object({
  title: yup.string().trim().required('Title is required').max(100, 'Title is too long'),
});

export const cardSchema = yup.object({
  title: yup.string().trim().required('Title is required').max(100, 'Title is too long'),
  description: yup.string().trim().required('Description is required').max(1000, 'Description is too long'),
  priority: yup.string().oneOf(['without', 'low', 'medium', 'high']).required(),
  deadline: yup
    .date()
    .typeError('Choose a deadline')
    .required('Choose a deadline')
    .test('not-in-past', 'Deadline cannot be in the past', (value) => {
      if (!value) return false;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return value >= today;
    }),
});
