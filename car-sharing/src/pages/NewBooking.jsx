import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { addBooking, subscribeBookings, hasOverlap } from '../firebase/bookings';
import { format, addHours, parseISO } from 'date-fns';
import './NewBooking.css';

function toLocalDatetimeValue(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export default function NewBooking({ prefilledDate, setPage }) {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [reason, setReason] = useState('');
  const [startVal, setStartVal] = useState('');
  const [endVal, setEndVal] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsub = subscribeBookings(setBookings);
    return () => unsub();
  }, []);

  useEffect(() => {
    const base = prefilledDate ? new Date(prefilledDate + 'T09:00') : new Date();
    base.setMinutes(0, 0, 0);
    const start = base;
    const end = addHours(start, 1);
    setStartVal(toLocalDatetimeValue(start));
    setEndVal(toLocalDatetimeValue(end));
  }, [prefilledDate]);

  function handleStartChange(e) {
    setStartVal(e.target.value);
    if (e.target.value) {
      const s = new Date(e.target.value);
      setEndVal(toLocalDatetimeValue(addHours(s, 1)));
    }
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const start = new Date(startVal);
    const end = new Date(endVal);

    if (isNaN(start) || isNaN(end)) {
      setError('יש לבחור תאריכים תקינים.');
      return;
    }
    if (end <= start) {
      setError('זמן הסיום חייב להיות אחרי זמן ההתחלה.');
      return;
    }
    if (!reason.trim()) {
      setError('יש לציין סיבה לשימוש ברכב.');
      return;
    }
    if (hasOverlap(bookings, start, end)) {
      setError('הרכב כבר שמור בזמן זה. אנא בחר זמן אחר.');
      return;
    }

    setLoading(true);
    try {
      await addBooking({
        userName: user.name,
        userCode: user.code,
        userColor: user.color,
        startTime: start,
        endTime: end,
        reason: reason.trim(),
      });
      setSuccess(true);
      setTimeout(() => { setSuccess(false); setPage('dashboard'); }, 1800);
    } catch (err) {
      setError('אירעה שגיאה. נסה שוב.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="newbooking-wrap">
      <div className="newbooking-card">
        <h2 className="newbooking-title">➕ הזמנה חדשה</h2>

        {success ? (
          <div className="success-msg">
            <span>✅</span>
            <p>ההזמנה נשמרה בהצלחה!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="newbooking-form">
            <div className="form-group">
              <label>📅 תאריך ושעת התחלה</label>
              <input
                type="datetime-local"
                value={startVal}
                onChange={handleStartChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>🏁 תאריך ושעת סיום</label>
              <input
                type="datetime-local"
                value={endVal}
                onChange={(e) => { setEndVal(e.target.value); setError(''); }}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>💬 סיבה לשימוש ברכב</label>
              <textarea
                value={reason}
                onChange={(e) => { setReason(e.target.value); setError(''); }}
                placeholder="למשל: נסיעה לשדה התעופה, קניות, פגישה עסקית..."
                rows={3}
                required
                className="form-textarea"
              />
            </div>

            {error && (
              <div className="form-error">⚠️ {error}</div>
            )}

            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={() => setPage('dashboard')}>
                ביטול
              </button>
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? '⏳ שומר...' : '✅ שמור הזמנה'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
