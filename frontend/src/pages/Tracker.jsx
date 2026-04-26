import { useState, useEffect, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { flightAPI, favoriteAPI } from '../api';
import { setLiveFlights, setSelectedFlight, clearSelectedFlight } from '../store/flightSlice';
import { addToast } from '../store/uiSlice';
import { HiX, HiHeart, HiSearch, HiFilter, HiRefresh } from 'react-icons/hi';
import { MdFlight, MdSpeed, MdHeight, MdGpsFixed, MdAirlines, MdFlightTakeoff, MdFlightLand } from 'react-icons/md';

// Proper airplane SVG icon (top-down view)
const createPlaneIcon = (heading = 0) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="28" height="28" style="transform: rotate(${heading}deg); filter: drop-shadow(0 0 3px rgba(56,189,248,0.5));">
    <g fill="#38BDF8">
      <path d="M16 2 L14.5 12 L4 15 L4 17 L14.5 15 L14 26 L11 28 L11 29.5 L16 28 L21 29.5 L21 28 L18 26 L17.5 15 L28 17 L28 15 L17.5 12 Z" opacity="0.95"/>
    </g>
  </svg>`;
  return L.divIcon({
    html: svg,
    className: 'plane-marker',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
};

function FlightMarkers({ flights, onSelect }) {
  const map = useMap();
  const markersRef = useRef({});

  useEffect(() => {
    const currentIcaos = new Set(flights.map(f => f.icao24));

    // Remove old markers
    Object.keys(markersRef.current).forEach(icao => {
      if (!currentIcaos.has(icao)) {
        map.removeLayer(markersRef.current[icao]);
        delete markersRef.current[icao];
      }
    });

    // Add/update markers
    flights.forEach(flight => {
      if (!flight.latitude || !flight.longitude) return;

      if (markersRef.current[flight.icao24]) {
        const marker = markersRef.current[flight.icao24];
        marker.setLatLng([flight.latitude, flight.longitude]);
        marker.setIcon(createPlaneIcon(flight.trueTrack || 0));
      } else {
        const marker = L.marker([flight.latitude, flight.longitude], {
          icon: createPlaneIcon(flight.trueTrack || 0),
        });
        marker.on('click', () => onSelect(flight));
        marker.bindTooltip(
          `<div style="font-size:11px;font-weight:600;color:#e2e8f0;">${flight.callsign || flight.icao24}</div>
           <div style="font-size:10px;color:#64748b;">${flight.airlineName || flight.originCountry || ''}</div>`,
          { direction: 'top', offset: [0, -15], className: 'flight-tooltip' }
        );
        marker.addTo(map);
        markersRef.current[flight.icao24] = marker;
      }
    });

    return () => {};
  }, [flights, map, onSelect]);

  return null;
}

export default function Tracker() {
  const dispatch = useDispatch();
  const { liveFlights, selectedFlight } = useSelector(s => s.flights);
  const { isAuthenticated } = useSelector(s => s.auth);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPanel, setFilterPanel] = useState(false);
  const [filters, setFilters] = useState({ country: '', minAlt: 0, maxAlt: 60000, minSpeed: 0, maxSpeed: 1200 });
  const [autoRefresh, setAutoRefresh] = useState(true);

  const fetchFlights = useCallback(async () => {
    try {
      const res = await flightAPI.getLive();
      dispatch(setLiveFlights(res.data));
    } catch (err) {
      console.error('Failed to fetch flights:', err);
    }
  }, [dispatch]);

  useEffect(() => {
    fetchFlights();
    if (autoRefresh) {
      const interval = setInterval(fetchFlights, 5000);
      return () => clearInterval(interval);
    }
  }, [fetchFlights, autoRefresh]);

  const handleSelectFlight = useCallback((flight) => {
    dispatch(setSelectedFlight(flight));
  }, [dispatch]);

  const handleFavorite = async () => {
    if (!isAuthenticated) {
      dispatch(addToast({ type: 'warning', message: 'Please login to save favorites' }));
      return;
    }
    try {
      await favoriteAPI.add(selectedFlight.icao24);
      dispatch(addToast({ type: 'success', message: 'Added to favorites!' }));
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.response?.data?.message || 'Failed to add favorite' }));
    }
  };

  const filteredFlights = liveFlights.filter(f => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match = (f.callsign?.toLowerCase().includes(q)) ||
        (f.icao24?.toLowerCase().includes(q)) ||
        (f.airlineName?.toLowerCase().includes(q)) ||
        (f.originCountry?.toLowerCase().includes(q));
      if (!match) return false;
    }
    if (filters.country && f.originCountry?.toLowerCase() !== filters.country.toLowerCase()) return false;
    if (f.altitudeFt && (f.altitudeFt < filters.minAlt || f.altitudeFt > filters.maxAlt)) return false;
    if (f.speedKmh && (f.speedKmh < filters.minSpeed || f.speedKmh > filters.maxSpeed)) return false;
    return true;
  });

  return (
    <div className="h-screen w-full relative">
      {/* Map */}
      <MapContainer center={[20, 0]} zoom={3} className="h-full w-full" zoomControl={false}
        style={{ background: '#06080F' }}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; CartoDB'
        />
        <FlightMarkers flights={filteredFlights} onSelect={handleSelectFlight} />
      </MapContainer>

      {/* Top Controls */}
      <div className="absolute top-20 left-4 right-4 z-[1000] flex items-center gap-2">
        <div className="glass-card flex items-center gap-2.5 px-4 py-2.5 flex-1 max-w-md">
          <HiSearch className="text-gray-500 flex-shrink-0" size={18} />
          <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search flights, airlines, countries..."
            className="bg-transparent border-none outline-none text-sm text-white flex-1 placeholder-gray-600" />
          {searchQuery && <button onClick={() => setSearchQuery('')} className="text-gray-500 hover:text-white transition-colors"><HiX size={16} /></button>}
        </div>

        <button onClick={() => setFilterPanel(!filterPanel)}
          className={`glass-card p-2.5 transition-all duration-200 ${filterPanel ? 'text-sky-primary ring-1 ring-sky-primary/20' : 'text-gray-400 hover:text-white'}`}>
          <HiFilter size={18} />
        </button>

        <button onClick={() => setAutoRefresh(!autoRefresh)}
          className={`glass-card p-2.5 transition-all duration-200 ${autoRefresh ? 'text-emerald-400 ring-1 ring-emerald-400/20' : 'text-gray-400 hover:text-white'}`}
          title={autoRefresh ? 'Auto-refresh ON' : 'Auto-refresh OFF'}>
          <HiRefresh size={18} className={autoRefresh ? 'animate-spin' : ''} style={{ animationDuration: '3s' }} />
        </button>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-4 left-4 z-[1000]">
        <div className="glass-card px-5 py-2.5 flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
            </span>
            <span className="text-gray-400 font-medium">Live</span>
          </div>
          <div className="w-px h-4 bg-white/10"></div>
          <div className="text-gray-400">
            <span className="text-white font-semibold text-sm">{filteredFlights.length}</span> flights tracked
          </div>
          {searchQuery && (
            <div className="text-gray-500">
              (from <span className="text-gray-300">{liveFlights.length}</span> total)
            </div>
          )}
        </div>
      </div>

      {/* Filter Panel */}
      {filterPanel && (
        <div className="absolute top-36 left-4 z-[1000] w-72">
          <div className="glass-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Filters</h3>
              <button onClick={() => setFilters({ country: '', minAlt: 0, maxAlt: 60000, minSpeed: 0, maxSpeed: 1200 })}
                className="text-xs text-sky-primary hover:text-sky-accent transition-colors">Reset</button>
            </div>
            <div>
              <label className="text-xs text-gray-500 font-medium">Country</label>
              <input value={filters.country} onChange={e => setFilters({ ...filters, country: e.target.value })}
                className="input-field text-xs py-2 mt-1.5" placeholder="e.g. United States" />
            </div>
            <div>
              <label className="text-xs text-gray-500 font-medium">Altitude (ft): {filters.minAlt.toLocaleString()} – {filters.maxAlt.toLocaleString()}</label>
              <input type="range" min="0" max="60000" step="1000" value={filters.maxAlt}
                onChange={e => setFilters({ ...filters, maxAlt: parseInt(e.target.value) })}
                className="w-full mt-1.5 accent-sky-primary" />
            </div>
            <div>
              <label className="text-xs text-gray-500 font-medium">Speed (km/h): {filters.minSpeed} – {filters.maxSpeed}</label>
              <input type="range" min="0" max="1200" step="50" value={filters.maxSpeed}
                onChange={e => setFilters({ ...filters, maxSpeed: parseInt(e.target.value) })}
                className="w-full mt-1.5 accent-sky-primary" />
            </div>
          </div>
        </div>
      )}

      {/* Flight Detail Panel */}
      {selectedFlight && (
        <div className="absolute top-0 right-0 h-full w-full sm:w-[400px] z-[1001] panel-enter">
          <div className="h-full bg-dark-900/95 backdrop-blur-2xl border-l border-white/5 overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 z-10 p-4 border-b border-white/5" style={{ background: 'linear-gradient(180deg, rgba(6,8,15,0.98) 0%, rgba(6,8,15,0.9) 100%)', backdropFilter: 'blur(20px)' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-primary/20 to-sky-secondary/10 flex items-center justify-center border border-sky-primary/20">
                    <MdFlight className="text-sky-primary" size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">{selectedFlight.callsign || selectedFlight.icao24}</h2>
                    {selectedFlight.airlineName && (
                      <p className="text-xs text-gray-500">{selectedFlight.airlineName}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {isAuthenticated && (
                    <button onClick={handleFavorite} className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                      <HiHeart size={18} />
                    </button>
                  )}
                  <button onClick={() => dispatch(clearSelectedFlight())} className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                    <HiX size={18} />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Status Badge */}
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedFlight.flightStatus === 'In Flight' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  selectedFlight.flightStatus === 'Climbing' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                  selectedFlight.flightStatus === 'Descending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                  'bg-gray-500/10 text-gray-400 border border-gray-500/20'}`}>
                  {selectedFlight.flightStatus || 'Unknown'}
                </span>
              </div>

              {/* Route */}
              {(selectedFlight.originAirport || selectedFlight.destinationAirport) && (
                <div className="glass-card-light p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-center">
                      <div className="text-lg font-bold text-white">{selectedFlight.originAirport || '---'}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-1"><MdFlightTakeoff /> Origin</div>
                    </div>
                    <div className="flex-1 mx-4 flex items-center">
                      <div className="h-px flex-1 bg-gradient-to-r from-sky-primary/30 to-transparent" />
                      <div className="w-8 h-8 rounded-full bg-sky-primary/10 border border-sky-primary/20 flex items-center justify-center mx-1">
                        <MdFlight className="text-sky-primary" size={14} />
                      </div>
                      <div className="h-px flex-1 bg-gradient-to-l from-sky-secondary/30 to-transparent" />
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-white">{selectedFlight.destinationAirport || '---'}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-1"><MdFlightLand /> Dest</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <MetricCard icon={<MdSpeed size={16} />} label="Speed" value={selectedFlight.speedKmh ? `${Math.round(selectedFlight.speedKmh)} km/h` : 'N/A'} />
                <MetricCard icon={<MdHeight size={16} />} label="Altitude" value={selectedFlight.altitudeFt ? `${Math.round(selectedFlight.altitudeFt).toLocaleString()} ft` : 'N/A'} />
                <MetricCard icon={<MdGpsFixed size={16} />} label="Heading" value={selectedFlight.heading ? `${selectedFlight.heading} (${Math.round(selectedFlight.trueTrack)}°)` : 'N/A'} />
                <MetricCard icon={<MdAirlines size={16} />} label="V. Rate" value={selectedFlight.verticalRate ? `${selectedFlight.verticalRate > 0 ? '+' : ''}${Math.round(selectedFlight.verticalRate)} m/s` : 'N/A'} />
              </div>

              {/* Details Table */}
              <div className="glass-card-light p-4 space-y-2.5">
                <h3 className="text-sm font-semibold text-white mb-3">Flight Information</h3>
                <DetailRow label="ICAO24" value={selectedFlight.icao24} />
                <DetailRow label="Callsign" value={selectedFlight.callsign} />
                <DetailRow label="Country" value={selectedFlight.originCountry} />
                <DetailRow label="Registration" value={selectedFlight.registration} />
                <DetailRow label="Aircraft" value={selectedFlight.aircraftModel} />
                <DetailRow label="Type" value={selectedFlight.aircraftType} />
                <DetailRow label="Manufacturer" value={selectedFlight.manufacturer} />
                <DetailRow label="Latitude" value={selectedFlight.latitude?.toFixed(4)} />
                <DetailRow label="Longitude" value={selectedFlight.longitude?.toFixed(4)} />
                <DetailRow label="Squawk" value={selectedFlight.squawk} />
                <DetailRow label="On Ground" value={selectedFlight.onGround ? 'Yes' : 'No'} />
              </div>

              {/* Airline Logo */}
              {selectedFlight.airlineLogo && (
                <div className="glass-card-light p-4 flex items-center gap-3">
                  <img src={selectedFlight.airlineLogo} alt="" className="w-8 h-8 rounded-lg object-contain bg-white p-1"
                    onError={e => e.target.style.display = 'none'} />
                  <span className="text-sm text-gray-300">{selectedFlight.airlineName}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({ icon, label, value }) {
  return (
    <div className="glass-card-light p-3 hover:bg-white/[0.04] transition-colors">
      <div className="flex items-center gap-1.5 text-gray-500 text-xs mb-1">{icon} {label}</div>
      <div className="text-sm font-semibold text-white">{value}</div>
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
