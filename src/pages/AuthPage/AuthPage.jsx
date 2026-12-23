import { Link, Navigate, useParams } from 'react-router-dom';
import LoginForm from '../../components/LoginForm.jsx';
import RegisterForm from '../../components/RegisterForm.jsx';

// One page for both forms: /auth/login and /auth/register
export default function AuthPage() {
  const { id } = useParams();

  if (id !== 'login' && id !== 'register') return <Navigate to="/auth/login" replace />;

  return (
    <main className="auth">
      <div className="auth__card">
        <nav className="auth__tabs">
          <Link className={`auth__tab ${id === 'register' ? 'auth__tab--active' : ''}`} to="/auth/register">
            Registration
          </Link>
          <Link className={`auth__tab ${id === 'login' ? 'auth__tab--active' : ''}`} to="/auth/login">
            Log In
          </Link>
        </nav>
        {id === 'login' ? <LoginForm /> : <RegisterForm />}
      </div>
    </main>
  );
}
