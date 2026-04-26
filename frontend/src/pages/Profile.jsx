import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { addToast } from '../store/uiSlice';
import { HiUser, HiMail, HiCalendar, HiShieldCheck, HiLogout } from 'react-icons/hi';

export default function Profile() {
  const { user, isAuthenticated } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 bg-dark-900">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Profile</h1>

        <div className="glass-card overflow-hidden">
          {/* Banner */}
          <div className="profile-banner h-28 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-primary/15 via-transparent to-sky-secondary/10" />
          </div>

          {/* Avatar (overlapping banner) */}
          <div className="flex flex-col items-center -mt-12 pb-6 px-8">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-sky-primary to-sky-secondary flex items-center justify-center text-3xl font-bold text-white mb-4 border-4 border-dark-900 shadow-xl shadow-sky-primary/15">
              {user?.fullName?.[0] || 'U'}
            </div>
            <h2 className="text-xl font-bold text-white">{user?.fullName}</h2>
            <span className={`mt-2 px-3 py-1 rounded-lg text-xs font-medium ${
              user?.role === 'ADMIN' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/15' : 'bg-sky-500/10 text-sky-400 border border-sky-500/15'
            }`}>
              {user?.role}
            </span>
          </div>

          <div className="px-8 pb-8 space-y-3">
            {[
              { icon: <HiUser size={18} />, label: 'Full Name', value: user?.fullName },
              { icon: <HiMail size={18} />, label: 'Email', value: user?.email },
              { icon: <HiShieldCheck size={18} />, label: 'Role', value: user?.role },
              { icon: <HiCalendar size={18} />, label: 'Member Since', value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.03] transition-colors">
                <div className="text-gray-500">{item.icon}</div>
                <div>
                  <div className="text-xs text-gray-500 font-medium">{item.label}</div>
                  <div className="text-sm text-white font-medium mt-0.5">{item.value}</div>
                </div>
              </div>
            ))}

            <div className="pt-4 border-t border-white/[0.04]">
              <button onClick={() => { dispatch(logout()); navigate('/'); dispatch(addToast({ type: 'info', message: 'Logged out' })); }}
                className="btn-danger w-full flex items-center justify-center gap-2">
                <HiLogout size={18} /> Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
