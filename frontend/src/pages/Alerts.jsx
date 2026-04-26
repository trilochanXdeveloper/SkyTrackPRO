import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { alertAPI } from '../api';
import { addToast } from '../store/uiSlice';
import { MdNotifications, MdDelete, MdAdd, MdFlightLand, MdFlightTakeoff, MdWarning, MdHeight } from 'react-icons/md';
import Loader from '../components/common/Loader';

const ALERT_TYPES = [
  { value: 'LANDED', label: 'Landed', icon: <MdFlightLand />, desc: 'Notify when flight lands' },
  { value: 'DEPARTED', label: 'Departed', icon: <MdFlightTakeoff />, desc: 'Notify when flight departs' },
  { value: 'DELAYED', label: 'Delayed', icon: <MdWarning />, desc: 'Notify when flight is delayed' },
  { value: 'ALTITUDE_DROP', label: 'Altitude Drop', icon: <MdHeight />, desc: 'Notify on altitude drop' },
  { value: 'REACHED_DESTINATION', label: 'Reached Destination', icon: <MdFlightLand />, desc: 'Notify on arrival' },
];

export default function Alerts() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector(s => s.auth);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ icao24: '', flightCallsign: '', alertType: 'LANDED' });

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login'); return; }
    fetchAlerts();
  }, [isAuthenticated]);

  const fetchAlerts = async () => {
    try {
      const res = await alertAPI.getAll();
      setAlerts(res.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await alertAPI.create(form);
      setAlerts(prev => [res.data, ...prev]);
      setShowCreate(false);
      setForm({ icao24: '', flightCallsign: '', alertType: 'LANDED' });
      dispatch(addToast({ type: 'success', message: 'Alert created!' }));
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.response?.data?.message || 'Failed to create alert' }));
    }
  };

  const handleDelete = async (id) => {
    try {
      await alertAPI.remove(id);
      setAlerts(prev => prev.filter(a => a.id !== id));
      dispatch(addToast({ type: 'success', message: 'Alert removed' }));
    } catch (e) {
      dispatch(addToast({ type: 'error', message: 'Failed to delete' }));
    }
  };

  if (loading) return <div className="min-h-screen pt-24 flex items-center justify-center"><Loader size="lg" /></div>;

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 bg-dark-900">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-primary/15 to-sky-secondary/10 flex items-center justify-center border border-sky-primary/15">
                <MdNotifications className="text-sky-primary" size={20} />
              </div>
              Alerts
            </h1>
            <p className="text-gray-500 mt-1">{alerts.length} active alerts</p>
          </div>
          <button onClick={() => setShowCreate(true)} className="btn-primary flex items-center gap-1.5">
            <MdAdd size={18} /> New Alert
          </button>
        </div>

        {/* Create Modal */}
        {showCreate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowCreate(false)}>
            <div className="glass-card p-6 sm:p-8 w-full max-w-md shadow-2xl shadow-black/40 border border-white/[0.06]" onClick={e => e.stopPropagation()}>
              <h2 className="text-xl font-bold text-white mb-5">Create Alert</h2>
              <form onSubmit={handleCreate} className="space-y-5">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5 font-medium">ICAO24 Code</label>
                  <input value={form.icao24} onChange={e => setForm({ ...form, icao24: e.target.value })}
                    className="input-field" placeholder="e.g. 4b1814" required />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5 font-medium">Callsign (optional)</label>
                  <input value={form.flightCallsign} onChange={e => setForm({ ...form, flightCallsign: e.target.value })}
                    className="input-field" placeholder="e.g. SWR182" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2 font-medium">Alert Type</label>
                  <div className="space-y-2">
                    {ALERT_TYPES.map(t => (
                      <label key={t.value}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                          form.alertType === t.value
                            ? 'border-sky-primary/30 bg-sky-primary/[0.05] shadow-[0_0_0_1px_rgba(14,165,233,0.15)]'
                            : 'border-white/[0.04] hover:border-white/[0.08] hover:bg-white/[0.02]'
                        }`}>
                        <input type="radio" name="alertType" value={t.value} checked={form.alertType === t.value}
                          onChange={e => setForm({ ...form, alertType: e.target.value })} className="hidden" />
                        <span className="text-sky-primary">{t.icon}</span>
                        <div>
                          <div className="text-sm font-medium text-white">{t.label}</div>
                          <div className="text-xs text-gray-500">{t.desc}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowCreate(false)} className="btn-secondary flex-1">Cancel</button>
                  <button type="submit" className="btn-primary flex-1">Create Alert</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Alerts List */}
        {alerts.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-5">
              <MdNotifications className="text-gray-600" size={32} />
            </div>
            <h2 className="text-xl font-semibold text-gray-300 mb-2">No alerts set</h2>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">Create alerts to get notified about flight events.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {alerts.map(alert => (
              <div key={alert.id} className="glass-card p-4 flex items-center gap-4 hover:bg-white/[0.01] transition-colors">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  alert.isTriggered ? 'bg-emerald-500/10 text-emerald-400' : 'bg-sky-primary/10 text-sky-primary'
                }`}>
                  {ALERT_TYPES.find(t => t.value === alert.alertType)?.icon || <MdNotifications />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white">{alert.flightCallsign || alert.icao24}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      alert.isTriggered ? 'bg-emerald-500/[0.08] text-emerald-400' :
                      alert.isActive ? 'bg-sky-500/[0.08] text-sky-400' : 'bg-gray-500/[0.08] text-gray-400'
                    }`}>
                      {alert.isTriggered ? 'Triggered' : alert.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{ALERT_TYPES.find(t => t.value === alert.alertType)?.desc}</p>
                </div>
                <button onClick={() => handleDelete(alert.id)}
                  className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/[0.06] rounded-lg transition-all">
                  <MdDelete size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
