import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NewBooking from './pages/NewBooking';
import MyBookings from './pages/MyBookings';
import Navbar from './components/Navbar';

function AppInner() {
  const { user } = useAuth();
  const [page, setPage] = useState('dashboard');
  const [prefilledDate, setPrefilledDate] = useState('');

  if (!user) return <Login />;

  return (
    <div className="app-root">
      <Navbar page={page} setPage={setPage} />
      <main>
        {page === 'dashboard' && (
          <Dashboard setPage={setPage} setPrefilledDate={setPrefilledDate} />
        )}
        {page === 'new' && (
          <NewBooking prefilledDate={prefilledDate} setPage={setPage} />
        )}
        {page === 'my' && (
          <MyBookings setPage={setPage} />
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}
