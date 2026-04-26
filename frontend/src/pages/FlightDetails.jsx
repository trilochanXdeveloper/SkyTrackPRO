import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { flightAPI } from '../api';
import { MdFlight, MdSpeed, MdHeight, MdGpsFixed, MdAirlines, MdFlightTakeoff, MdFlightLand } from 'react-icons/md';
import { HiArrowLeft } from 'react-icons/hi';
import Loader from '../components/common/Loader';

export default function FlightDetails() {
  const { icao24 } = useParams();
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await flightAPI.getById(icao24);
        setFlight(res.data);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
    const interval = setInterval(load, 10000);
    return () => clearInterval(interval);
  }, [icao24]);

  if (loading) return <div className="min-h-screen pt-24 flex items-center justify-center"><Loader size="lg" /></div>;
  if (!flight) return <div className="min-h-screen pt-24 text-center text-gray-500">Flight not found</div>;

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 bg-dark-900">
      <div className="max-w-4xl mx-auto">
        <Link to="/tracker" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-white mb-6 transition-colors">
          <HiArrowLeft /> Back to Tracker
        </Link>

        {/* Flight Header */}
        <div className="glass-card p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-primary/15 to-sky-secondary/10 border border-sky-primary/15 flex items-center justify-center">
                  <MdFlight className="text-sky-primary" size={24} />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">{flight.callsign || flight.icao24}</h1>
                  <p className="text-gray-400 text-sm">{flight.airlineName || flight.originCountry}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  flight.flightStatus === 'In Flight' ? 'bg-emerald-500/[0.08] text-emerald-400 border border-emerald-500/15' :
                  flight.flightStatus === 'Climbing' ? 'bg-sky-500/[0.08] text-sky-400 border border-sky-500/15' :
                  flight.flightStatus === 'Descending' ? 'bg-amber-500/[0.08] text-amber-400 border border-amber-500/15' :
                  'bg-gray-500/[0.08] text-gray-400 border border-gray-500/15'}`}>
                  {flight.flightStatus}
                </span>
              </div>
            </div>
            {flight.airlineLogo && (
              <img src={flight.airlineLogo} alt="" className="w-12 h-12 rounded-xl bg-white p-1.5 object-contain"
                onError={e => e.target.style.display = 'none'} />
            )}
          </div>

          {/* Route */}
          {(flight.originAirport || flight.destinationAirport) && (
            <div className="glass-card-light p-6 mb-6">
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{flight.originAirport || '---'}</div>
                  <div className="text-sm text-gray-500 flex items-center gap-1 justify-center mt-1"><MdFlightTakeoff /> Origin</div>
                </div>
                <div className="flex-1 mx-6 flex items-center">
                  <div className="h-px flex-1 bg-gradient-to-r from-sky-primary/40 to-transparent" />
                  <div className="px-4 py-2.5 rounded-full bg-sky-primary/[0.08] border border-sky-primary/15">
                    <MdFlight className="text-sky-primary" size={20} />
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-l from-sky-secondary/40 to-transparent" />
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{flight.destinationAirport || '---'}</div>
                  <div className="text-sm text-gray-500 flex items-center gap-1 justify-center mt-1"><MdFlightLand /> Destination</div>
                </div>
              </div>
            </div>
          )}

          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <MetricCard icon={<MdSpeed />} label="Speed" value={flight.speedKmh ? `${Math.round(flight.speedKmh)} km/h` : 'N/A'} />
            <MetricCard icon={<MdHeight />} label="Altitude" value={flight.altitudeFt ? `${Math.round(flight.altitudeFt).toLocaleString()} ft` : 'N/A'} />
            <MetricCard icon={<MdGpsFixed />} label="Heading" value={flight.heading ? `${flight.heading} (${Math.round(flight.trueTrack || 0)}°)` : 'N/A'} />
            <MetricCard icon={<MdAirlines />} label="V. Rate" value={flight.verticalRate ? `${flight.verticalRate > 0 ? '+' : ''}${Math.round(flight.verticalRate)} m/s` : 'N/A'} />
          </div>
        </div>

        {/* Detailed Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="section-accent" />
              <h2 className="text-base font-semibold text-white">Aircraft Information</h2>
            </div>
            <div className="space-y-3">
              <DetailRow label="ICAO24" value={flight.icao24} />
              <DetailRow label="Registration" value={flight.registration} />
              <DetailRow label="Aircraft Model" value={flight.aircraftModel} />
              <DetailRow label="Type" value={flight.aircraftType} />
              <DetailRow label="Manufacturer" value={flight.manufacturer} />
              <DetailRow label="Squawk" value={flight.squawk} />
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="section-accent" />
              <h2 className="text-base font-semibold text-white">Position Data</h2>
            </div>
            <div className="space-y-3">
              <DetailRow label="Latitude" value={flight.latitude?.toFixed(6)} />
              <DetailRow label="Longitude" value={flight.longitude?.toFixed(6)} />
              <DetailRow label="Baro Altitude" value={flight.baroAltitude ? `${Math.round(flight.baroAltitude)} m` : null} />
              <DetailRow label="Geo Altitude" value={flight.geoAltitude ? `${Math.round(flight.geoAltitude)} m` : null} />
              <DetailRow label="On Ground" value={flight.onGround ? 'Yes' : 'No'} />
              <DetailRow label="Country" value={flight.originCountry} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value }) {
  return (
    <div className="glass-card-light p-4 text-center hover:bg-white/[0.04] transition-colors">
      <div className="flex items-center justify-center gap-1 text-gray-500 text-xs mb-1">{icon} {label}</div>
      <div className="text-lg font-bold text-white">{value}</div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-center justify-between text-sm py-0.5">
      <span className="text-gray-500">{label}</span>
      <span className="text-gray-300 font-medium">{value || '—'}</span>
    </div>
  );
}
