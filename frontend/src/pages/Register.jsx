import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../store/authSlice';
import { addToast } from '../store/uiSlice';
import { authAPI } from '../api';
import { MdFlight } from 'react-icons/md';
import { HiEye, HiEyeOff, HiMail, HiLockClosed, HiUser } from 'react-icons/hi';

export default function Register() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Password strength
  const getPasswordStrength = (pass) => {
    if (!pass) return { level: 0, label: '', color: '' };
    let score = 0;
    if (pass.length >= 6) score++;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    if (score <= 1) return { level: 1, label: 'Weak', color: 'bg-red-500' };
    if (score <= 3) return { level: 2, label: 'Fair', color: 'bg-amber-500' };
    if (score <= 4) return { level: 3, label: 'Good', color: 'bg-sky-primary' };
    return { level: 4, label: 'Strong', color: 'bg-emerald-500' };
  };

  const strength = getPasswordStrength(form.password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const { confirmPassword, ...data } = form;
      const res = await authAPI.register(data);
      dispatch(loginSuccess(res.data));
      dispatch(addToast({ type: 'success', message: 'Account created successfully!' }));
      navigate('/tracker');
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed';
      setError(msg);
      dispatch(addToast({ type: 'error', message: msg }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-dark-900">
      {/* Left — Decorative branding panel (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-[45%] auth-deco-panel flex-col items-center justify-center px-12 relative">
        <div className="animate-float mb-8">
          <svg width="80" height="80" viewBox="0 0 32 32" fill="none">
            <path d="M16 3 L14.5 13 L4 16 L4 18 L14.5 16 L14 27 L11 29 L11 30.5 L16 29 L21 30.5 L21 29 L18 27 L17.5 16 L28 18 L28 16 L17.5 13 Z" fill="url(#regGrad)" />
            <defs>
              <linearGradient id="regGrad" x1="4" y1="4" x2="28" y2="28">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <h2 className="text-3xl font-bold text-white mb-3 text-center">Join SkyTrack</h2>
        <p className="text-gray-400 text-center max-w-sm leading-relaxed mb-10">
          Create your free account and unlock the full power of real-time aircraft tracking.
        </p>

        <div className="space-y-4 w-full max-w-xs">
          {[
            { icon: '⭐', text: 'Save favorite flights' },
            { icon: '🔔', text: 'Custom event alerts' },
            { icon: '🛡️', text: 'Admin panel access' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03] border border-white/[0.04]">
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm text-gray-300">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right — Register form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-8 pt-16 relative">
        <div className="absolute top-20 left-20 w-72 h-72 bg-sky-secondary/[0.04] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-sky-primary/[0.03] rounded-full blur-[100px] pointer-events-none" />

        <div className="relative w-full max-w-md">
          <div className="glass-card p-8 sm:p-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-secondary/15 to-sky-primary/10 border border-sky-secondary/15 mb-4">
                <MdFlight className="text-sky-secondary" size={26} />
              </div>
              <h1 className="text-2xl font-bold text-white">Create Account</h1>
              <p className="text-gray-500 text-sm mt-1.5">Join SkyTrack Pro for full access</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                <div className="relative">
                  <HiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                  <input type="text" value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })}
                    className="input-field pl-10" placeholder="John Doe" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <div className="relative">
                  <HiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    className="input-field pl-10" placeholder="you@example.com" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
                <div className="relative">
                  <HiLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                  <input type={showPassword ? 'text' : 'password'} value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    className="input-field pl-10 pr-10" placeholder="Min 6 characters" required minLength={6} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                    {showPassword ? <HiEyeOff size={18} /> : <HiEye size={18} />}
                  </button>
                </div>
                {/* Password strength indicator */}
                {form.password && (
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="flex-1 flex gap-1">
                      {[1,2,3,4].map(i => (
                        <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength.level ? strength.color : 'bg-white/[0.06]'}`} />
                      ))}
                    </div>
                    <span className={`text-xs font-medium ${strength.level <= 1 ? 'text-red-400' : strength.level <= 2 ? 'text-amber-400' : strength.level <= 3 ? 'text-sky-400' : 'text-emerald-400'}`}>
                      {strength.label}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Confirm Password</label>
                <div className="relative">
                  <HiLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                  <input type="password" value={form.confirmPassword}
                    onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                    className="input-field pl-10" placeholder="••••••••" required />
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-500/[0.06] border border-red-500/15 text-red-400 text-sm">{error}</div>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2 text-base">
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Create Account'}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              Already have an account?{' '}
              <Link to="/login" className="text-sky-primary hover:text-sky-accent font-medium transition-colors">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
