import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { favoriteAPI } from '../api';
import { setFavorites, removeFavorite } from '../store/flightSlice';
import { addToast } from '../store/uiSlice';
import { MdFlight, MdDelete, MdGpsFixed } from 'react-icons/md';
import { HiHeart } from 'react-icons/hi';
import Loader from '../components/common/Loader';

export default function Favorites() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector(s => s.auth);
  const [favorites, setLocalFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login'); return; }
    fetchFavorites();
  }, [isAuthenticated]);

  const fetchFavorites = async () => {
    try {
      const res = await favoriteAPI.getAll();
      setLocalFavorites(res.data);
      dispatch(setFavorites(res.data));
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleRemove = async (id) => {
    try {
      await favoriteAPI.remove(id);
      setLocalFavorites(prev => prev.filter(f => f.id !== id));
      dispatch(removeFavorite(id));
      dispatch(addToast({ type: 'success', message: 'Removed from favorites' }));
    } catch (e) {
      dispatch(addToast({ type: 'error', message: 'Failed to remove' }));
    }
  };

  if (loading) return <div className="min-h-screen pt-24 flex items-center justify-center"><Loader size="lg" text="Loading favorites..." /></div>;

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 bg-dark-900">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/15 to-pink-500/10 flex items-center justify-center border border-red-500/15">
                <HiHeart className="text-red-400" size={20} />
              </div>
              Favorites
            </h1>
            <p className="text-gray-500 mt-1">{favorites.length} saved flights</p>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-5">
              <HiHeart className="text-gray-600" size={32} />
            </div>
            <h2 className="text-xl font-semibold text-gray-300 mb-2">No favorites yet</h2>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">Open the Live Tracker and click the heart icon on any flight to save it here.</p>
            <button onClick={() => navigate('/tracker')} className="btn-primary">Open Tracker</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {favorites.map(fav => (
              <div key={fav.id} className="glass-card glass-card-hover p-5 group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-primary/15 to-sky-secondary/10 flex items-center justify-center border border-sky-primary/15">
                      <MdFlight className="text-sky-primary" size={18} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{fav.flightCallsign || fav.icao24}</h3>
                      <p className="text-xs text-gray-500">{fav.airlineName || 'Unknown airline'}</p>
                    </div>
                  </div>
                  {fav.isLive && (
                    <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs bg-emerald-500/[0.08] text-emerald-400 border border-emerald-500/15">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
                      </span>
                      Live
                    </span>
                  )}
                </div>

                {fav.liveData && (
                  <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                    <div className="text-gray-500">Speed: <span className="text-gray-300">{Math.round(fav.liveData.speedKmh || 0)} km/h</span></div>
                    <div className="text-gray-500">Alt: <span className="text-gray-300">{Math.round(fav.liveData.altitudeFt || 0).toLocaleString()} ft</span></div>
                  </div>
                )}

                <div className="flex items-center gap-2 mt-auto">
                  <button onClick={() => navigate(`/tracker?focus=${fav.icao24}`)}
                    className="flex-1 btn-secondary text-xs py-2 flex items-center justify-center gap-1.5">
                    <MdGpsFixed size={14} /> Track
                  </button>
                  <button onClick={() => handleRemove(fav.id)}
                    className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/[0.06] rounded-lg transition-all">
                    <MdDelete size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
