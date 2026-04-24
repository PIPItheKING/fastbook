import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { subscribeBookings, deleteBooking } from '../firebase/bookings';
import { format, isPast } from 'date-fns';
import { he } from 'date-fns/locale';
import './MyBookings.css';

export default function MyBookings({ setPage }) {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    const unsub = subscribeBookings(setBookings);
    return () => unsub();
  }, []);

  const mine = bookings.filter((b) => b.userCode === user.code);
  const upcoming = mine.filter((b) => !isPast(b.endTime));
  const past = mine.filter((b) => isPast(b.endTime));

  async function handleDelete(id) {
    if (!window.confirm('למחוק את ההזמנה הזו?')) return;
    setDeleting(id);
    try {
      await deleteBooking(id);
    } finally {
      setDeleting(null);
    }
  }

  function BookingCard({ b, showDelete }) {
    const isPastBooking = isPast(b.endTime);
    return (
      <div className={`booking-card ${isPastBooking ? 'past' : ''}`}>
        <div className="booking-color-stripe" style={{ background: user.color }} />
        <div className="booking-info">
          <p className="booking-reason">"{b.reason}"</p>
          <p className="booking-time">
            📅 {format(b.startTime, 'EEEE, dd/MM/yyyy', { locale: he })}
            <br />
            🕐 {format(b.startTime, 'HH:mm', { locale: he })} — {format(b.endTime, 'HH:mm', { locale: he })}
          </p>
        </div>
        {showDelete && (
          <button
            className="delete-btn"
            onClick={() => handleDelete(b.id)}
            disabled={deleting === b.id}
            title="מחק הזמנה"
          >
            {deleting === b.id ? '⏳' : '🗑'}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="mybookings-wrap">
      <div className="mybookings-header">
        <h2>📋 ההזמנות שלי</h2>
        <button className="new-btn-sm" onClick={() => setPage('new')}>➕ הזמנה חדשה</button>
      </div>

      <div className="user-badge" style={{ background: user.color }}>
        {user.emoji} {user.name}
      </div>

      {mine.length === 0 && (
        <div className="empty-state">
          <span>🚗</span>
          <p>אין לך הזמנות עדיין</p>
          <button className="new-btn-sm" onClick={() => setPage('new')}>הזמן עכשיו</button>
        </div>
      )}

      {upcoming.length > 0 && (
        <section>
          <h3 className="section-title">⏳ הזמנות קרובות ({upcoming.length})</h3>
          <div className="booking-list">
            {upcoming.map((b) => <BookingCard key={b.id} b={b} showDelete />)}
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section>
          <h3 className="section-title">🕰 הזמנות קודמות ({past.length})</h3>
          <div className="booking-list">
            {past.map((b) => <BookingCard key={b.id} b={b} showDelete={false} />)}
          </div>
        </section>
      )}
    </div>
  );
}
