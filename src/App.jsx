import { lazy, Suspense, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import PrivateRoute from './components/PrivateRoute.jsx';
import RestrictedRoute from './components/RestrictedRoute.jsx';
import Loader from './components/Loader.jsx';
import { refreshUser } from './redux/auth/operations.js';
import { selectIsRefreshing, selectUser } from './redux/auth/selectors.js';
import { applyTheme, getSavedTheme } from './utils/theme.js';

const WelcomePage = lazy(() => import('./pages/WelcomePage/WelcomePage.jsx'));
const AuthPage = lazy(() => import('./pages/AuthPage/AuthPage.jsx'));
const HomePage = lazy(() => import('./pages/HomePage/HomePage.jsx'));
const ScreensPage = lazy(() => import('./pages/ScreensPage/ScreensPage.jsx'));
const EmptyBoard = lazy(() => import('./pages/HomePage/EmptyBoard.jsx'));

export default function App() {
  const dispatch = useDispatch();
  const isRefreshing = useSelector(selectIsRefreshing);
  const user = useSelector(selectUser);

  useEffect(() => {
    dispatch(refreshUser());
  }, [dispatch]);

  // the theme of the user wins, before that the last saved one is used
  useEffect(() => {
    applyTheme(user?.theme ?? getSavedTheme());
  }, [user?.theme]);

  if (isRefreshing) return <Loader forced />;

  return (
    <>
      <Suspense fallback={<Loader forced />}>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/welcome" element={<RestrictedRoute component={<WelcomePage />} redirectTo="/home" />} />
          <Route path="/auth/:id" element={<RestrictedRoute component={<AuthPage />} redirectTo="/home" />} />
          <Route path="/home" element={<PrivateRoute component={<HomePage />} redirectTo="/welcome" />}>
            <Route index element={<EmptyBoard />} />
            <Route path=":boardId" element={<ScreensPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <Loader />
      <Toaster position="top-right" />
    </>
  );
}
