import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { airportAPI } from '../api';
import { MdLocalAirport, MdSearch } from 'react-icons/md';
import { HiLocationMarker } from 'react-icons/hi';
import Loader from '../components/common/Loader';

export default function Airports() {
  const [airports, setAirports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await airportAPI.getAll(search || undefined);
        setAirports(res.data);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    const debounce = setTimeout(load, 300);
    return () => clearTimeout(debounce);
  }, [search]);

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 bg-dark-900">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-primary/15 to-sky-secondary/10 flex items-center justify-center border border-sky-primary/15">
              <MdLocalAirport className="text-sky-primary" size={20} />
            </div>
            Airports
          </h1>
          <p className="text-gray-500 mt-1">{airports.length} airports in database</p>
        </div>

        {/* Search */}
        <div className="glass-card flex items-center gap-2.5 px-4 py-3 mb-6 max-w-lg">
          <MdSearch className="text-gray-500" size={20} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search airports by name, city, IATA, ICAO..."
            className="bg-transparent border-none outline-none text-sm text-white flex-1 placeholder-gray-600" />
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Loader size="lg" /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {airports.map(airport => (
              <Link key={airport.id} to={`/airports/${airport.iataCode || airport.icaoCode}`}
                className="glass-card glass-card-hover p-5 group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-primary/15 to-sky-secondary/10 flex items-center justify-center text-sky-primary font-bold text-sm border border-sky-primary/15">
                      {airport.iataCode || '—'}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-sm leading-tight">{airport.name}</h3>
                      <p className="text-xs text-gray-500">{airport.icaoCode}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                  <HiLocationMarker size={12} />
                  <span>{airport.city}, {airport.country}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  {airport.runways && <span>{airport.runways} runways</span>}
                  {airport.elevationFt && <span>{airport.elevationFt.toLocaleString()} ft elev.</span>}
                  <span className="text-sky-primary/50 font-medium">{airport.airportType}</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!loading && airports.length === 0 && (
          <div className="glass-card p-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-5">
              <MdLocalAirport className="text-gray-600" size={32} />
            </div>
            <h2 className="text-xl font-semibold text-gray-300">No airports found</h2>
            <p className="text-gray-500 mt-2">Try a different search term.</p>
          </div>
        )}
      </div>
    </div>
  );
}
