import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MdFlight, MdSpeed, MdSecurity, MdAnalytics, MdMap, MdNotifications } from 'react-icons/md';
import { HiArrowRight, HiGlobeAlt, HiShieldCheck, HiLightningBolt, HiChartBar } from 'react-icons/hi';

// Animated counter hook
function useCountUp(end, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const numEnd = parseInt(end) || 0;
          const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * numEnd));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return { count, ref };
}

function StatCard({ value, label, suffix = '' }) {
  const isNumeric = /^\d+$/.test(value);
  const numVal = parseInt(value);
  const { count, ref } = useCountUp(isNumeric ? numVal : 0);

  return (
    <div ref={ref} className="relative p-5 text-center group overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-primary/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative">
        <div className="text-3xl sm:text-4xl font-extrabold gradient-text tracking-tight">
          {isNumeric ? <>{count}{suffix && <span className="text-2xl">{suffix}</span>}</> : value}
        </div>
        <div className="text-[11px] text-gray-500 mt-2 font-semibold uppercase tracking-[0.15em]">{label}</div>
      </div>
    </div>
  );
}

export default function Landing() {
  const features = [
    { icon: <MdMap size={22} />, title: 'Live Flight Map', desc: 'Track thousands of aircraft in real-time on an interactive global map with smooth animations.', gradient: 'from-sky-400 to-blue-600' },
    { icon: <MdFlight size={22} />, title: 'Flight Details', desc: 'Access comprehensive flight data including route, altitude, speed, and aircraft information.', gradient: 'from-violet-400 to-purple-600' },
    { icon: <MdSpeed size={22} />, title: 'Real-Time Updates', desc: 'WebSocket-powered live updates every 5 seconds for seamless flight tracking experience.', gradient: 'from-emerald-400 to-green-600' },
    { icon: <MdAnalytics size={22} />, title: 'Analytics Dashboard', desc: 'Visualize aviation data with beautiful charts showing traffic patterns and statistics.', gradient: 'from-amber-400 to-orange-600' },
    { icon: <MdNotifications size={22} />, title: 'Flight Alerts', desc: 'Set custom alerts for landing, departure, delays, and altitude changes.', gradient: 'from-rose-400 to-pink-600' },
    { icon: <MdSecurity size={22} />, title: 'Secure Platform', desc: 'Enterprise-grade JWT authentication with role-based access control.', gradient: 'from-cyan-400 to-teal-600' },
  ];

  const stats = [
    { value: '40', label: 'Live Flights', suffix: '+' },
    { value: '49', label: 'Airports' },
    { value: '32', label: 'Airlines' },
    { value: '24/7', label: 'Monitoring' },
  ];

  return (
    <div className="min-h-screen bg-dark-900 overflow-hidden">
      {/* ══════════════════════════════════════════════════════════
          HERO SECTION
          ══════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[92vh] flex items-center pt-16">
        {/* Background layers */}
        <div className="absolute inset-0">
          {/* Gradient orbs */}
          <div className="absolute top-[10%] left-[8%] w-[500px] h-[500px] bg-sky-500/[0.07] rounded-full blur-[130px]" />
          <div className="absolute bottom-[5%] right-[10%] w-[400px] h-[400px] bg-cyan-500/[0.05] rounded-full blur-[120px]" />
          <div className="absolute top-[40%] right-[30%] w-[300px] h-[300px] bg-blue-500/[0.04] rounded-full blur-[100px]" />
          {/* Grid */}
          <div className="absolute inset-0 opacity-[0.02]"
            style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            {/* Left content */}
            <div className="flex-1 text-center lg:text-left max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-sky-500/20 bg-sky-500/[0.06] mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-sky-400 text-sm font-medium">Live Aircraft Tracking</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-7">
                Track Every Flight{' '}
                <span className="gradient-text block mt-1">Across the Globe</span>
              </h1>

              <p className="text-lg text-gray-400 max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed">
                The most powerful real-time flight tracking platform. Monitor aircraft worldwide
                with live maps, detailed analytics, and instant alerts.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
                <Link to="/tracker" className="btn-primary text-base py-4 px-10 flex items-center gap-2.5 group text-[15px]">
                  <MdFlight size={20} />
                  Open Live Tracker
                  <HiArrowRight className="group-hover:translate-x-1.5 transition-transform duration-300" size={18} />
                </Link>
                <Link to="/register" className="btn-secondary text-base py-4 px-10 flex items-center gap-2.5 text-[15px]">
                  <HiGlobeAlt size={18} />
                  Create Free Account
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3">
                {[
                  { icon: <HiLightningBolt size={14} />, text: 'Real-time WebSocket' },
                  { icon: <HiShieldCheck size={14} />, text: 'JWT Secured' },
                  { icon: <HiGlobeAlt size={14} />, text: 'OpenSky Network' },
                  { icon: <HiChartBar size={14} />, text: 'Rich Analytics' },
                ].map((b, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-xs text-gray-500">
                    <span className="text-gray-600">{b.icon}</span>
                    {b.text}
                  </div>
                ))}
              </div>
            </div>

            {/* Right — animated radar */}
            <div className="hidden lg:flex items-center justify-center flex-shrink-0">
              <div className="relative w-[380px] h-[380px]">
                {/* Rings */}
                {[100, 72, 44, 20].map((size, i) => (
                  <div key={i} className="absolute rounded-full border"
                    style={{
                      width: `${size}%`, height: `${size}%`,
                      top: `${(100 - size) / 2}%`, left: `${(100 - size) / 2}%`,
                      borderColor: `rgba(14,165,233,${0.04 + i * 0.03})`,
                    }} />
                ))}
                {/* Center dot */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-3 h-3 rounded-full bg-sky-400/60 shadow-[0_0_12px_rgba(56,189,248,0.4)]" />
                  <div className="absolute inset-0 w-3 h-3 rounded-full bg-sky-400/30 animate-ping" style={{ animationDuration: '2s' }} />
                </div>
                {/* Sweep */}
                <div className="absolute top-1/2 left-1/2 w-[48%] h-[2px] origin-left animate-spin" style={{ animationDuration: '5s', background: 'linear-gradient(90deg, rgba(14,165,233,0.4) 0%, transparent 100%)' }} />
                {/* Flight blips */}
                {[
                  { top: '22%', left: '65%', color: '#38BDF8', delay: '0s' },
                  { top: '42%', left: '80%', color: '#10B981', delay: '0.7s' },
                  { top: '68%', left: '30%', color: '#38BDF8', delay: '1.4s' },
                  { top: '28%', left: '28%', color: '#F59E0B', delay: '2.1s' },
                  { top: '55%', left: '55%', color: '#22D3EE', delay: '0.3s' },
                ].map((dot, i) => (
                  <div key={i} className="absolute animate-pulse" style={{ top: dot.top, left: dot.left, animationDelay: dot.delay }}>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: dot.color, boxShadow: `0 0 8px ${dot.color}80` }} />
                  </div>
                ))}
                {/* Orbiting plane SVG */}
                <div className="absolute top-1/2 left-1/2 w-full h-full animate-spin" style={{ animationDuration: '20s' }}>
                  <svg className="absolute" style={{ top: '-4%', left: '48%' }} width="18" height="18" viewBox="0 0 32 32" fill="none">
                    <path d="M16 3 L14.5 13 L4 16 L4 18 L14.5 16 L14 27 L11 29 L11 30.5 L16 29 L21 30.5 L21 29 L18 27 L17.5 16 L28 18 L28 16 L17.5 13 Z" fill="#38BDF8" opacity="0.6" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl lg:max-w-none mt-20">
            {stats.map((stat, i) => (
              <StatCard key={i} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          FEATURES SECTION
          ══════════════════════════════════════════════════════════ */}
      <section className="py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-primary/[0.015] to-transparent pointer-events-none" />
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative">
          <div className="text-center mb-16">
            <div className="w-12 h-[3px] bg-gradient-to-r from-sky-400 to-cyan-400 rounded-full mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
              Everything You Need for{' '}
              <span className="gradient-text">Flight Tracking</span>
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto text-base">
              Professional-grade tools for aviation enthusiasts and industry professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={i}
                className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.015] p-7 transition-all duration-500 hover:bg-white/[0.03] hover:border-white/[0.1] hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.1}s` }}>
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: 'radial-gradient(circle at 50% 0%, rgba(14,165,233,0.06), transparent 70%)' }} />
                <div className="relative">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}>
                    {f.icon}
                  </div>
                  <h3 className="text-[17px] font-semibold text-white mb-2.5">{f.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          CTA SECTION
          ══════════════════════════════════════════════════════════ */}
      <section className="py-24">
        <div className="w-full max-w-4xl mx-auto px-6 sm:px-8">
          <div className="relative rounded-2xl border border-white/[0.06] overflow-hidden">
            {/* Gradient bg */}
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/[0.06] via-transparent to-cyan-500/[0.04]" />
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent" />

            <div className="relative p-12 sm:p-16 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">Ready to Track?</h2>
              <p className="text-gray-400 mb-10 max-w-md mx-auto text-base leading-relaxed">
                Join thousands of aviation enthusiasts. Start tracking flights in real-time, set alerts, and access detailed analytics.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register" className="btn-primary text-base py-4 px-12">Get Started Free</Link>
                <Link to="/tracker" className="btn-secondary text-base py-4 px-12">Try Without Account</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          FOOTER
          ══════════════════════════════════════════════════════════ */}
      <footer className="border-t border-white/[0.04] py-10">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <svg width="22" height="22" viewBox="0 0 32 32" fill="none"><path d="M16 3 L14.5 13 L4 16 L4 18 L14.5 16 L14 27 L11 29 L11 30.5 L16 29 L21 30.5 L21 29 L18 27 L17.5 16 L28 18 L28 16 L17.5 13 Z" fill="url(#ftGrad)"/><defs><linearGradient id="ftGrad" x1="4" y1="4" x2="28" y2="28"><stop offset="0%" stopColor="#38BDF8"/><stop offset="100%" stopColor="#0EA5E9"/></linearGradient></defs></svg>
              <span className="text-sm font-semibold">
                <span className="text-white">Sky</span><span className="gradient-text">Track</span><span className="text-gray-600 font-medium ml-0.5 text-xs">PRO</span>
              </span>
            </div>
            <p className="text-sm text-gray-600">© 2024 SkyTrack Pro. Built for aviation enthusiasts.</p>
            <div className="flex items-center gap-5 text-xs text-gray-600">
              <span>Data: OpenSky Network</span>
              <span>·</span>
              <span>Powered by Spring Boot</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
