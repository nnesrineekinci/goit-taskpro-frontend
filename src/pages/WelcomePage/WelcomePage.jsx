import { Link } from 'react-router-dom';
import Logo from '../../components/Logo.jsx';

export default function WelcomePage() {
  return (
    <main className="welcome">
      <div className="welcome__card">
        <img
          className="welcome__image"
          src={`${import.meta.env.BASE_URL}welcome.webp`}
          alt=""
          width="124"
          height="124"
        />
        <Logo size="l" />
        <p className="welcome__text">
          Supercharge your productivity and take control of your tasks with Task Pro - Don&apos;t wait, start
          achieving your goals now!
        </p>
        <Link className="btn btn--primary btn--wide" to="/auth/register">
          Registration
        </Link>
        <Link className="welcome__login" to="/auth/login">
          Log In
        </Link>
      </div>
    </main>
  );
}
