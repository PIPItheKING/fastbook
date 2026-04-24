import { useEffect, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import heLocale from '@fullcalendar/core/locales/he';
import { subscribeBookings } from '../firebase/bookings';
import { format } from 'date-fns';
import { he } from 'date-fns/locale';
import './Dashboard.css';

export default function Dashboard({ setPage, setPrefilledDate }) {
  const [bookings, setBookings] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const unsub = subscribeBookings(setBookings);
    return () => unsub();
  }, []);

  const events = bookings.map((b) => ({
    id: b.id,
    title: `${b.userName}: ${b.reason}`,
    start: b.startTime,
    end: b.endTime,
    backgroundColor: b.userColor,
    borderColor: b.userColor,
    extendedProps: b,
  }));

  function handleDateClick(info) {
    setPrefilledDate(info.dateStr);
    setPage('new');
  }

  function handleEventClick(info) {
    setSelected(info.event.extendedProps);
  }

  return (
    <div className="dashboard-wrap">
      <div className="dashboard-header">
        <h2>📅 לוח שנה משותף</h2>
        <button className="new-btn" onClick={() => setPage('new')}>➕ הזמנה חדשה</button>
      </div>

      <div className="calendar-box">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          locale={heLocale}
          direction="rtl"
          events={events}
          dateClick={handleDateClick}
          eventClick={handleEventClick}
          headerToolbar={{
            start: 'prev,next today',
            center: 'title',
            end: 'dayGridMonth,timeGridWeek,timeGridDay',
          }}
          height="auto"
          allDaySlot={false}
          slotMinTime="06:00:00"
          slotMaxTime="23:00:00"
          nowIndicator
        />
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-color-bar" style={{ background: selected.userColor }} />
            <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
            <div className="modal-body">
              <div className="modal-user">
                {selected.userColor && (
                  <span className="dot" style={{ background: selected.userColor }} />
                )}
                <strong>{selected.userName}</strong>
              </div>
              <p className="modal-reason">"{selected.reason}"</p>
              <p className="modal-time">
                📅 {format(new Date(selected.startTime), 'dd/MM/yyyy HH:mm', { locale: he })}
                {' — '}
                {format(new Date(selected.endTime), 'HH:mm', { locale: he })}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
