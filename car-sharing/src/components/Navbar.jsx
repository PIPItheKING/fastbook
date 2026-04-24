import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar({ page, setPage }) {
  const { user, logout } = useAuth();
  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => setPage('dashboard')}>
        🚗 <span>שיתוף רכב</span>
      </div>
      <div className="navbar-tabs">
        <button
          className={page === 'dashboard' ? 'tab active' : 'tab'}
          onClick={() => setPage('dashboard')}
        >
          📅 לוח שנה
        </button>
        <button
          className={page === 'my' ? 'tab active' : 'tab'}
          onClick={() => setPage('my')}
        >
          📋 ההזמנות שלי
        </button>
        <button
          className={page === 'new' ? 'tab active' : 'tab'}
          onClick={() => setPage('new')}
        >
          ➕ הזמנה חדשה
        </button>
      </div>
      <div className="navbar-user">
        <span className="user-pill" style={{ background: user.color }}>
          {user.emoji} {user.name}
        </span>
        <button className="logout-btn" onClick={logout} title="יציאה">⏏</button>
      </div>
    </nav>
  );
}
