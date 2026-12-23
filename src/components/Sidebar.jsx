import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { logOut } from '../redux/auth/operations.js';
import { deleteBoard } from '../redux/boards/operations.js';
import { selectBoards } from '../redux/boards/slice.js';
import BoardForm from './BoardForm.jsx';
import HelpForm from './HelpForm.jsx';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';
import Modal from './Modal.jsx';

export default function Sidebar({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { boardId } = useParams();
  const boards = useSelector(selectBoards);
  const [modal, setModal] = useState(null); // { type: 'create' | 'edit' | 'help', board? }

  const closeModal = () => setModal(null);

  const onDelete = async (id) => {
    try {
      await dispatch(deleteBoard(id)).unwrap();
      if (id === boardId) navigate('/home');
    } catch (message) {
      toast.error(message);
    }
  };

  const onLogout = async () => {
    await dispatch(logOut());
    navigate('/welcome');
  };

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <Logo />

        <p className="sidebar__label">My boards</p>
        <div className="sidebar__create">
          <span>Create a new board</span>
          <button className="btn-icon" type="button" onClick={() => setModal({ type: 'create' })} aria-label="Create a new board">
            <Icon name="icon-plus" size={20} />
          </button>
        </div>

        <ul className="boards">
          {boards.map((board) => (
            <li key={board._id}>
              <NavLink className="boards__item" to={`/home/${board._id}`} onClick={onClose}>
                <Icon name={board.icon} size={18} />
                <span className="boards__title">{board.title}</span>
                <span className="boards__actions">
                  <button
                    type="button"
                    aria-label={`Edit ${board.title}`}
                    onClick={(event) => {
                      event.preventDefault();
                      setModal({ type: 'edit', board });
                    }}
                  >
                    <Icon name="icon-pencil" size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${board.title}`}
                    onClick={(event) => {
                      event.preventDefault();
                      onDelete(board._id);
                    }}
                  >
                    <Icon name="icon-trash" size={16} />
                  </button>
                </span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="help">
          <img className="help__plant" src={`${import.meta.env.BASE_URL}plant.webp`} alt="" width="27" height="39" />
          <p className="help__text">
            If you need help with <span className="help__accent">TaskPro</span>, check out our support resources or
            reach out to our customer support team.
          </p>
          <button className="help__button" type="button" onClick={() => setModal({ type: 'help' })}>
            <Icon name="icon-help" size={20} />
            Need help?
          </button>
        </div>

        <button className="sidebar__logout" type="button" onClick={onLogout}>
          <Icon name="icon-logout" size={32} />
          Log out
        </button>
      </aside>

      {modal?.type === 'create' && (
        <Modal title="New board" onClose={closeModal}>
          <BoardForm
            onDone={() => {
              closeModal();
              onClose(); // the drawer on small screens closes after the new board opens
            }}
          />
        </Modal>
      )}
      {modal?.type === 'edit' && (
        <Modal title="Edit board" onClose={closeModal}>
          <BoardForm board={modal.board} onDone={closeModal} />
        </Modal>
      )}
      {modal?.type === 'help' && (
        <Modal title="Need help" onClose={closeModal}>
          <HelpForm onDone={closeModal} />
        </Modal>
      )}
    </>
  );
}
