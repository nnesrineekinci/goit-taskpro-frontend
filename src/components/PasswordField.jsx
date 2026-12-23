import { useState } from 'react';
import Icon from './Icon.jsx';

// Password input with the "eye" button: the value is hidden by default
export default function PasswordField({ registration, error, placeholder = 'Password', autoComplete }) {
  const [visible, setVisible] = useState(false);

  return (
    <label className="field">
      <span className="field__wrap">
        <input
          className={`input ${error ? 'input--error' : ''}`}
          type={visible ? 'text' : 'password'}
          placeholder={placeholder}
          autoComplete={autoComplete}
          {...registration}
        />
        <button
          className="field__eye"
          type="button"
          onClick={() => setVisible((value) => !value)}
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          <Icon name={visible ? 'icon-eye-off' : 'icon-eye'} size={20} />
        </button>
      </span>
      {error && <span className="field__error">{error.message}</span>}
    </label>
  );
}
