import Icon from './Icon.jsx';

export default function Avatar({ user, size = 32 }) {
  if (user?.avatarURL) {
    return <img className="avatar" src={user.avatarURL} alt="" width={size} height={size} loading="lazy" />;
  }
  return (
    <span className="avatar avatar--empty" style={{ width: size, height: size }}>
      <Icon name="icon-user" size={size * 0.7} />
    </span>
  );
}
