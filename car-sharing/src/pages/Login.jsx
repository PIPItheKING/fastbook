import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const { login } = useAuth();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const ok = login(code);
    if (!ok) {
      setError('קוד לא נכון. נסה שוב.');
      setShake(true);
      setTimeout(() => setShake(false), 600);
      setCode('');
    }
  }

  return (
    <div className="login-bg">
      <div className={`login-card ${shake ? 'shake' : ''}`}>
        <div className="login-car-icon">🚗</div>
        <h1 className="login-title">שיתוף רכב</h1>
        <p className="login-subtitle">הזן את הקוד האישי שלך כדי להתחבר</p>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="password"
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(e) => { setCode(e.target.value); setError(''); }}
            placeholder="קוד אישי"
            className="login-input"
            autoFocus
          />
          {error && <p className="login-error">{error}</p>}
          <button type="submit" className="login-btn" disabled={!code}>
            כניסה →
          </button>
        </form>
        <p className="login-hint">רק 3 משתמשים רשומים במערכת</p>
      </div>
    </div>
  );
}
