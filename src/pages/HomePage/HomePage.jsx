import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet } from 'react-router-dom';
import toast from 'react-hot-toast';
import Header from '../../components/Header.jsx';
import Sidebar from '../../components/Sidebar.jsx';
import { fetchBoards } from '../../redux/boards/operations.js';

export default function HomePage() {
  const dispatch = useDispatch();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchBoards())
      .unwrap()
      .catch((message) => toast.error(message));
  }, [dispatch]);

  return (
    <div className="home">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="home__main">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        <Outlet />
      </div>
    </div>
  );
}
