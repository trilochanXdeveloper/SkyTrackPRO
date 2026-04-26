import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { flightAPI, adminAPI } from '../api';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MdFlight, MdSpeed, MdHeight, MdAirlines, MdLocalAirport, MdPeople, MdFavorite, MdNotifications } from 'react-icons/md';
import Loader from '../components/common/Loader';

export default function Dashboard() {
  const { isAuthenticated, user } = useSelector(s => s.auth);
  const [stats, setStats] = useState(null);
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const flightRes = await flightAPI.getLive();
        setFlights(flightRes.data);
        if (isAuthenticated && user?.role === 'ADMIN') {
          const statsRes = await adminAPI.getStats();
          setStats(statsRes.data);
        }
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, [isAuthenticated, user]);

  if (loading) return <div className="min-h-screen pt-24 flex items-center justify-center"><Loader size="lg" text="Loading dashboard..." /></div>;

  const totalFlights = flights.length;
  const avgAltitude = flights.filter(f => f.altitudeFt > 0).reduce((a, f) => a + f.altitudeFt, 0) / (flights.filter(f => f.altitudeFt > 0).length || 1);
  const avgSpeed = flights.filter(f => f.speedKmh > 0).reduce((a, f) => a + f.speedKmh, 0) / (flights.filter(f => f.speedKmh > 0).length || 1);

  // Process country data for charts
  const countryMap = {};
  flights.forEach(f => {
    if (f.originCountry) countryMap[f.originCountry] = (countryMap[f.originCountry] || 0) + 1;
  });
  const countryData = Object.entries(countryMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, value]) => ({ name: name.length > 12 ? name.slice(0, 12) + '…' : name, value }));

  // Process airline data
  const airlineMap = {};
  flights.forEach(f => {
    if (f.airlineName) airlineMap[f.airlineName] = (airlineMap[f.airlineName] || 0) + 1;
  });
  const airlineData = Object.entries(airlineMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, value]) => ({ name: name.length > 15 ? name.slice(0, 15) + '…' : name, value }));

  // Altitude distribution
  const altRanges = [
    { name: '0-10k', min: 0, max: 10000 },
    { name: '10-20k', min: 10000, max: 20000 },
    { name: '20-30k', min: 20000, max: 30000 },
    { name: '30-40k', min: 30000, max: 40000 },
    { name: '40k+', min: 40000, max: Infinity },
  ];
  const altData = altRanges.map(r => ({
    name: r.name,
    count: flights.filter(f => f.altitudeFt >= r.min && f.altitudeFt < r.max).length
  }));

  const COLORS = ['#0EA5E9', '#06B6D4', '#22D3EE', '#38BDF8', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const statCards = [
    { icon: <MdFlight size={22} />, label: 'Live Flights', value: totalFlights, gradient: 'from-sky-primary to-sky-secondary' },
    { icon: <MdHeight size={22} />, label: 'Avg Altitude', value: `${Math.round(avgAltitude).toLocaleString()} ft`, gradient: 'from-emerald-500 to-emerald-600' },
    { icon: <MdSpeed size={22} />, label: 'Avg Speed', value: `${Math.round(avgSpeed)} km/h`, gradient: 'from-amber-500 to-orange-500' },
    { icon: <MdAirlines size={22} />, label: 'Airlines', value: Object.keys(airlineMap).length, gradient: 'from-purple-500 to-indigo-500' },
  ];

  if (stats) {
    statCards.push(
      { icon: <MdPeople size={22} />, label: 'Total Users', value: stats.totalUsers, gradient: 'from-pink-500 to-rose-500' },
      { icon: <MdLocalAirport size={22} />, label: 'Airports', value: stats.totalAirports, gradient: 'from-blue-500 to-sky-primary' },
      { icon: <MdFavorite size={22} />, label: 'Favorites', value: stats.totalFavorites, gradient: 'from-red-500 to-pink-500' },
      { icon: <MdNotifications size={22} />, label: 'Alerts', value: stats.totalAlerts, gradient: 'from-teal-500 to-cyan-500' },
    );
  }

  const tooltipStyle = {
    background: 'rgba(12,18,32,0.95)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '10px',
    color: '#e2e8f0',
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    backdropFilter: 'blur(12px)',
    fontSize: '12px',
    padding: '8px 12px'
  };

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 bg-dark-900">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-500 mt-1">Real-time aviation analytics and statistics</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {statCards.map((card, i) => (
            <div key={i} className="glass-card p-5 relative overflow-hidden group hover:translate-y-[-2px] transition-all duration-300">
              <div className={`stat-accent-line bg-gradient-to-r ${card.gradient} opacity-60`} />
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white mb-3 shadow-lg group-hover:scale-105 transition-transform duration-300`}
                style={{ boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
                {card.icon}
              </div>
              <div className="text-2xl font-bold text-white">{card.value}</div>
              <div className="text-xs text-gray-500 mt-1 font-medium">{card.label}</div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Flights by Country */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="section-accent" />
              <h2 className="text-base font-semibold text-white">Flights by Country</h2>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={countryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={{ stroke: 'rgba(255,255,255,0.06)' }} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={{ stroke: 'rgba(255,255,255,0.06)' }} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(14,165,233,0.05)' }} />
                <Bar dataKey="value" fill="#0EA5E9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Top Airlines Pie */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="section-accent" />
              <h2 className="text-base font-semibold text-white">Top Airlines</h2>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={airlineData} cx="50%" cy="50%" innerRadius={65} outerRadius={105} paddingAngle={3} dataKey="value"
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  stroke="rgba(6,8,15,0.8)" strokeWidth={2}>
                  {airlineData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Altitude Distribution */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="section-accent" />
            <h2 className="text-base font-semibold text-white">Altitude Distribution</h2>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={altData}>
              <defs>
                <linearGradient id="altGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={{ stroke: 'rgba(255,255,255,0.06)' }} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={{ stroke: 'rgba(255,255,255,0.06)' }} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: 'rgba(14,165,233,0.2)' }} />
              <Area type="monotone" dataKey="count" stroke="#0EA5E9" fill="url(#altGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
