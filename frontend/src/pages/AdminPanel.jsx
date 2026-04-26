import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../api';
import { addToast } from '../store/uiSlice';
import { MdAdminPanelSettings, MdBlock, MdCheckCircle, MdPeople, MdFlight, MdAnalytics } from 'react-icons/md';
import Loader from '../components/common/Loader';

export default function AdminPanel() {
  const { isAuthenticated, user } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('users');

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'ADMIN') {
      navigate('/');
      return;
    }
    fetchData();
  }, [isAuthenticated, user]);

  const fetchData = async () => {
    try {
      const [usersRes, statsRes, logsRes] = await Promise.all([
        adminAPI.getUsers(),
        adminAPI.getStats(),
        adminAPI.getLogs(),
      ]);
      setUsers(usersRes.data);
      setStats(statsRes.data);
      setLogs(logsRes.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleToggleBlock = async (userId) => {
    try {
      const res = await adminAPI.toggleBlock(userId);
      setUsers(prev => prev.map(u => u.id === userId ? res.data : u));
      dispatch(addToast({ type: 'success', message: `User ${res.data.isActive ? 'unblocked' : 'blocked'}` }));
    } catch (e) {
      dispatch(addToast({ type: 'error', message: 'Action failed' }));
    }
  };

  if (loading) return <div className="min-h-screen pt-24 flex items-center justify-center"><Loader size="lg" /></div>;

  const tabs = [
    { id: 'users', label: 'Users', icon: <MdPeople /> },
    { id: 'stats', label: 'Statistics', icon: <MdAnalytics /> },
    { id: 'logs', label: 'Logs', icon: <MdAdminPanelSettings /> },
  ];

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 bg-dark-900">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/15 to-indigo-500/10 flex items-center justify-center border border-purple-500/15">
              <MdAdminPanelSettings className="text-purple-400" size={20} />
            </div>
            Admin Panel
          </h1>
          <p className="text-gray-500 mt-1">Manage users and monitor system</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-0.5 mb-6 glass-card-light p-1 rounded-xl w-fit">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                tab === t.id
                  ? 'bg-sky-primary/15 text-sky-primary shadow-sm'
                  : 'text-gray-500 hover:text-gray-300 hover:bg-white/[0.03]'
              }`}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {tab === 'users' && (
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.05]">
                    <th className="text-left p-4 text-gray-500 font-medium text-xs uppercase tracking-wider">User</th>
                    <th className="text-left p-4 text-gray-500 font-medium text-xs uppercase tracking-wider">Email</th>
                    <th className="text-left p-4 text-gray-500 font-medium text-xs uppercase tracking-wider">Role</th>
                    <th className="text-left p-4 text-gray-500 font-medium text-xs uppercase tracking-wider">Status</th>
                    <th className="text-left p-4 text-gray-500 font-medium text-xs uppercase tracking-wider">Joined</th>
                    <th className="text-right p-4 text-gray-500 font-medium text-xs uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} className="border-b border-white/[0.03] hover:bg-white/[0.01] transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-primary to-sky-secondary flex items-center justify-center text-xs font-bold text-white">
                            {u.fullName?.[0]}
                          </div>
                          <span className="text-white font-medium">{u.fullName}</span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-400">{u.email}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                          u.role === 'ADMIN' ? 'bg-purple-500/10 text-purple-400' : 'bg-gray-500/[0.08] text-gray-400'
                        }`}>{u.role}</span>
                      </td>
                      <td className="p-4">
                        <span className={`flex items-center gap-1 text-xs ${u.isActive ? 'text-emerald-400' : 'text-red-400'}`}>
                          {u.isActive ? <MdCheckCircle /> : <MdBlock />}
                          {u.isActive ? 'Active' : 'Blocked'}
                        </span>
                      </td>
                      <td className="p-4 text-gray-500 text-xs">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}</td>
                      <td className="p-4 text-right">
                        <button onClick={() => handleToggleBlock(u.id)}
                          className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                            u.isActive ? 'bg-red-500/[0.06] text-red-400 hover:bg-red-500/[0.12]' : 'bg-emerald-500/[0.06] text-emerald-400 hover:bg-emerald-500/[0.12]'
                          }`}>
                          {u.isActive ? 'Block' : 'Unblock'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'stats' && stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Live Flights', value: stats.totalLiveFlights, gradient: 'from-sky-primary to-sky-secondary' },
              { label: 'Users', value: stats.totalUsers, gradient: 'from-purple-500 to-indigo-500' },
              { label: 'Favorites', value: stats.totalFavorites, gradient: 'from-red-500 to-pink-500' },
              { label: 'Alerts', value: stats.totalAlerts, gradient: 'from-amber-500 to-orange-500' },
              { label: 'Airports', value: stats.totalAirports, gradient: 'from-emerald-500 to-teal-500' },
              { label: 'Airlines', value: stats.totalAirlines, gradient: 'from-blue-500 to-sky-primary' },
              { label: 'Avg Altitude', value: `${Math.round(stats.averageAltitude).toLocaleString()} ft`, gradient: 'from-teal-500 to-cyan-500' },
              { label: 'Avg Speed', value: `${Math.round(stats.averageSpeed)} km/h`, gradient: 'from-orange-500 to-amber-500' },
            ].map((s, i) => (
              <div key={i} className="glass-card p-5 relative overflow-hidden">
                <div className={`stat-accent-line bg-gradient-to-r ${s.gradient} opacity-60`} />
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-gray-500 mt-1 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'logs' && (
          <div className="glass-card p-5">
            {logs.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-8">No admin logs yet</p>
            ) : (
              <div className="space-y-1">
                {logs.map(log => (
                  <div key={log.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/[0.02] transition-colors">
                    <div className="w-2 h-2 rounded-full bg-sky-primary flex-shrink-0" />
                    <div className="flex-1">
                      <span className="text-sm text-white font-medium">{log.action}</span>
                      <span className="text-sm text-gray-500 ml-2">{log.details}</span>
                    </div>
                    <span className="text-xs text-gray-600">{log.createdAt ? new Date(log.createdAt).toLocaleString() : ''}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
