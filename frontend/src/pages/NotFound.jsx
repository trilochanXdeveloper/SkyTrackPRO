import { Link } from 'react-router-dom';
import { MdFlight } from 'react-icons/md';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-dark-900 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-primary/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sky-secondary/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="text-center relative">
        <div className="relative mb-10">
          <span className="text-[160px] sm:text-[200px] font-black text-white/[0.02] leading-none select-none tracking-wider">404</span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-float">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-primary/15 to-sky-secondary/10 border border-sky-primary/15 flex items-center justify-center">
                <MdFlight className="text-sky-primary" size={40} />
              </div>
            </div>
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">Flight Not Found</h1>
        <p className="text-gray-500 mb-8 max-w-md mx-auto leading-relaxed">
          The page you're looking for has taken off to an unknown destination. Let's get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/" className="btn-primary px-8 py-3">Go Home</Link>
          <Link to="/tracker" className="btn-secondary px-8 py-3">Open Tracker</Link>
        </div>
      </div>
    </div>
  );
}
