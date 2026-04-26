import { Routes, Route, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from './components/common/Navbar';
import Toast from './components/common/Toast';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Tracker from './pages/Tracker';
import Dashboard from './pages/Dashboard';
import Favorites from './pages/Favorites';
import Alerts from './pages/Alerts';
import Airports from './pages/Airports';
import AirportDetails from './pages/AirportDetails';
import FlightDetails from './pages/FlightDetails';
import AdminPanel from './pages/AdminPanel';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

function App() {
  const location = useLocation();
  const isTrackerPage = location.pathname === '/tracker';

  return (
    <div className="min-h-screen bg-dark-900">
      {!isTrackerPage && <Navbar />}
      {isTrackerPage && <Navbar transparent />}
      <Toast />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/tracker" element={<Tracker />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/airports" element={<Airports />} />
        <Route path="/airports/:code" element={<AirportDetails />} />
        <Route path="/flights/:icao24" element={<FlightDetails />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
