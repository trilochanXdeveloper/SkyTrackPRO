import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure, clearError } from '../store/authSlice';
import { addToast } from '../store/uiSlice';
import { authAPI } from '../api';
import { MdFlight } from 'react-icons/md';
import { HiEye, HiEyeOff, HiMail, HiLockClosed, HiArrowRight } from 'react-icons/hi';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const { loading, error } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginStart());
    try {
      const res = await authAPI.login(form);
      dispatch(loginSuccess(res.data));
      dispatch(addToast({ type: 'success', message: 'Welcome back!' }));
      navigate('/tracker');
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed';
      dispatch(loginFailure(msg));
      dispatch(addToast({ type: 'error', message: msg }));
    }
  };

  return (
    <div className="min-h-screen flex bg-dark-900">
      {/* ── Left Branding Panel ─────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[48%] relative overflow-hidden flex-col items-center justify-center px-16">
        {/* Layered background */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-800 via-dark-900 to-dark-900" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-500/[0.06] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/[0.04] rounded-full blur-[120px]" />

        {/* Decorative radar rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px]">
          {[100, 70, 40].map((size, i) => (
            <div key={i} className="absolute rounded-full border border-sky-500/[0.05]"
              style={{ width: `${size}%`, height: `${size}%`, top: `${(100 - size) / 2}%`, left: `${(100 - size) / 2}%` }} />
          ))}
          <div className="absolute top-1/2 left-1/2 w-[50%] h-[1px] origin-left animate-spin"
            style={{ animationDuration: '6s', background: 'linear-gradient(90deg, rgba(14,165,233,0.15), transparent)' }} />
        </div>

        <div className="relative z-10 text-center max-w-sm">
          {/* Floating plane */}
          <div className="animate-float mb-10">
            <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-sky-500/10 to-cyan-500/5 border border-sky-500/10 flex items-center justify-center backdrop-blur-sm">
              <svg width="48" height="48" viewBox="0 0 32 32" fill="none">
                <path d="M16 3 L14.5 13 L4 16 L4 18 L14.5 16 L14 27 L11 29 L11 30.5 L16 29 L21 30.5 L21 29 L18 27 L17.5 16 L28 18 L28 16 L17.5 13 Z" fill="url(#authGrad)" />
                <defs>
                  <linearGradient id="authGrad" x1="4" y1="4" x2="28" y2="28">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-3">Welcome to SkyTrack</h2>
          <p className="text-gray-400 leading-relaxed mb-12">
            Track aircraft across the globe in real-time with powerful analytics and instant alerts.
          </p>

          {/* Feature highlights */}
          <div className="space-y-3 text-left">
            {[
              { icon: '🗺️', title: 'Interactive live flight map', desc: 'Track 40+ flights in real-time' },
              { icon: '📊', title: 'Real-time analytics', desc: 'Beautiful charts and statistics' },
              { icon: '🔔', title: 'Custom flight alerts', desc: 'Get notified on events' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors">
                <div className="text-2xl flex-shrink-0">{item.icon}</div>
                <div>
                  <div className="text-sm font-medium text-gray-200">{item.title}</div>
                  <div className="text-xs text-gray-500">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right Form Panel ────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center px-6 sm:px-10 py-20 relative">
        {/* Background glow */}
        <div className="absolute top-[20%] right-[10%] w-72 h-72 bg-sky-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full max-w-[420px]">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500/15 to-cyan-500/10 border border-sky-500/15 mb-5">
              <MdFlight className="text-sky-400" size={28} />
            </div>
            <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
            <p className="text-gray-500 mt-2">Sign in to your SkyTrack Pro account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
              <div className="relative group">
                <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-sky-400 transition-colors" size={17} />
                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-white/[0.03] border border-white/[0.07] rounded-xl py-3.5 pl-11 pr-4 text-[15px] text-white outline-none transition-all duration-300 focus:border-sky-500/40 focus:bg-white/[0.05] focus:shadow-[0_0_0_3px_rgba(14,165,233,0.08)] placeholder-gray-600"
                  placeholder="you@example.com" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
              <div className="relative group">
                <HiLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-sky-400 transition-colors" size={17} />
                <input type={showPassword ? 'text' : 'password'} value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  className="w-full bg-white/[0.03] border border-white/[0.07] rounded-xl py-3.5 pl-11 pr-12 text-[15px] text-white outline-none transition-all duration-300 focus:border-sky-500/40 focus:bg-white/[0.05] focus:shadow-[0_0_0_3px_rgba(14,165,233,0.08)] placeholder-gray-600"
                  placeholder="••••••••" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors">
                  {showPassword ? <HiEyeOff size={18} /> : <HiEye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-500/[0.06] border border-red-500/15 text-red-400 text-sm flex items-center gap-2">
                <span className="flex-shrink-0">⚠️</span> {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl font-semibold text-[15px] flex items-center justify-center gap-2 transition-all duration-300 bg-gradient-to-r from-sky-500 to-sky-600 text-white shadow-lg shadow-sky-500/20 hover:shadow-xl hover:shadow-sky-500/30 hover:from-sky-400 hover:to-sky-500 active:scale-[0.98] disabled:opacity-60">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In <HiArrowRight size={16} /></>
              )}
            </button>
          </form>

          {/* Links */}
          <div className="mt-8 text-center space-y-3">
            <Link to="/forgot-password" className="text-sm text-gray-500 hover:text-sky-400 transition-colors">Forgot password?</Link>
            <p className="text-sm text-gray-500">
              Don't have an account?{' '}
              <Link to="/register" className="text-sky-400 hover:text-sky-300 font-medium transition-colors">Sign up</Link>
            </p>
          </div>

          {/* Demo credentials */}
          <div className="mt-8 p-4 rounded-xl bg-white/[0.015] border border-white/[0.04] border-dashed">
            <div className="text-[11px] text-gray-600 text-center font-medium tracking-wide uppercase mb-1.5">Demo Credentials</div>
            <p className="text-xs text-gray-500 text-center font-mono">
              admin@skytrackpro.com / Admin@123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
