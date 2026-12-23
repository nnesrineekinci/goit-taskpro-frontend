import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { updateTheme } from '../redux/auth/operations.js';
import { selectUser } from '../redux/auth/selectors.js';
import { THEMES } from '../utils/constants.js';
import { applyTheme } from '../utils/theme.js';
import Avatar from './Avatar.jsx';
import Icon from './Icon.jsx';
import Modal from './Modal.jsx';
import ProfileForm from './ProfileForm.jsx';

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

function ThemeSelect({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  return (
    <div className="theme" ref={ref}>
      <button className="theme__button" type="button" onClick={() => setOpen((v) => !v)} aria-haspopup="listbox" aria-expanded={open}>
        Theme
        <Icon name="icon-chevron" size={16} />
      </button>
      {open && (
        <ul className="theme__list" role="listbox">
          {THEMES.map((theme) => (
            <li key={theme}>
              <button
                className={`theme__item ${theme === value ? 'theme__item--active' : ''}`}
                type="button"
                role="option"
                aria-selected={theme === value}
                onClick={() => {
                  setOpen(false);
                  onChange(theme);
                }}
              >
                {capitalize(theme)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Header({ onMenuClick }) {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const changeTheme = (theme) => {
    applyTheme(theme); // the page changes at once, the server saves it in the background
    dispatch(updateTheme(theme))
      .unwrap()
      .catch((message) => toast.error(message));
  };

  return (
    <header className="header">
      <button className="header__menu" type="button" onClick={onMenuClick} aria-label="Open menu">
        <Icon name="icon-menu" size={32} />
      </button>
      <div className="header__right">
        <ThemeSelect value={user?.theme} onChange={changeTheme} />
        <button className="userinfo" type="button" onClick={() => setIsProfileOpen(true)} aria-label="Edit profile">
          <span className="userinfo__name">{user?.name}</span>
          <Avatar user={user} size={32} />
        </button>
      </div>
      {isProfileOpen && (
        <Modal title="Edit profile" onClose={() => setIsProfileOpen(false)}>
          <ProfileForm onDone={() => setIsProfileOpen(false)} />
        </Modal>
      )}
    </header>
  );
}
