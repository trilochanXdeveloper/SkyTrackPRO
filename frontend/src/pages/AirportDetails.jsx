import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { airportAPI, flightAPI } from '../api';
import { MdLocalAirport, MdFlight, MdFlightTakeoff, MdFlightLand } from 'react-icons/md';
import { HiLocationMarker, HiArrowLeft } from 'react-icons/hi';
import Loader from '../components/common/Loader';

export default function AirportDetails() {
  const { code } = useParams();
  const [airport, setAirport] = useState(null);
  const [nearbyFlights, setNearbyFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await airportAPI.getByCode(code);
        setAirport(res.data);
        if (res.data.latitude && res.data.longitude) {
          const nearbyRes = await flightAPI.getById('');
          // Fetch live flights and filter nearby
          const liveRes = await flightAPI.getLive();
          const nearby = liveRes.data.filter(f => {
            if (!f.latitude || !f.longitude) return false;
            const dist = Math.sqrt(Math.pow(f.latitude - res.data.latitude, 2) + Math.pow(f.longitude - res.data.longitude, 2));
            return dist < 3;
          }).slice(0, 20);
          setNearbyFlights(nearby);
        }
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, [code]);

  if (loading) return <div className="min-h-screen pt-24 flex items-center justify-center"><Loader size="lg" /></div>;
  if (!airport) return <div className="min-h-screen pt-24 text-center text-gray-500">Airport not found</div>;

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 bg-dark-900">
      <div className="max-w-5xl mx-auto">
        <Link to="/airports" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-white mb-6 transition-colors">
          <HiArrowLeft /> Back to Airports
        </Link>

        {/* Header */}
        <div className="glass-card p-8 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-primary/15 to-sky-secondary/10 border border-sky-primary/15 flex items-center justify-center text-sky-primary font-bold text-xl">
              {airport.iataCode || '—'}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white">{airport.name}</h1>
              <div className="flex items-center gap-2 mt-1.5 text-gray-400">
                <HiLocationMarker size={16} />
                <span>{airport.city}, {airport.country}</span>
              </div>
              <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">
                <span>IATA: <span className="text-white font-medium">{airport.iataCode || 'N/A'}</span></span>
                <span>ICAO: <span className="text-white font-medium">{airport.icaoCode || 'N/A'}</span></span>
                <span>Runways: <span className="text-white font-medium">{airport.runways || 'N/A'}</span></span>
                <span>Elevation: <span className="text-white font-medium">{airport.elevationFt?.toLocaleString() || 'N/A'} ft</span></span>
                <span>Type: <span className="text-white font-medium">{airport.airportType || 'N/A'}</span></span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            <div className="glass-card-light p-3.5 text-center">
              <div className="text-lg font-bold text-white">{airport.latitude?.toFixed(4)}</div>
              <div className="text-xs text-gray-500 mt-0.5">Latitude</div>
            </div>
            <div className="glass-card-light p-3.5 text-center">
              <div className="text-lg font-bold text-white">{airport.longitude?.toFixed(4)}</div>
              <div className="text-xs text-gray-500 mt-0.5">Longitude</div>
            </div>
            <div className="glass-card-light p-3.5 text-center">
              <div className="text-lg font-bold text-white">{airport.timezone || 'N/A'}</div>
              <div className="text-xs text-gray-500 mt-0.5">Timezone</div>
            </div>
            <div className="glass-card-light p-3.5 text-center">
              <div className="text-lg font-bold text-sky-primary">{nearbyFlights.length}</div>
              <div className="text-xs text-gray-500 mt-0.5">Nearby Flights</div>
            </div>
          </div>
        </div>

        {/* Nearby Flights */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="section-accent" />
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              <MdFlight className="text-sky-primary" /> Nearby Flights
            </h2>
          </div>
          {nearbyFlights.length === 0 ? (
            <p className="text-gray-500 text-sm">No flights currently near this airport.</p>
          ) : (
            <div className="space-y-1">
              {nearbyFlights.map(f => (
                <Link key={f.icao24} to={`/flights/${f.icao24}`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/[0.03] transition-colors">
                  <MdFlight className="text-sky-primary flex-shrink-0" size={18} />
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium text-white">{f.callsign || f.icao24}</span>
                    <span className="text-xs text-gray-500 ml-2">{f.airlineName || f.originCountry}</span>
                  </div>
                  <div className="text-xs text-gray-500">{Math.round(f.altitudeFt || 0).toLocaleString()} ft</div>
                  <div className="text-xs text-gray-500">{Math.round(f.speedKmh || 0)} km/h</div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
