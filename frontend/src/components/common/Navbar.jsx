import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import { setSearchQuery } from '../../store/uiSlice';
import { HiMenu, HiX, HiSearch, HiUser, HiLogout, HiCog } from 'react-icons/hi';
import { MdFlight, MdDashboard, MdFavorite, MdNotifications, MdLocalAirport, MdAdminPanelSettings } from 'react-icons/md';

// Professional inline SVG airplane logo
function LogoIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logoGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>
      <path d="M16 3 L14.5 13 L4 16 L4 18 L14.5 16 L14 27 L11 29 L11 30.5 L16 29 L21 30.5 L21 29 L18 27 L17.5 16 L28 18 L28 16 L17.5 13 Z" fill="url(#logoGrad)" />
    </svg>
  );
}

export default function Navbar({ transparent }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, user } = useSelector(s => s.auth);
  const { searchQuery } = useSelector(s => s.ui);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll detection for background opacity
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close profile dropdown on click outside
  useEffect(() => {
    if (!profileOpen) return;
    const close = () => setProfileOpen(false);
    const timer = setTimeout(() => document.addEventListener('click', close), 0);
    return () => { clearTimeout(timer); document.removeEventListener('click', close); };
  }, [profileOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/tracker?search=${searchQuery}`);
  };

  const navLinks = [
    { to: '/tracker', label: 'Live Tracker', icon: <MdFlight /> },
    { to: '/dashboard', label: 'Dashboard', icon: <MdDashboard /> },
    { to: '/airports', label: 'Airports', icon: <MdLocalAirport /> },
  ];

  const authLinks = [
    { to: '/favorites', label: 'Favorites', icon: <MdFavorite /> },
    { to: '/alerts', label: 'Alerts', icon: <MdNotifications /> },
  ];

  const navBg = transparent
    ? scrolled
      ? 'bg-dark-900/90 backdrop-blur-2xl border-b border-white/5 shadow-lg shadow-black/20'
      : 'bg-transparent'
    : scrolled
      ? 'bg-dark-900/95 backdrop-blur-2xl border-b border-white/5 shadow-lg shadow-black/20'
      : 'bg-dark-900/80 backdrop-blur-xl border-b border-white/[0.03]';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <LogoIcon />
              <div className="absolute inset-0 bg-sky-primary/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              <span className="text-white">Sky</span>
              <span className="gradient-text">Track</span>
              <span className="text-gray-500 font-medium ml-0.5 text-sm">PRO</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to}
                className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.to
                    ? 'text-sky-primary'
                    : 'text-gray-500 hover:text-gray-200 hover:bg-white/[0.03]'
                }`}>
                {location.pathname === link.to && (
                  <span className="absolute inset-0 bg-sky-primary/8 rounded-lg border border-sky-primary/15" />
                )}
                <span className="relative flex items-center gap-1.5">{link.icon} {link.label}</span>
              </Link>
            ))}
            {isAuthenticated && authLinks.map(link => (
              <Link key={link.to} to={link.to}
                className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.to
                    ? 'text-sky-primary'
                    : 'text-gray-500 hover:text-gray-200 hover:bg-white/[0.03]'
                }`}>
                {location.pathname === link.to && (
                  <span className="absolute inset-0 bg-sky-primary/8 rounded-lg border border-sky-primary/15" />
                )}
                <span className="relative flex items-center gap-1.5">{link.icon} {link.label}</span>
              </Link>
            ))}
            {isAuthenticated && user?.role === 'ADMIN' && (
              <Link to="/admin" className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                location.pathname === '/admin' ? 'text-sky-primary' : 'text-gray-500 hover:text-gray-200 hover:bg-white/[0.03]'
              }`}>
                {location.pathname === '/admin' && (
                  <span className="absolute inset-0 bg-sky-primary/8 rounded-lg border border-sky-primary/15" />
                )}
                <span className="relative flex items-center gap-1.5"><MdAdminPanelSettings /> Admin</span>
              </Link>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <form onSubmit={handleSearch} className={`hidden sm:flex items-center transition-all duration-300 ${searchOpen ? 'w-64' : 'w-8'}`}>
              {searchOpen && (
                <input type="text" value={searchQuery} onChange={e => dispatch(setSearchQuery(e.target.value))}
                  placeholder="Search flights..." autoFocus onBlur={() => !searchQuery && setSearchOpen(false)}
                  className="input-field text-sm py-1.5 pr-8" />
              )}
              <button type="button" onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-gray-500 hover:text-white transition-colors">
                <HiSearch size={18} />
              </button>
            </form>

            {isAuthenticated ? (
              <div className="relative">
                <button onClick={(e) => { e.stopPropagation(); setProfileOpen(!profileOpen); }}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-all border border-white/[0.06] hover:border-white/[0.1]">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-primary to-sky-secondary flex items-center justify-center text-xs font-bold text-white shadow-sm shadow-sky-primary/20">
                    {user?.fullName?.[0] || 'U'}
                  </div>
                  <span className="hidden sm:block text-sm text-gray-300 font-medium">{user?.fullName?.split(' ')[0]}</span>
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-60 glass-card p-1.5 shadow-2xl shadow-black/40 border border-white/[0.06]" onClick={e => e.stopPropagation()}>
                    <div className="px-3 py-2.5 border-b border-white/[0.06] mb-1">
                      <p className="text-sm font-semibold text-white">{user?.fullName}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{user?.email}</p>
                    </div>
                    <Link to="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-gray-400 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all">
                      <HiUser size={16} /> Profile
                    </Link>
                    <button onClick={() => { dispatch(logout()); setProfileOpen(false); navigate('/'); }}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/[0.06] rounded-lg transition-all">
                      <HiLogout size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-secondary text-sm py-1.5 px-4">Login</Link>
                <Link to="/register" className="btn-primary text-sm py-1.5 px-4 hidden sm:block">Sign Up</Link>
              </div>
            )}

            {/* Mobile menu btn */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-gray-400 hover:text-white transition-colors">
              {mobileOpen ? <HiX size={22} /> : <HiMenu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden py-3 border-t border-white/5">
            {[...navLinks, ...(isAuthenticated ? authLinks : [])].map(link => (
              <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-lg transition-all ${
                  location.pathname === link.to
                    ? 'text-sky-primary bg-sky-primary/5'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.03]'
                }`}>
                {link.icon} {link.label}
              </Link>
            ))}
            <form onSubmit={handleSearch} className="px-4 mt-3">
              <input type="text" value={searchQuery} onChange={e => dispatch(setSearchQuery(e.target.value))}
                placeholder="Search flights..." className="input-field text-sm" />
            </form>
          </div>
        )}
      </div>
    </nav>
  );
}
