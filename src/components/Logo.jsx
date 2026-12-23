import Icon from './Icon.jsx';

export default function Logo({ size = 'm' }) {
  return (
    <div className={`logo logo--${size}`}>
      <Icon name="icon-logo" size={size === 'l' ? 48 : 32} className="logo__icon" />
      <span className="logo__text">Task Pro</span>
    </div>
  );
}
