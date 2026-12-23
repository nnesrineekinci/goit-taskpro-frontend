import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import BoardBackground from '../../components/BoardBackground.jsx';
import HeaderDashboard from '../../components/HeaderDashboard.jsx';
import MainDashboard from '../../components/MainDashboard.jsx';
import { fetchBoard } from '../../redux/dashboard/operations.js';
import { selectBoard } from '../../redux/dashboard/slice.js';

// /home/:boardId, the open board with its columns and cards
export default function ScreensPage() {
  const { boardId } = useParams();
  // key: every board starts with a fresh filter and "not found" state
  return <Screens key={boardId} boardId={boardId} />;
}

function Screens({ boardId }) {
  const dispatch = useDispatch();
  const board = useSelector(selectBoard);
  const [filter, setFilter] = useState('all');
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    dispatch(fetchBoard(boardId))
      .unwrap()
      .catch((message) => {
        toast.error(message);
        setNotFound(true);
      });
  }, [dispatch, boardId]);

  if (notFound) return <Navigate to="/home" replace />;
  if (!board || board._id !== boardId) return null;

  return (
    <section className="screens">
      <BoardBackground background={board.background} />
      <HeaderDashboard board={board} filter={filter} onFilterChange={setFilter} />
      <MainDashboard board={board} filter={filter} />
    </section>
  );
}
